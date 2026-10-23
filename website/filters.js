// Table filters (facets), shared by the website and tests. No DOM access here.
// Within a facet, chips are OR-ed; across facets they are AND-ed. A record with no data
// for a facet only matches that facet's "unknown" chip, so gaps stay visible.

const UNKNOWN = "unknown";

// Founding eras for the "Founded" facet. Gen-AI era starts with ChatGPT's launch year.
const ERAS = [
  { value: "pre_2015", label: "Before 2015", test: (y) => y < 2015 },
  { value: "2015_2021", label: "2015–2021", test: (y) => y >= 2015 && y <= 2021 },
  { value: "genai", label: "Gen-AI era (2022+)", test: (y) => y >= 2022 },
];

// approach.reasoning_trace levels, lowest first. The trace facet means "at least this level".
const TRACE_ORDER = ["none", "cited_answer", "step_level_citations", "full_trace", "exportable_audit_log"];

const keysOf = (v) => (Array.isArray(v) ? v : Object.keys(v || {}));
const orUnknown = (xs) => (xs.length ? xs : [UNKNOWN]);

// Each facet: key (URL/state key), title, options [{ value, label }], values(c) → string[],
// and optionally match(c, selected) when "any value in selected" isn't the rule.
function buildFacets(vocabulary) {
  const vocab = (k) => keysOf(vocabulary[k]).map((value) => ({ value }));
  const groups = vocabulary.capability_groups || {};
  const capsOf = (g) => (groups[g] && groups[g].capabilities) || [];
  const groupOf = (cap) => Object.keys(groups).find((g) => capsOf(g).includes(cap));
  const caps = (c) => (c.product && c.product.capabilities) || [];

  return [
    {
      key: "era", title: "Founded",
      options: ERAS.map(({ value, label }) => ({ value, label })),
      values: (c) => (c.founded_year == null ? [UNKNOWN] : ERAS.filter((e) => e.test(c.founded_year)).map((e) => e.value)),
    },
    {
      key: "native", title: "AI-native",
      options: [{ value: "ai_native", label: "AI-native" }, { value: "established", label: "Established" }],
      values: (c) => [c.ai_native == null ? UNKNOWN : c.ai_native ? "ai_native" : "established"],
    },
    {
      key: "cat", title: "Category",
      options: vocab("categories"),
      values: (c) => orUnknown([c.classification?.primary_category, ...(c.classification?.secondary_categories || [])].filter(Boolean)),
    },
    {
      // Product families. Picking capabilities inside a selected family narrows that family.
      key: "type", title: "Product type",
      options: Object.keys(groups).map((value) => ({ value, label: groups[value].label })),
      values: (c) => orUnknown([...new Set(caps(c).map(groupOf).filter(Boolean))]),
      match: (c, selected, state) => {
        if (selected.includes(UNKNOWN) && !caps(c).length) return true;
        const picked = state.cap || [];
        const allowed = selected.filter((g) => g !== UNKNOWN).flatMap((g) => {
          const narrowed = capsOf(g).filter((x) => picked.includes(x));
          return narrowed.length ? narrowed : capsOf(g);
        });
        return caps(c).some((x) => allowed.includes(x));
      },
    },
    {
      // Individual capabilities; only shown, and only applied, through the "type" facet above.
      key: "cap", title: "Capabilities", sub: "type",
      options: vocab("capabilities"),
      values: (c) => caps(c),
      match: () => true,
      groupOf,
    },
    { key: "area", title: "Practice area", options: vocab("practice_areas"), values: (c) => orUnknown(c.market?.practice_areas || []) },
    { key: "seg", title: "Customers", options: vocab("customer_segments"), values: (c) => orUnknown(c.classification?.customer_segments || []) },
    { key: "ground", title: "Grounding", options: vocab("grounding"), values: (c) => orUnknown(c.approach?.grounding || []) },
    { key: "verif", title: "Verification", options: vocab("verification"), values: (c) => orUnknown(c.approach?.verification || []) },
    {
      key: "trace", title: "Reasoning trace (at least)", single: true,
      options: TRACE_ORDER.map((value) => ({ value })),
      values: (c) => [c.approach?.reasoning_trace ?? UNKNOWN],
      match: (c, selected) => {
        const t = c.approach?.reasoning_trace;
        if (selected.includes(UNKNOWN)) return t == null;
        return t != null && TRACE_ORDER.indexOf(t) >= Math.min(...selected.map((s) => TRACE_ORDER.indexOf(s)));
      },
    },
  ];
}

function facetMatches(c, facet, state) {
  const selected = state[facet.key] || [];
  if (!selected.length) return true;
  return facet.match ? facet.match(c, selected, state) : facet.values(c).some((v) => selected.includes(v));
}

// True when c passes every facet, optionally ignoring one facet key (used for counts).
function matchesFacets(c, state, facets, skip) {
  return facets.every((f) => f.key === skip || facetMatches(c, f, state));
}

// counts[key][value]: how many companies have that value among those passing the base
// filter and every *other* facet. That is the result size if the chip were the only one
// selected in its facet. Capabilities are counted against the same pool as product types.
function facetCounts(companies, state, facets, base = () => true) {
  const counts = {};
  for (const f of facets) {
    const skip = f.sub || f.key;
    const pool = companies.filter((c) => base(c) && matchesFacets(c, state, facets, skip));
    const n = (counts[f.key] = {});
    for (const c of pool) for (const v of f.key === "trace" ? traceAtLeast(c) : f.values(c)) n[v] = (n[v] || 0) + 1;
  }
  return counts;
}

// A record at full_trace also counts towards "at least cited_answer", and so on.
function traceAtLeast(c) {
  const t = c.approach?.reasoning_trace;
  return t == null ? [UNKNOWN] : TRACE_ORDER.slice(0, TRACE_ORDER.indexOf(t) + 1);
}

if (typeof module !== "undefined") module.exports = { UNKNOWN, ERAS, TRACE_ORDER, buildFacets, matchesFacets, facetCounts };
