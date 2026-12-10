"""Refresh the popularity counts and licences in data/benchmarks.yaml.

For each benchmark it looks up, where a link exists:
  citations     Semantic Scholar citation count for links.paper on arXiv
  hf_downloads  Hugging Face downloads (last 30 days) for links.dataset
  hf_likes      Hugging Face likes for links.dataset
  github_stars  GitHub stars for links.code
and writes a one-line `popularity:` entry, dated with as_of, just above that benchmark's
`links:`. Missing values stay null, never 0.

It also writes a one-line `license:` entry: the data licence from the Hugging Face dataset
card and the code licence from the GitHub repository, each with a link to where it is
stated. A benchmark with neither keeps any `license:` line written by hand. Nothing else
in the file changes.

Run from the repo root: python3 scripts/benchmark_popularity.py
Needs PyYAML. Uses public APIs without keys; set GITHUB_TOKEN to raise GitHub's limit.
"""
import datetime, json, os, re, sys, time, urllib.request
from pathlib import Path

import yaml

FILE = Path("data/benchmarks.yaml")


def get_json(url, data=None, headers=None):
    req = urllib.request.Request(url, data=data, headers={"User-Agent": "legal-ai-landscape", **(headers or {})})
    for attempt in range(4):
        try:
            with urllib.request.urlopen(req, timeout=30) as r:
                return json.load(r)
        except urllib.error.HTTPError as e:
            if e.code == 429 and attempt < 3:   # rate limited: back off and retry
                time.sleep(5 * (attempt + 1))
                continue
            if e.code == 404:
                return None
            raise


def arxiv_id(url):
    m = re.search(r"arxiv\.org/(?:abs|pdf)/(\d{4}\.\d{4,5})", url or "")
    return m and m.group(1)


def citations(benchmarks):
    ids = {b["id"]: arxiv_id(b["links"].get("paper")) for b in benchmarks}
    wanted = [f"arXiv:{a}" for a in ids.values() if a]
    rows = get_json("https://api.semanticscholar.org/graph/v1/paper/batch?fields=citationCount",
                    data=json.dumps({"ids": wanted}).encode(), headers={"Content-Type": "application/json"}) or []
    counts = {w: (r or {}).get("citationCount") for w, r in zip(wanted, rows)}
    return {bid: counts.get(f"arXiv:{a}") for bid, a in ids.items() if a}


def hugging_face(url):
    m = re.search(r"huggingface\.co/datasets/([^/?#]+/[^/?#]+)", url or "")
    if not m:
        return None, None, None
    d = get_json(f"https://huggingface.co/api/datasets/{m.group(1)}") or {}
    card = d.get("cardData") or {}
    lic = card.get("license")
    lic = ", ".join(lic) if isinstance(lic, list) else lic
    if lic == "other":   # a custom licence: use its name if the card gives one
        lic = card.get("license_name") or "other"
    return d.get("downloads"), d.get("likes"), lic


def github_stars(url):
    m = re.search(r"github\.com/([^/?#]+/[^/?#]+)", url or "")
    if not m:
        return None, None, None
    token = os.environ.get("GITHUB_TOKEN")
    headers = {"Authorization": f"Bearer {token}"} if token else None
    repo = f"https://api.github.com/repos/{m.group(1).removesuffix('.git')}"
    d = get_json(repo, headers=headers) or {}
    lic, lic_url = None, None
    if d.get("license"):   # GitHub found a licence file: link to the file itself
        f = get_json(repo + "/license", headers=headers) or {}
        spdx = d["license"].get("spdx_id")
        lic = d["license"].get("name") if spdx in (None, "NOASSERTION") else spdx
        lic_url = f.get("html_url")
    return d.get("stargazers_count"), lic, lic_url


def fmt(v):
    return "null" if v is None else str(v)


def main():
    text = FILE.read_text()
    benchmarks = yaml.safe_load(text)["benchmarks"]
    today = datetime.date.today().isoformat()
    cites = citations(benchmarks)
    lines, licenses = {}, {}
    for b in benchmarks:
        downloads, likes, data_lic = hugging_face(b["links"].get("dataset"))
        stars, code_lic, code_lic_url = github_stars(b["links"].get("code"))
        lic = {"data": data_lic, "data_url": b["links"].get("dataset") if data_lic else None,
               "code": code_lic, "code_url": code_lic_url}
        if any(lic.values()):
            licenses[b["id"]] = "    license: {" + ", ".join(f"{k}: {json.dumps(v)}" for k, v in lic.items() if v) + "}"
        lines[b["id"]] = (f"    popularity: {{citations: {fmt(cites.get(b['id']))}, hf_downloads: {fmt(downloads)}, "
                          f"hf_likes: {fmt(likes)}, github_stars: {fmt(stars)}, as_of: {today}}}")
        print(f"{b['id']:32} {lines[b['id']].split('{', 1)[1].rstrip('}')}")

    # Rewrite each benchmark block: drop any old popularity line, insert the new one above `links:`.
    # A licence line is replaced only when a licence was found; otherwise the old one stays.
    out, current = [], None
    for line in text.splitlines(keepends=True):
        m = re.match(r"  - id: (\S+)", line)
        if m:
            current = m.group(1)
        if line.startswith("    popularity:") or (line.startswith("    license:") and current in licenses):
            continue
        if current in lines and re.match(r"    links:", line):
            if current in licenses:
                out.append(licenses[current] + "\n")
            out.append(lines.pop(current) + "\n")
        out.append(line)
    if lines:
        sys.exit(f"No links: line found for {sorted(lines)}")
    FILE.write_text("".join(out))


if __name__ == "__main__":
    main()
