# Market analysis: verifiable legal reasoning

*Analysis and opinion, written 23 October 2026, on verifiable legal reasoning. The facts it relies on live in `data/` and are cited by source id (for example `pramaana-techtimes`, defined in [data/sources.yaml](../data/sources.yaml)) or by company record (for example `metis-reasoning`). Scores come from [overlap.js](overlap.js); the full table is in [overlap.md](overlap.md).*

## Summary

- **What "verifiable legal reasoning" means here.** A *form of reasoning*, not a product category: law and jurisprudence are held as a knowledge graph, a claim enters an answer only if an authority supports it and the step can be checked, and every answer comes with an exportable trace. The reference profile is [verifiable-reasoning-profile.yaml](verifiable-reasoning-profile.yaml). UK tax law is used as an example first domain; the same reasoning should transfer to any area of law.
- **There are four families of "verifiable" reasoning, and none does all of it:**
  1. **Rules as code** (Legalese, Catala, OpenFisca, PolicyEngine, Neota Logic) executes encoded rules deterministically. It is strong on statute but cannot handle open-textured law or reasoning from precedent.
  2. **Formal proof** (Pramaana Labs, Imandra; Harmonic and Axiom in mathematics) withholds any answer it cannot prove. It is only as good as the encoded rules (`pramaana-techtimes`).
  3. **Evidence-gated reasoning** (Metis Reasoning; UnlikelyAI and Elemental Cognition nearby) accepts claims only on evidence and tracks certainty. It is the closest in spirit but has no legal product.
  4. **Citation verification** (Clearbrief, BriefCatch, CiteProof, CiteSentinel, and Google's citation-verification skill) checks citations in a document after it is written. It verifies citations, not reasoning.
- **The white space.** Nobody documents *verified reasoning over jurisprudence*: chains of argument from case law and statute in which each step is checked against a structured body of authority and the trace can be exported. A knowledge graph plus evidence gating is the combination that aims at it, and only Metis documents both.
- **The closest new entrant is Pramaana Labs** (Palo Alto; $27M seed led by Khosla, June 2026). It encodes tax and legal rules in formal logic, returns only answers it can prove, and names tax as its first vertical (`pramaana-home`, `pramaana-tnw`). It owns the "provable tax answers" story, but its method is rules plus proof, not reasoning from precedent.
- **The incumbents have not documented this kind of verification.** Thomson Reuters, LexisNexis, Harvey, Blue J and Croner-i document cited answers and human review at most. A re-check of TR's October 2026 tax launch found an assumptions tab, but no reasoning view or audit log (`tr-cocounsel-tax-2026`). Their advantage is content and distribution, not the form of reasoning.
- **Recommended position:** the verification layer for legal reasoning. In practice that means a reasoning engine that combines a jurisprudence graph with evidence gating, offered as an API or MCP tool that other legal AI products and the large platforms can call. It starts with UK tax, where buyers need defensibility and HMRC's guidance on generative AI favours traceability (`hmrc-genai-guidance`).

## 1. The four families of verifiable reasoning

The `approach.verification` field records how each company checks conclusions; [overlap.md](overlap.md) lists each company's mechanisms.

### 1.1 Rules as code: deterministic, but limited to statute

| Company | What it does | Note |
|---|---|---|
| **Legalese** (Singapore) | L4 language; rules exposed as APIs and MCP tools so AI agents *execute* rules instead of interpreting them, with a full evaluation trace (`legalese-verification`) | The closest *architecture* to the "verification layer for agents" idea; formal verification of rule sets is listed as future work |
| **Catala** (Inria, France) | Code written beside the statute it implements; France's family benefits agency adopted it in June 2026 to replace its COBOL engine (`catala-cnaf-lmi`) | Open-source reference for code faithful to the statute |
| **OpenFisca / PolicyEngine** | Open rules-as-code engines for tax and benefits, used by governments; PolicyEngine covers UK tax (`openfisca-home`, `policyengine-uk-pypi`) | Data or computation partners, not competitors |
| **Neota Logic** (New York) | No-code rules and workflows that govern calls to LLMs, with "a full audit trail" (`neota-home`) | Sells to law firms today; its audit claims are marketing copy |

**Implication:** rules as code is the mature answer to "deterministic and traceable", and it is moving towards agents (Legalese's MCP server). Verifiable legal reasoning should *use* it for computable statute, such as tax calculations, and differentiate on interpretation and precedent.

### 1.2 Formal proof: strongest guarantees, rules-bound

| Company | What it does | Note |
|---|---|---|
| **Pramaana Labs** | Experts encode rules in formal logic (Lean, per press coverage); an LLM drafts; a proof engine checks; only proven answers are returned, with "proof artifacts that domain experts can inspect" (`pramaana-home`, `pramaana-techtimes`) | **Most direct rival on positioning**; tax first; former IRS Commissioner as adviser; no customers disclosed |
| **Imandra** | Reasoning-as-a-service: formal verification engines connected to LLM assistants over MCP (`imandra-universe`) | Finance and code; shows formal reasoning can be sold as a tool |
| **Harmonic, Axiom Math** | Lean-verified mathematical reasoning; $1.45B and about $1.6B valuations (`harmonic-series-c`, `axiom-seedtable`) | Infrastructure and talent signal; investors are paying for verified reasoning |

**Implication:** investors now fund "proof, not probability". Pramaana's limit is the opening for reasoning over precedent: a proof is only as good as the encoded rule (`pramaana-techtimes`), and legal disputes turn on which rule applies and how it is read.

### 1.3 Evidence-gated reasoning: closest in spirit

| Company | What it does | Note |
|---|---|---|
| **Metis Reasoning** (London) | Explicit record of knowledge and certainty; claims accepted only when evidence supports them; reasoning "anyone can check step by step"; legal named among target areas (`metis-tnw`) | The only record documenting both core mechanisms (an explicit knowledge record and evidence gating). **No product yet**, about 12 people, AlphaGo co-creator as CEO. Partner, acquirer or competitor |
| **UnlikelyAI** (London) | Neurosymbolic; each verdict cites "the clause that fired and the evidence" (`unlikelyai-home`) | Financial services, insurance and audit; could move into legal |
| **Elemental Cognition** | LLMs plus a formal reasoning engine for high-stakes decisions (`ec-accuracy`) | Public sector and enterprise; not legal |

**Implication:** this is the family verifiable legal reasoning belongs to. Metis validates the thesis at research level; a legal entrant's edge has to be legal depth: a jurisprudence graph, good-law and time-validity checks, and legal evaluation.

### 1.4 Citation verification: checking the output, not the reasoning

| Company | Checks | Trace |
|---|---|---|
| **Clearbrief** | Citation exists, quotes are accurate, source supports the proposition (semantic score); non-generative (`clearbrief-citecheck-lawnext`) | Cite-check report kept in the case file as an audit trail |
| **BriefCatch RealityCheck** | Deterministic citation check, then AI checks quotes and proposition support (`briefcatch-realitycheck-atl`) | Per-citation verdict with explanation |
| **CiteProof** | Existence and quotes against CourtListener and GovInfo; no LLMs; leaves good law to citators (`citeproof-home`) | Downloadable verification record |
| **CiteSentinel** (BrentWorks) | Existence and match against registries; does not yet check proposition support (`brentworks-citesentinel`) | — |
| **Google** (Gemini Enterprise for Legal) | Citation verification as a platform skill (`google-gemini-legal`) | Not described |

**Implication:** citation checking is becoming a commodity, sold at $49 a brief or bundled by Google. It also creates demand: courts sanction fabricated citations, so lawyers already pay for verification. A reasoning trace is the same purchase, moved upstream.

### 1.5 Legal AI incumbents: the buyers' current tools

Thomson Reuters, LexisNexis (Tolley), Harvey, Legora, Blue J, Croner-i, GAIN Tax, vLex, Doctrine and Midpage document **cited answers**, **curated content** and **human review**. None documents step-level verification or an exportable trace. TR's reasoning trace is recorded as unknown after a re-check (`tr-cocounsel-tax-2026`). They own the content, the customers and the distribution. For a verification layer they are **channels or acquirers** as much as rivals: RELX bought Doctrine and Clio bought vLex for about $1B (`doctrine-relx-completion`, `vlex-clio-completion`).

The horizontal platforms (Anthropic, Google, Microsoft, OpenAI) connect to legal content and tools rather than verifying reasoning themselves (`anthropic-claude-legal-tc`, `microsoft-copilot-legal`). Each has a plug-in or MCP route, which suits a verification layer.

## 2. How we measure overlap

[overlap.js](overlap.js) scores every record on two axes and reports the starting domain separately:
- **Reasoning rigour (70%):** strongest documented verification (40%), grounding (30%) and trace level (30%).
- **Legal applicability (30%):** whether the reasoning is applied to law at all. A specific area of law scores highest, then general legal AI, then horizontal AI aimed at law.
- **Shared mechanisms:** which grounding and verification methods of the reference profile each company also documents.
- **Beachhead fit (not scored):** whether it covers tax and/or the UK.

Unknown fields score 0 and are listed, so a low score can mean "not yet researched". Rerun `node analysis/overlap.js --write` after editing records.

**Results as of this analysis:**

| Quadrant | Companies |
|---|---|
| Verifiable legal reasoning | Legalese, PolicyEngine, Neota Logic, Imandra, Pramaana Labs, Catala, UnlikelyAI, Clearbrief, OpenFisca, CiteProof |
| Verifiable reasoning, not legal (yet) | Metis Reasoning, Harmonic, Axiom Math, Elemental Cognition |
| Legal AI, weaker documented verification | Incumbents and AI-native legal tools |
| Peripheral | Anthropic, Microsoft, Google |

Caveats: the top quadrant mixes very different mechanisms. Rules engines and citation checkers score high on rigour because their checks are deterministic, not because they reason about law. Read the "shared mechanisms" column, not just the score. The incumbents' low scores reflect what they *document*, not necessarily what they build.

## 3. Threats, ranked

1. **Pramaana Labs extends formal proof from tax rules into legal interpretation.** It has the funding and the same story. *Mitigation:* lead on jurisprudence and case-law reasoning, which formal proof handles poorly, and publish evaluations.
2. **Metis Reasoning ships a legal product.** It has the same thesis and a stronger research brand. *Mitigation:* partner early, or win the legal depth (graph, evaluation, buyers) that a horizontal lab would rather license than build.
3. **An incumbent adds verification on top of its content.** TR's "why it's right" message shows intent. *Mitigation:* be the layer they license; keep the trace format open.
4. **Rules-as-code moves up into agents** (Legalese's MCP rules). This covers the deterministic part of the market. *Mitigation:* integrate it rather than compete.
5. **Citation checking becomes a free platform feature** (Google). This sets buyers' expectations at "citations are checked". *Mitigation:* sell the reasoning trace, not citation checking.

## 4. Implications for the business model

- **The product is the reasoning engine and its trace, not a domain app.** Build it domain-agnostic: graph schema, evidence gating, trace format. Ship UK tax as the first *content pack*, where buyers need defensibility and HMRC asks that users can "identify the source data used" (`hmrc-genai-guidance`).
- **Two ways to sell:**
  1. Direct to professionals in the first domain: mid-tier tax advisers and in-house tax teams.
  2. As an API or MCP verification layer for legal AI vendors and platforms, following the route Legalese and Imandra take with MCP.
- **Second domain:** pick one where reasoning from precedent dominates and buyers already pay for verification. Litigation fits: the citation-checker market shows sanctions-driven demand.
- **Partners rather than rivals:** rules-as-code engines for computable statute (Catala, OpenFisca, PolicyEngine); publishers for commentary; Metis or UnlikelyAI for reasoning research.
- **Proof:** publish a benchmark that scores *trace correctness* on real legal questions, not just answer accuracy. Pramaana, Elemental Cognition and GAIN Tax all lead with accuracy claims; a trace benchmark stands apart from them.

## 5. Gaps in this analysis

- **Approach fields are empty for many legal AI records**, including Luminance, Spellbook, Icertis, Ironclad, LegalOn and Legora. Their verification may be stronger than recorded.
- **Families not yet researched:**
  - legal argumentation and reasoning research groups (Logical English and others);
  - Oracle Intelligent Advisor and other policy-automation tools;
  - Blawx (its domain now redirects elsewhere);
  - legal knowledge-graph vendors (Jus Mundi, CaseMine);
  - Hebbia's traceable answers.
- **Facts to confirm** are in each record's `research.notes`. The most important are Pramaana's HQ and its first tax jurisdiction, Metis's funding, and whether Neota Logic's audit-trail claims hold up.
- **Still to do:** buyer interviews and sizing the market for verification, as opposed to research.
