// Data checks shared by the website (Data checks panel) and CI (.github/workflows/site.yml).
// Input is already parsed: companies is a list of [filename, record-or-null] pairs,
// rounds are CSV rows with lists already split, sources and vocabulary come from YAML.
// Returns a list of { file, message } issues; an empty list means the data is valid.

function checkLandscape({ companies, rounds, sources, vocabulary, catalog }) {
  const issues = [];
  const add = (file, message) => issues.push({ file, message });
  const get = (obj, path) => path.split(".").reduce((o, k) => (o == null ? undefined : o[k]), obj);
  const allowed = (key) => {
    const v = vocabulary[key];
    return new Set(Array.isArray(v) ? v : Object.keys(v || {}));
  };
  const vocab = Object.fromEntries(Object.keys(vocabulary).map((k) => [k, allowed(k)]));

  const REQUIRED = ["id", "name", "website", "what_they_do", "headquarters.country", "classification.primary_category", "research.status"];
  // [field path, vocabulary list]; array-valued fields are checked item by item.
  const LABELLED = [
    ["status", "status"],
    ["classification.primary_category", "categories"],
    ["classification.secondary_categories", "categories"],
    ["classification.customer_segments", "customer_segments"],
    ["market.practice_areas", "practice_areas"],
    ["product.capabilities", "capabilities"],
    ["approach.grounding", "grounding"],
    ["approach.verification", "verification"],
    ["approach.reasoning_trace", "reasoning_trace"],
    ["product.deployment", "deployment"],
    ["product.pricing_model", "pricing_model"],
    ["metrics.employees.basis", "basis"],
    ["metrics.revenue.basis", "basis"],
    ["capital.total_funding_basis", "basis"],
    ["capital.latest_round.round_type", "round_types"],
    ["capital.latest_valuation.valuation_type", "valuation_types"],
    ["capital.latest_valuation.basis", "basis"],
    ["research.status", "research_status"],
  ];

  const sourceIds = new Set(Object.keys(sources || {}));
  for (const [, c] of companies) for (const s of (c && c.sources) || []) if (s && s.id) sourceIds.add(s.id);
  for (const [id, s] of Object.entries(sources || {})) {
    if (!s || !s.url) add("data/sources.yaml", `source "${id}" has no url`);
    else if (s.source_type != null && !vocab.source_types.has(s.source_type)) add("data/sources.yaml", `source "${id}": unknown source_type "${s.source_type}"`);
  }

  // Product-type families: every capability in exactly one group, and only known capabilities.
  if (vocabulary.capability_groups) {
    const seen = new Map();
    for (const [g, def] of Object.entries(vocabulary.capability_groups)) {
      for (const cap of (def && def.capabilities) || []) {
        if (!vocab.capabilities.has(cap)) add("data/vocabulary.yaml", `capability_groups.${g}: "${cap}" is not in capabilities`);
        if (seen.has(cap)) add("data/vocabulary.yaml", `capability "${cap}" is in both ${seen.get(cap)} and ${g}`);
        seen.set(cap, g);
      }
    }
    for (const cap of vocab.capabilities) if (!seen.has(cap)) add("data/vocabulary.yaml", `capability "${cap}" is not in any capability_groups entry`);
  }

  // Optional: data/source_catalog.yaml (checked in CI; the site doesn't load it).
  for (const [id, o] of Object.entries(catalog || {})) {
    const file = "data/source_catalog.yaml";
    if (!o || !o.name) { add(file, `"${id}" has no name`); continue; }
    if (![1, 2, 3].includes(o.tier)) add(file, `"${id}": tier must be 1, 2 or 3`);
    if (!vocab.source_types.has(o.source_type)) add(file, `"${id}": unknown source_type "${o.source_type}"`);
    if (!vocab.basis.has(o.basis)) add(file, `"${id}": unknown basis "${o.basis}"`);
  }

  const ids = new Map(), names = new Map();
  for (const [filename, c] of companies) {
    const file = `data/companies/${filename}`;
    if (!c) continue; // YAML errors are reported by the caller
    const expectedId = filename.replace(/\.ya?ml$/, "");

    for (const path of REQUIRED) {
      const v = get(c, path);
      if (v == null || (typeof v === "string" && !v.trim())) add(file, `missing required field "${path}"`);
    }
    if (c.id && c.id !== expectedId) add(file, `id "${c.id}" must match the filename "${expectedId}"`);
    if (c.website && !/^https?:\/\/\S+\.\S+$/.test(c.website)) add(file, `website "${c.website}" is not a valid URL`);

    for (const [path, list] of LABELLED) {
      const v = get(c, path);
      for (const item of v == null ? [] : [].concat(v)) {
        if (!vocab[list].has(item)) add(file, `${path}: "${item}" is not in vocabulary.yaml (${list})`);
      }
    }

    // Products are plain names or { name, does }.
    for (const [i, p] of ((c.product && c.product.product_names) || []).entries()) {
      const ok = (typeof p === "string" && p.trim()) ||
        (p && typeof p === "object" && typeof p.name === "string" && p.name.trim() &&
          Object.keys(p).every((k) => k === "name" || k === "does") && (p.does == null || typeof p.does === "string"));
      if (!ok) add(file, `product.product_names[${i}] must be a name, or { name, does } with text values`);
    }
    if (c.what_sets_them_apart != null && !(c.what_sets_them_apart_source_ids || []).length) {
      add(file, `what_sets_them_apart needs what_sets_them_apart_source_ids`);
    }

    (function walk(o, path) {
      if (Array.isArray(o)) return o.forEach((x, i) => walk(x, `${path}[${i}]`));
      if (!o || typeof o !== "object") return;
      for (const [k, v] of Object.entries(o)) {
        const p = path ? `${path}.${k}` : k;
        if (/source_ids$/.test(k) && Array.isArray(v)) {
          for (const sid of v) if (!sourceIds.has(sid)) add(file, `${p}: unknown source id "${sid}"`);
        } else if (k !== "sources") walk(v, p);
      }
    })(c, "");

    if (c.id) {
      if (ids.has(c.id)) add(file, `duplicate id "${c.id}" (also in ${ids.get(c.id)})`);
      ids.set(c.id, file);
    }
    if (c.name) {
      const key = c.name.toLowerCase();
      if (names.has(key)) add(file, `duplicate company name "${c.name}" (also in ${names.get(key)})`);
      names.set(key, file);
    }
  }

  rounds.forEach((r, i) => {
    const where = `data/funding_rounds.csv`;
    const row = `row ${i + 2}`;
    if (!ids.has(r.company_id)) add(where, `${row}: unknown company_id "${r.company_id}"`);
    if (!/^\d{4}(-\d{2}(-\d{2})?)?$/.test(r.date || "")) add(where, `${row}: date "${r.date}" must be YYYY, YYYY-MM or YYYY-MM-DD`);
    if (!vocab.round_types.has(r.round_type)) add(where, `${row}: round_type "${r.round_type}" is not in vocabulary.yaml`);
    for (const k of ["amount_usd", "valuation_usd"]) if (r[k] != null && !(r[k] >= 0)) add(where, `${row}: ${k} must be a plain number`);
    for (const sid of r.source_ids) if (!sourceIds.has(sid)) add(where, `${row}: unknown source id "${sid}"`);
    if (!r.source_ids.length) add(where, `${row}: needs at least one source id`);
  });

  // The headline latest round in the company file must match the newest CSV row.
  for (const [filename, c] of companies) {
    const date = c && get(c, "capital.latest_round.date");
    const mine = rounds.filter((r) => c && r.company_id === c.id);
    if (!date || !mine.length) continue;
    const newest = mine.map((r) => r.date).sort().pop();
    if (String(date) !== newest) add(`data/companies/${filename}`, `capital.latest_round.date ${date} doesn't match the newest round in funding_rounds.csv (${newest})`);
  }

  return issues;
}

// Shared CSV row shape: numbers parsed, ";"-separated lists split.
function normaliseRound(r) {
  const num = (v) => (v === "" || v == null ? null : Number(v));
  const list = (v) => (v ? String(v).split(";").map((s) => s.trim()).filter(Boolean) : []);
  return { ...r, amount_usd: num(r.amount_usd), valuation_usd: num(r.valuation_usd), lead_investors: list(r.lead_investors), source_ids: list(r.source_ids) };
}

if (typeof module !== "undefined") module.exports = { checkLandscape, normaliseRound };

// CLI, used by CI: `node website/checks.js` from the repo root
// (needs `npm install --no-save js-yaml papaparse`). Exits 1 if there are issues.
if (typeof require !== "undefined" && typeof module !== "undefined" && require.main === module) {
  const fs = require("fs"), yaml = require("js-yaml"), Papa = require("papaparse");
  const issues = [];
  const load = (file) => {
    try { return yaml.load(fs.readFileSync(file, "utf8"), { schema: yaml.JSON_SCHEMA }); }
    catch (e) { issues.push({ file, message: `YAML error: ${e.reason || e.message}` }); return null; }
  };
  const companies = fs.readdirSync("data/companies").filter((f) => /\.ya?ml$/.test(f)).sort()
    .map((f) => [f, load(`data/companies/${f}`)]);
  const csv = Papa.parse(fs.readFileSync("data/funding_rounds.csv", "utf8").trim(), { header: true, skipEmptyLines: true });
  for (const e of csv.errors) issues.push({ file: "data/funding_rounds.csv", message: `row ${e.row + 2}: ${e.message}` });
  load("data/company-template.yaml"); // syntax only
  issues.push(...checkLandscape({
    companies,
    rounds: csv.data.map(normaliseRound),
    sources: load("data/sources.yaml") || {},
    vocabulary: load("data/vocabulary.yaml") || {},
    catalog: load("data/source_catalog.yaml") || {},
  }));
  const gh = !!process.env.GITHUB_ACTIONS;
  for (const i of issues) console.error(gh ? `::error file=${i.file}::${i.message}` : `✗ ${i.file}: ${i.message}`);
  console.log(issues.length ? `\n${issues.length} issue(s) found.` : `✓ ${companies.length} companies, ${csv.data.length} funding rounds: all checks passed.`);
  process.exit(issues.length ? 1 : 0);
}
