// Analysis and IQdoc tabs: opinion and market context, kept apart from the
// fact-only Companies view.
// - Analysis scores every company against analysis/verifiable-reasoning-profile.yaml with
//   score() from analysis/overlap.js, and renders analysis/market-analysis.md and
//   analysis/acquisitions.md.
// - IQdoc presents IQdoc's survey "The State of Legal AI, August 2026" (data/market/iqdoc-2026-08.yaml) and renders
//   analysis/iqdoc-takeaways.md. Every figure links to the exact IQdoc sentence it rests on
//   through a text fragment (#:~:text=…), built from the `citations` in the YAML.
// Both wait for the "landscape:loaded" event from index.html, so they reuse the parsed
// companies and sources instead of fetching them again.
(function () {
  // Locally the page is served from /website/ next to /analysis/ and /data/; on GitHub
  // Pages everything sits at the site root.
  const ROOT = location.pathname.includes("/website/") ? "../" : "";
  const REPO = "FJFehr/legal-ai-landscape";
  const LIBS = [
    "https://cdnjs.cloudflare.com/ajax/libs/marked/12.0.2/marked.min.js",
    "https://cdnjs.cloudflare.com/ajax/libs/dompurify/3.1.6/purify.min.js",
  ];
  // The Analysis and IQdoc tabs are hidden for now: add "analysis" or "iqdoc" back here and
  // drop `hidden` from its link in index.html to restore it. Until then ?view=analysis and
  // ?view=iqdoc open Companies.
  const VIEWS = ["companies", "benchmarks"];
  const ALIASES = { market: "iqdoc" };   // earlier name of the IQdoc tab, kept so old links work
  // Markdown documents rendered on this site: where a relative link to them should go.
  const IN_SITE = {
    "analysis/market-analysis.md": { view: "analysis", id: "view-analysis" },
    "analysis/acquisitions.md": { view: "analysis", id: "doc-acquisitions" },
    "analysis/iqdoc-takeaways.md": { view: "iqdoc", id: "view-iqdoc" },
  };

  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);
  const usd = (n) => (n >= 1e9 ? `$${+(n / 1e9).toFixed(2)}B` : `$${Math.round(n / 1e6)}M`);
  let landscape = null;
  const built = new Set();

  // ---------- Tabs ----------
  // The view is kept in ?view= (the URL hash belongs to the Companies filters) and in
  // sessionStorage, so a reload or a shared link opens the same tab.
  function currentView() {
    const raw = new URLSearchParams(location.search).get("view");
    const q = ALIASES[raw] || raw;
    if (VIEWS.includes(q)) return q;
    try {
      const s = ALIASES[sessionStorage.getItem("view")] || sessionStorage.getItem("view");
      return VIEWS.includes(s) ? s : "companies";
    } catch { return "companies"; }
  }
  function show(view) {
    for (const v of VIEWS) $(`view-${v}`).hidden = v !== view;
    for (const t of document.querySelectorAll(".tabs [data-view]")) t.setAttribute("aria-current", t.dataset.view === view ? "page" : "false");
    try { sessionStorage.setItem("view", view); } catch {}
    const url = new URL(location.href);
    if (view === "companies") url.searchParams.delete("view"); else url.searchParams.set("view", view);
    history.replaceState(null, "", url);
    if (BUILDERS[view] && landscape && !built.has(view)) BUILDERS[view]();
  }
  document.addEventListener("click", (e) => {
    const tab = e.target.closest(".tabs [data-view]");
    if (!tab) return;
    e.preventDefault();
    show(tab.dataset.view);
  });
  // Links rendered from the analysis markdown: a company opens its row in the Companies
  // table (index.html reads #open=<id>); an in-site document switches tab and scrolls to it.
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a.company-link, a.doc-link");
    if (!a || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    if (a.dataset.company) {
      show("companies");
      location.hash = `open=${encodeURIComponent(a.dataset.company)}`;
      return;
    }
    show(a.dataset.view);
    let tries = 0;
    (function scroll() {
      const el = $(a.dataset.target);
      if (el) el.scrollIntoView({ block: "start" });
      else if (tries++ < 50) setTimeout(scroll, 100);
    })();
  });
  document.addEventListener("landscape:loaded", (e) => {
    landscape = e.detail;
    if (currentView() !== "companies") show(currentView());
  });
  document.addEventListener("DOMContentLoaded", () => show(currentView()));

  // ---------- Loading ----------
  const loadScript = (src) => new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = src; s.onload = resolve; s.onerror = () => reject(new Error(`Could not load ${src}`));
    document.head.appendChild(s);
  });
  let libs = null;
  const loadLibs = () => (libs ||= Promise.all(LIBS.map(loadScript)));
  async function fetchText(path) {
    const res = await fetch(ROOT + path, { cache: "no-cache" });
    if (!res.ok) throw new Error(`Could not load ${path} (${res.status})`);
    return res.text();
  }
  const yamlOf = async (path) => jsyaml.load(await fetchText(path), { schema: jsyaml.JSON_SCHEMA });

  // Runs a tab's build, marking it built and showing any error in place.
  async function building(view, label, fill) {
    built.add(view);
    const root = $(`view-${view}`);
    root.innerHTML = `<p class="an-loading">Loading ${label}…</p>`;
    try {
      root.innerHTML = await fill();
    } catch (err) {
      built.delete(view);
      root.innerHTML = `<p class="error">${esc(err.message)}</p>`;
    }
  }

  // ---------- Analysis tab ----------
  function buildAnalysis() {
    return building("analysis", "analysis", async () => {
      await Promise.all([loadScript(ROOT + "analysis/overlap.js"), loadLibs()]);
      const doc = "analysis/market-analysis.md", acq = "analysis/acquisitions.md";
      const [profile, md, acqMd] = await Promise.all([yamlOf("analysis/verifiable-reasoning-profile.yaml"), fetchText(doc), fetchText(acq)]);
      const rows = landscape.companies.map((c) => ({ ...score(c, profile), id: c.id }))
        .sort((a, b) => b.overlap - a.overlap || b.rigour - a.rigour);
      return `
        <section class="an-section">
          <h2>Closest overlap</h2>
          <p class="an-sub">How closely each company matches verifiable legal reasoning: 70% reasoning rigour + 30% legal applicability,
            counting only what each record documents. Top 12 of ${rows.length}; the full ranking is in
            <a href="https://github.com/${REPO}/blob/main/analysis/overlap.md" target="_blank" rel="noopener">overlap.md</a>.</p>
          ${ranking(rows.slice(0, 12))}
        </section>
        <section class="an-section an-doc">${renderMarkdown(md, doc)}</section>
        <section class="an-section an-doc" id="${IN_SITE[acq].id}">${renderMarkdown(acqMd, acq)}</section>`;
    });
  }

  // ---------- IQdoc tab ----------
  function buildIqdoc() {
    return building("iqdoc", "the IQdoc report", async () => {
      await loadLibs();
      const doc = "analysis/iqdoc-takeaways.md";
      const [m, md] = await Promise.all([yamlOf("data/market/iqdoc-2026-08.yaml"), fetchText(doc)]);
      const cite = citer(m.citations);
      const report = landscape.sources["iqdoc-state-2026"];
      const segs = [...m.segments].sort((a, b) => b.capital_usd - a.capital_usd);
      const byCount = [...m.segments].sort((a, b) => b.companies - a.companies)[0];
      const regions = [...m.regions].sort((a, b) => b.capital_usd - a.capital_usd);
      const regionsByCount = [...m.regions].sort((a, b) => b.companies - a.companies)[0];
      return `
        <header class="mk-head">
          <h1>${esc(report?.title || "The State of Legal AI, August 2026")}</h1>
          <p class="an-sub">IQdoc · published ${esc(report?.published_date || m.as_of)} ·
            <a href="${esc(report?.url || "#")}" target="_blank" rel="noopener">read the full report</a>.
            An excerpt with commentary; every figure links to the IQdoc sentence it comes from.</p>
        </header>
        <section class="an-section" id="iqdoc-money">
          <h2>Where the money and the companies are</h2>
          <p class="an-sub"><strong>Source: IQdoc, <a href="${esc(report?.url || "#")}" target="_blank" rel="noopener">The State of Legal AI</a>
            (${esc(m.as_of)}). Excerpt.</strong> We pruned the survey to the figures this page uses and dropped the rest.
            ${m.totals.companies} funded AI-native companies, ${usd(m.totals.capital_usd)} raised; incumbents excluded.
            Open a segment to see its companies; names we have a record for link to the Companies table.</p>
          <h3>Capital by segment</h3>
          <div class="mk-pie">
            <figure>${pie(segs)}<figcaption>Share of capital by segment, numbered by size</figcaption></figure>
            ${segmentTable(segs, segs[0], byCount)}
          </div>
          <ul class="an-list mk-callouts">
            <li><strong>Largest by capital:</strong> ${esc(segs[0].name)}, ${segs[0].companies} companies and ${usd(segs[0].capital_usd)}. ${cite("segments_capital")}</li>
            <li><strong>Largest by number of companies:</strong> ${esc(byCount.name)}, ${byCount.companies} of ${m.totals.companies}. ${cite("segments_count")}</li>
            <li><strong>Tax</strong> is a single company. ${cite("tax_one")}</li>
          </ul>
          <h3>Capital by region</h3>
          <div class="mk-pie">
            <figure>${pie(regions, "region")}<figcaption>Share of capital by region, numbered by size</figcaption></figure>
            ${segmentTable(regions, regions[0], regionsByCount, "Region")}
          </div>
          <p class="mk-cite">UK: ${cite("uk_capital")}</p>
        </section>

        <section class="an-section">
          <h2>What spaces companies work in</h2>
          <h3>${m.totals.products} products by type</h3>
          ${bars([...m.products_by_type].sort((a, b) => b.products - a.products).map((p) => ({ label: p.name, value: p.products, text: `${p.products} products` })), undefined, true)}
          <p class="mk-cite">${cite("products")}</p>
        </section>

        <section class="an-section">
          <h2>Who they are sold to</h2>
          ${bars(m.audiences.map((a) => ({ label: a.name, value: a.capital_usd, text: `${usd(a.capital_usd)} · ${a.companies} companies · ${a.products} products` })), undefined, true)}
          <p class="an-sub">Bar length is capital raised. Companies selling to two audiences count in both rows.</p>
          <p class="mk-cite">${cite("audiences")}</p>
        </section>

        <section class="an-section an-doc">${renderMarkdown(md, doc)}</section>

        <section class="an-section">
          <h2>Acquisitions</h2>
          <p class="an-sub">${cite("acquisitions")} We checked each of IQdoc's deals against the buyer's announcement or
            trade press; the evidence column links to the sentence that confirms it. Dates are the announcement in that source.</p>
          <table class="an-rank mk-table"><thead><tr><th>Acquired</th><th>Buyer</th><th>Price</th><th>Date</th><th>Evidence</th></tr></thead>
            <tbody>${m.acquisitions.map((a) => `<tr><td><strong>${esc(a.target)}</strong></td><td>${esc(a.acquirer)}</td><td class="sub">${esc(a.price)}</td>
              <td class="sub">${esc(a.date)}${a.iqdoc_date ? ` (IQdoc: ${esc(a.iqdoc_date)})` : ""}</td><td class="sub">${dealCite(a)}</td></tr>`).join("")}</tbody></table>
          <p class="mk-cite">${cite("legora_five")} · IQdoc's forecast: ${cite("forecast")}</p>
        </section>`;
    });
  }
  // ---------- Benchmarks tab ----------
  // The catalogue and the evaluation methods come from data/benchmarks.yaml (popularity is
  // refreshed by scripts/benchmark_popularity.py). IQdoc's verdicts come from the IQdoc
  // file, so they keep their exact-sentence citations.
  const BM_CATEGORY = { reasoning_qa: "Reasoning & QA", statutes_tax: "Statutes & tax", contracts: "Contracts",
    classification: "Classification", retrieval_citation: "Retrieval & citation", practice_agents: "Practice & agents" };
  const BM_KIND = { academic: "Academic", independent: "Independent", vendor: "Vendor-run" };
  // Most-used first: citations, then Hugging Face downloads, then GitHub stars; unknowns last.
  const popularityKey = (x) => { const p = x.popularity || {}; return [p.citations ?? -1, p.hf_downloads ?? -1, p.github_stars ?? -1]; };
  const byPopularity = (a, b) => { const x = popularityKey(a), y = popularityKey(b); return y[0] - x[0] || y[1] - x[1] || y[2] - x[2]; };

  function buildBenchmarks() {
    return building("benchmarks", "benchmarks", async () => {
      const [b, m] = await Promise.all([yamlOf("data/benchmarks.yaml"), yamlOf("data/market/iqdoc-2026-08.yaml")]);
      const cite = citer(m.citations);
      const rows = [...b.benchmarks].sort(byPopularity);
      const methods = Object.fromEntries(b.evaluation_methods.map((x) => [x.id, x]));
      const asOf = rows.map((x) => x.popularity?.as_of).filter(Boolean).sort().pop();
      const chips = (attr, labels) => `<button type="button" class="chip bm-chip" data-${attr}="" aria-pressed="true">All ${rows.length}</button>` +
        Object.entries(labels).map(([k, v]) => {
          const n = rows.filter((x) => (attr === "cat" ? x.category : x.run_by_type) === k).length;
          return n ? `<button type="button" class="chip bm-chip" data-${attr}="${esc(k)}" aria-pressed="false">${esc(v)} ${n}</button>` : "";
        }).join("");
      const jump = (id) => {
        const x = rows.find((r) => r.id === id);
        return x ? `<button type="button" class="link bm-jump" data-target="bm-${esc(id)}">${esc(x.name)}</button>` : esc(id);
      };
      return `
        <section class="an-section bm-first">
          <h2>Legal benchmarks</h2>
          <p class="an-sub">${rows.length} benchmarks for legal reasoning and legal tasks, from academic groups, independent evaluators and vendors.
            Each row gives the jurisdiction and language it covers, and the licence of its data and code where one is stated.
            Sorted by citations (Semantic Scholar), then Hugging Face downloads (last 30 days), then GitHub stars${asOf ? `, as of ${esc(asOf)}` : ""}; or by year.
            Facts come from each benchmark's paper or page; findings marked "IQdoc review" come from IQdoc's benchmark review.</p>
          <div class="bm-filters">
            <div class="chips" role="group" aria-label="Category">${chips("cat", BM_CATEGORY)}</div>
            <div class="chips" role="group" aria-label="Built by">${chips("kind", BM_KIND)}</div>
            <div class="chips" role="group" aria-label="Sort by"><span class="sub bm-sort-label">Sort by</span>
              <button type="button" class="chip bm-sort" data-sort="cited" aria-pressed="true">Most cited</button>
              <button type="button" class="chip bm-sort" data-sort="year" aria-pressed="false">Newest</button></div>
          </div>
          <p class="an-sub bm-shown" aria-live="polite"></p>
          ${benchmarkTable(rows)}
        </section>

        <section class="an-section">
          <h2>How they evaluate</h2>
          <p class="an-sub">The score a benchmark reports depends on how it marks answers. Each method below has a known weakness,
            with the benchmark or source that shows it.</p>
          <div class="mk-scroll"><table class="an-rank mk-table bm-methods">
            <thead><tr><th>Method</th><th>What it measures</th><th>Used by</th><th>Known weakness</th></tr></thead>
            <tbody>${b.evaluation_methods.map((x) => {
              const users = rows.filter((r) => r.evaluation?.methods?.includes(x.id));
              const evidence = x.limitation_from ? `<span class="sub">Evidence: ${jump(x.limitation_from)}</span>`
                : x.limitation_cite ? `<span class="sub">${cite(x.limitation_cite)}</span>` : "";
              return `<tr${x.id === "reasoning_scored" ? ` class="bm-key"` : ""}>
                <td><strong>${esc(x.name)}</strong></td><td class="sub">${esc(x.what)}</td>
                <td class="bm-users">${users.length} · ${users.map((r) => jump(r.id)).join(", ")}</td>
                <td>${esc(x.limitation)} ${evidence}</td></tr>`;
            }).join("")}</tbody></table></div>

          <h3>How each benchmark is scored</h3>
          <div class="mk-scroll"><table class="an-rank mk-table bm-scoring">
            <thead><tr><th>Benchmark</th><th>Methods</th><th>Grader</th><th>Unit scored</th><th>Reasoning graded?</th><th>Details</th></tr></thead>
            <tbody>${rows.map((r) => {
              const e = r.evaluation || {};
              return `<tr data-cat="${esc(r.category)}" data-kind="${esc(r.run_by_type)}" data-rank="${rows.indexOf(r)}" data-year="${esc(r.year)}">
                <td>${jump(r.id)}</td>
                <td>${(e.methods || []).map((id) => `<span class="bm-tag">${esc(methods[id]?.name.split(" (")[0] || id)}</span>`).join("") || `<span class="sub">Unknown</span>`}</td>
                <td class="sub">${esc(e.grader || "Not stated")}</td><td class="sub">${esc(e.unit || "—")}</td>
                <td>${e.scores_reasoning ? `<span class="bm-yes">Yes</span>` : `<span class="sub">No</span>`}</td>
                <td class="sub">${esc(e.notes || "")}</td></tr>`;
            }).join("")}</tbody></table></div>

          <h3>What IQdoc concludes about who marks the exam</h3>
          <ul class="an-list mk-callouts">
            <li><strong>Vendors mark their own exams.</strong> ${cite("bm_vendors")} · ${cite("bm_harvey")}</li>
            <li><strong>Read vendor results accordingly.</strong> ${cite("bm_marketing")}</li>
            <li><strong>Who stays out.</strong> ${cite("bm_optout")}</li>
            <li><strong>Which number to ask for.</strong> ${cite("bm_strict")}</li>
            <li><strong>What scores miss.</strong> ${cite("bm_stop")}</li>
          </ul>
        </section>`;
    });
  }
  // Benchmarks tab: filter chips (category and builder type, combined with AND) and in-page
  // jumps. The URL hash belongs to the Companies filters, so jumps scroll instead of linking.
  document.addEventListener("click", (e) => {
    const chip = e.target.closest(".bm-chip");
    if (chip) {
      const root = $("view-benchmarks"), attr = "cat" in chip.dataset ? "cat" : "kind";
      for (const c of root.querySelectorAll(`.bm-chip[data-${attr}]`)) c.setAttribute("aria-pressed", c === chip ? "true" : "false");
      const want = (a) => root.querySelector(`.bm-chip[data-${a}][aria-pressed="true"]`)?.dataset[a] || "";
      const cat = want("cat"), kind = want("kind");
      const table = root.querySelector(".bm-table");
      let shown = 0;
      for (const tr of table.querySelectorAll("tbody tr")) {
        const ok = (!cat || tr.dataset.cat === cat) && (!kind || tr.dataset.kind === kind);
        tr.hidden = !ok; shown += ok;
      }
      root.querySelector(".bm-shown").textContent = cat || kind ? `Showing ${shown} of ${table.querySelectorAll("tbody tr").length}` : "";
      return;
    }
    const sort = e.target.closest(".bm-sort");
    if (sort) {
      const root = $("view-benchmarks");
      for (const c of root.querySelectorAll(".bm-sort")) c.setAttribute("aria-pressed", c === sort ? "true" : "false");
      // Most cited = the popularity rank the tables were built in; Newest = year, ties by that rank.
      const key = (tr) => sort.dataset.sort === "year" ? [-Number(tr.dataset.year), Number(tr.dataset.rank)] : [Number(tr.dataset.rank), 0];
      for (const tbody of root.querySelectorAll(".bm-table tbody, .bm-scoring tbody")) {
        const trs = [...tbody.children].sort((a, b) => { const x = key(a), y = key(b); return x[0] - y[0] || x[1] - y[1]; });
        tbody.append(...trs);
      }
      return;
    }
    const j = e.target.closest(".bm-jump");
    if (j) {
      const row = $(j.dataset.target);
      if (!row) return;
      if (row.hidden) for (const c of $("view-benchmarks").querySelectorAll('.bm-chip[data-cat=""], .bm-chip[data-kind=""]')) c.click();
      row.scrollIntoView({ block: "center" });
      row.classList.add("bm-flash");
      setTimeout(() => row.classList.remove("bm-flash"), 1600);
    }
  });
  const BUILDERS = { analysis: buildAnalysis, iqdoc: buildIqdoc, benchmarks: buildBenchmarks };

  // A citation: the source label plus the quoted sentence, linking to that sentence on the
  // source page with a text fragment. "-", "&" and "," are reserved in fragment syntax.
  function citer(citations) {
    return (key) => {
      const c = citations[key];
      const s = c && landscape.sources[c.source_id];
      if (!s) return "";
      const frag = encodeURIComponent(c.quote).replace(/-/g, "%2D");
      return `<a class="cite" href="${esc(s.url)}#:~:text=${frag}" target="_blank" rel="noopener" title="Opens ${esc(s.title || s.publisher)} at this sentence">${esc(c.label)}: “${esc(c.quote)}”</a>`;
    };
  }
  // An acquisition's own evidence: the confirming sentence, labelled with its publisher.
  const dealCite = (a) => {
    const s = landscape.sources[a.source_id];
    return s ? citer({ deal: { ...a, label: s.publisher } })("deal") : "";
  };

  // ---------- Charts ----------
  // Single hue throughout (the site's --brand). The segment pie shades slices by size on
  // one ramp and identifies them by number, because 12 categorical hues cannot be told apart.
  // wide: full-width rows with room for long labels, which wrap instead of being cut off.
  function bars(items, max = Math.max(...items.map((i) => i.value)), wide = false) {
    return `<div class="bars${wide ? " wide" : ""}">${items.map((i) => `
      <div class="bar-row${i.hi ? " hi" : ""}">
        <span class="bar-label" title="${esc(i.label)}">${esc(i.label)}</span>
        <span class="bar-track"><span class="bar" style="width:${Math.max(1, (100 * i.value) / max)}%"></span></span>
        <span class="bar-val">${esc(i.text)}</span>
      </div>`).join("")}</div>`;
  }
  // Ramp step for slice i of n: darkest for the largest share, lightest for the smallest.
  const shade = (i, n) => Math.round(100 - (i * 78) / Math.max(1, n - 1));
  function pie(segs, what = "segment") {
    const R = 116, C = 146, total = segs.reduce((t, s) => t + s.capital_usd, 0);
    // Slices under 4% are labelled outside, alternating between two radii so neighbours don't collide.
    let a0 = -Math.PI / 2, outside = 0;
    const slices = segs.map((s, i) => {
      const share = s.capital_usd / total, a1 = a0 + share * 2 * Math.PI, mid = (a0 + a1) / 2;
      const p = (a, r) => `${(C + r * Math.cos(a)).toFixed(2)} ${(C + r * Math.sin(a)).toFixed(2)}`;
      const d = `M${C} ${C} L${p(a0, R)} A${R} ${R} 0 ${share > 0.5 ? 1 : 0} 1 ${p(a1, R)} Z`;
      const inside = share >= 0.04, lr = inside ? R * 0.66 : R + (outside++ % 2 ? 26 : 12), step = shade(i, segs.length);
      const lp = p(mid, lr).split(" ");
      a0 = a1;
      return `<g class="pt"><path d="${d}" style="fill:color-mix(in oklab, var(--brand) ${step}%, var(--surface))"><title>${esc(`${i + 1}. ${s.name}: ${usd(s.capital_usd)} (${(share * 100).toFixed(1)}%), ${s.companies} companies`)}</title></path>
        <text class="pie-n${inside && step > 55 ? " on-dark" : ""}" x="${lp[0]}" y="${lp[1]}" text-anchor="middle" dominant-baseline="central">${i + 1}</text></g>`;
    });
    return `<svg class="pie" viewBox="0 0 ${2 * C} ${2 * C}" role="img" aria-label="Pie chart of capital by ${what}; the table beside it lists every ${what}">${slices.join("")}</svg>`;
  }
  // Legend table for pie(). Members named in IQdoc's lists link to their row in the
  // Companies table when we have a record for them.
  function segmentTable(segs, largest, mostCompanies, what = "Segment") {
    const total = segs.reduce((t, s) => t + s.capital_usd, 0);
    const member = (name) => {
      const id = companyId(name);
      return id ? `<a class="company-link" data-company="${esc(id)}" href="?view=companies#open=${encodeURIComponent(id)}">${esc(name)}</a>` : esc(name);
    };
    const nameCell = (s) => {
      const badges = `${s === largest ? ` <span class="badge">most capital</span>` : ""}${s === mostCompanies ? ` <span class="badge">most companies</span>` : ""}`;
      return s.members?.length
        ? `<details><summary>${esc(s.name)}${badges}</summary><span class="sub">${s.members.map(member).join(", ")}</span></details>`
        : `${esc(s.name)}${badges}`;
    };
    return `<table class="an-rank mk-table mk-legend"><thead><tr><th>#</th><th>${esc(what)}</th><th class="num">Capital</th><th class="num">Share</th><th class="num">Cos</th></tr></thead>
      <tbody>${segs.map((s, i) => `<tr>
        <td><span class="swatch" style="background:color-mix(in oklab, var(--brand) ${shade(i, segs.length)}%, var(--surface))"></span>${i + 1}</td>
        <td>${nameCell(s)}</td>
        <td class="num">${usd(s.capital_usd)}</td><td class="num">${((100 * s.capital_usd) / total).toFixed(1)}%</td><td class="num">${s.companies}</td></tr>`).join("")}</tbody></table>`;
  }
  // Match a company name as IQdoc writes it ("Wordsmith AI", "midpage") to a record id.
  const normName = (s) => String(s).toLowerCase().replace(/[^a-z0-9]/g, "").replace(/(ai|technologies|technology)$/, "");
  let nameIndex = null;
  function companyId(name) {
    if (!nameIndex) {
      nameIndex = new Map();
      for (const c of landscape.companies) for (const n of [c.name, c.id, ...(c.aliases || [])]) nameIndex.set(normName(n), c.id);
    }
    return nameIndex.get(normName(name)) || null;
  }
  // One row per benchmark: coverage and size, who marks it, what it tests, its key finding
  // (with where that finding comes from), popularity and pill links to paper, data and code.
  function benchmarkTable(rows) {
    const from = { iqdoc: "IQdoc review", paper: "paper", leaderboard: "leaderboard", announcement: "vendor announcement" };
    const linkLabel = (key, url) => ({ paper: "Paper", dataset: /huggingface\.co/.test(url) ? "Hugging Face" : "Dataset",
      code: /github\.com/.test(url) ? "GitHub" : "Code", leaderboard: "Leaderboard", report: "Report", announcement: "Announcement",
      site: "Website", journal: "Journal", conference: "Conference" })[key] || key;
    const builder = (r) => {
      const c = r.company_id && landscape.companies.find((x) => x.id === r.company_id);
      return c ? `<a class="company-link" data-company="${esc(c.id)}" href="?view=companies#open=${esc(c.id)}">${esc(r.run_by)}</a>` : esc(r.run_by);
    };
    const num = (n) => (n == null ? null : n.toLocaleString());
    const list = (xs) => (xs?.length ? xs.map((x) => `<div>${esc(x)}</div>`).join("") : `<span class="sub">Not stated</span>`);
    // Data licence (Hugging Face card) and code licence (GitHub), each linking to where it is stated.
    const licence = (l = {}) => {
      const one = (label, name, url) => name && `<div><span class="sub">${label}</span> <a href="${esc(url)}" target="_blank" rel="noopener">${esc(/^(unknown|other)$/i.test(name) ? "Unknown" : name.toUpperCase())}</a></div>`;
      return [one("Data", l.data, l.data_url), one("Code", l.code, l.code_url)].filter(Boolean).join("") || `<span class="sub">None stated</span>`;
    };
    const popularity = (p = {}) => {
      const parts = [p.citations != null && `${num(p.citations)} citations`, p.hf_downloads != null && `${num(p.hf_downloads)} downloads`,
        p.github_stars != null && `${num(p.github_stars)} stars`].filter(Boolean);
      return parts.length ? parts.map((x) => `<div>${x}</div>`).join("") : `<span class="sub">—</span>`;
    };
    return `<div class="mk-scroll"><table class="an-rank mk-table bm-table">
      <thead><tr><th>Benchmark</th><th>Jurisdiction</th><th>Language</th><th>Built and marked by</th><th>Tests</th><th>Key finding</th><th>Use</th><th>Licence</th><th>Links</th></tr></thead>
      <tbody>${rows.map((r, i) => {
        const links = Object.entries(r.links || {});
        return `<tr id="bm-${esc(r.id)}" data-cat="${esc(r.category)}" data-kind="${esc(r.run_by_type)}" data-rank="${i}" data-year="${esc(r.year)}">
          <td><strong>${esc(r.name)}</strong>
            <div class="sub">${esc(BM_CATEGORY[r.category] || r.category)} · ${esc(r.year)} · ${esc(r.measures)}</div>
            ${r.size ? `<div class="sub">${esc(r.size)}</div>` : ""}</td>
          <td class="bm-where">${list(r.jurisdictions)}</td>
          <td class="bm-where">${list(r.languages)}</td>
          <td><span class="kind kind-${esc(r.run_by_type)}">${esc(BM_KIND[r.run_by_type] || r.run_by_type)}</span><div class="sub">${builder(r)}</div></td>
          <td class="sub">${esc(r.scope)}</td>
          <td>${esc(r.finding)} <span class="sub">(${esc(from[r.finding_from] || r.finding_from)})</span>
            ${r.note ? `<div class="bm-note">${esc(r.note)}</div>` : ""}</td>
          <td class="sub bm-pop">${popularity(r.popularity)}</td>
          <td class="bm-lic">${licence(r.license || undefined)}</td>
          <td class="bm-links">${links.length ? links.map(([k, u]) => `<a class="pill" href="${esc(u)}" target="_blank" rel="noopener">${esc(linkLabel(k, u))}</a>`).join("")
            : `<span class="sub">No public link</span>`}</td>
        </tr>`;
      }).join("")}</tbody></table></div>`;
  }
  function ranking(rows) {
    const pct = (v) => `<span class="mini"><span style="width:${Math.round(v * 100)}%"></span></span>`;
    return `<div class="mk-scroll"><table class="an-rank">
      <thead><tr><th>#</th><th>Company</th><th class="num">Overlap</th><th>Rigour</th><th>Legal</th><th>Quadrant</th><th>Beachhead fit</th></tr></thead>
      <tbody>${rows.map((r, i) => `<tr>
        <td class="sub">${i + 1}</td><td><strong>${esc(r.name)}</strong></td><td class="num">${r.overlap.toFixed(2)}</td>
        <td>${pct(r.rigour)} <span class="sub">${r.rigour.toFixed(2)}</span></td><td>${pct(r.legal)} <span class="sub">${r.legal.toFixed(2)}</span></td>
        <td class="sub">${esc(r.quadrant)}</td><td class="sub">${esc(r.beachhead.join(", "))}</td></tr>`).join("")}</tbody>
    </table></div>`;
  }

  // ---------- Markdown ----------
  // Relative links: ../data/companies/<id>.yaml opens that company in the Companies table,
  // documents rendered on this site (IN_SITE) switch to their tab, and anything else points
  // at GitHub (the site doesn't publish .md files as pages). `source-id` code spans become
  // links to that source.
  function renderMarkdown(md, file) {
    const div = document.createElement("div");
    div.innerHTML = DOMPurify.sanitize(marked.parse(md));
    const dir = file.split("/").slice(0, -1);
    const companies = new Map(landscape.companies.map((c) => [c.id, c]));
    for (const a of div.querySelectorAll("a[href]")) {
      const href = a.getAttribute("href");
      if (!/^(https?:|mailto:|#)/.test(href)) {
        const parts = [...dir];
        for (const seg of href.split("/")) seg === ".." ? parts.pop() : seg !== "." && parts.push(seg);
        const path = parts.join("/");
        const company = companies.get((path.match(/^data\/companies\/([a-z0-9-]+)\.ya?ml$/) || [])[1]);
        if (company) {
          a.href = `?view=companies#open=${encodeURIComponent(company.id)}`;
          a.className = "company-link"; a.dataset.company = company.id;
          a.title = company.what_they_do || company.name;
          continue;
        }
        if (IN_SITE[path] && VIEWS.includes(IN_SITE[path].view)) {
          a.href = `?view=${IN_SITE[path].view}`;
          a.className = "doc-link"; a.dataset.view = IN_SITE[path].view; a.dataset.target = IN_SITE[path].id;
          continue;
        }
        a.href = `https://github.com/${REPO}/blob/main/${path}`;
      }
      a.target = "_blank"; a.rel = "noopener";
    }
    for (const code of div.querySelectorAll("code")) {
      const s = landscape.sources[code.textContent.trim()];
      if (s && !code.closest("a")) {
        const a = document.createElement("a");
        a.href = s.url; a.target = "_blank"; a.rel = "noopener";
        a.title = [s.title, s.publisher, s.published_date].filter(Boolean).join(" · ");
        code.replaceWith(a); a.appendChild(code);
      }
    }
    return div.innerHTML;
  }
})();
