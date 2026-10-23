# Acquisitions: who buys what in legal AI, and why

*Analysis and opinion, written 23 October 2026. Facts carry source ids defined in [data/sources.yaml](../data/sources.yaml), and every target with a record links to it in the Companies table. Each deal is tagged with one "what was bought" label, based on the reason the buyer gave; that tagging is our judgement. Quoted phrases are as given in the cited source. Deals we could confirm only from a tracker are listed separately at the end.*

## Summary

- **25 confirmed deals since 2023, by six kinds of buyer.** AI-native platforms made 8 of them, all in 2026. Practice-management vendors made 5, information incumbents 5, enterprise software companies 4, contract-AI vendors 2 and a legal services firm 1.
- **The biggest prices were paid for legal content and AI-native products.** Clio paid about $1B for [vLex](../data/companies/vlex.yaml) (`clio-series-g-prn`), and Thomson Reuters paid $650M for [Casetext](../data/companies/casetext.yaml) (`casetext-orrick`). Since 2025, almost every price has gone undisclosed.
- **Only 2 of the 25 deals bought a verification or trust layer.** Both came recently: [Wexler AI](../data/companies/wexler-ai.yaml) to Legora in July 2026, and Guardrails AI to Harvey in September 2026. In both, the buyer's stated reason is trust in AI agents.
- **What gets bought most is structured legal data and new markets.** Five deals bought content or structured data, ten bought a new vertical or market, and six bought an AI product for an established vendor.

## Who is buying, and what they buy

| Buyer type | Buyers (deals) | What they buy |
|---|---|---|
| AI-native platforms | [Legora](../data/companies/legora.yaml) (5), [Harvey](../data/companies/harvey.yaml) (3) | Layers under their agents (legal data, facts, guardrails), plus new verticals and markets |
| Practice-management vendors | [Clio](../data/companies/clio.yaml) (3), [Filevine](../data/companies/filevine.yaml) (2) | Legal content and research, plus new customer groups (large firms, courts, transactional lawyers) |
| Information incumbents | [Thomson Reuters](../data/companies/thomson-reuters.yaml) (2), RELX / [LexisNexis](../data/companies/lexisnexis.yaml) (1), Wolters Kluwer (1), Clarivate (1) | AI-native products and structured data that extend their content, plus adjacent workflows (patent drafting) |
| Enterprise software | Docusign (1), Workday (1), Archer (1), Carta (1) | Contract and compliance AI to embed in their wider suites, and legal work for their customers (Carta) |
| Contract-AI vendors | [Icertis](../data/companies/icertis.yaml) (1), [LegalOn](../data/companies/legalon.yaml) (1) | Adjacent AI features and products |
| Legal services firms | Scissero (1) | A rival's services team and clients |

## Deal ledger

| Date | Buyer | Target | Price | What the target did | Buyer's stated reason | What was bought |
|---|---|---|---|---|---|---|
| Jun 2023 | Thomson Reuters | [Casetext](../data/companies/casetext.yaml) | $650M cash | AI legal research and CoCounsel, the AI assistant it built on GPT-4 | Builds on TR's commitment to spend more than $100M a year on AI (`casetext-orrick`) | AI product |
| Feb 2024 | Archer | Compliance.ai | Undisclosed | AI regulatory change management | To help clients "supplement their compliance initiatives with cutting-edge AI technology" (`complianceai-archer`) | AI product |
| May 2024 | Docusign | [Lexion](../data/companies/lexion.yaml) | $165M cash | AI contract management | To accelerate its move into "Intelligent Agreement Management" (`lexion-docusign`) | AI product |
| Jul 2024 | Clarivate | Rowan Patents (Rowan TELS) | Undisclosed | Patent drafting and prosecution software | Extends Clarivate's IP workflow tools into patent preparation and prosecution (`rowan-clarivate`) | New vertical |
| Sep–Oct 2024 | Workday | Evisort | About $310M (tracker) | AI contract intelligence | To "help customers unlock the value of their most critical data" (`evisort-lit`, `evisort-marketscreener`) | AI product |
| Mar 2025 | Clio | [ShareDo](../data/companies/sharedo.yaml) | Undisclosed | Matter management for large law firms, now Clio Operate | A "fully comprehensive solution for law firms of all sizes" (`sharedo-oaklins`) | New market (large firms) |
| May 2025 | Filevine | Parrot | Undisclosed | Remote depositions with AI medical-record chronologies | Not stated; now Depositions by Filevine (`pincites-filevine`) | New vertical |
| May 2025 | Wolters Kluwer | [Brightflag](../data/companies/brightflag.yaml) | $482M (EUR 425M) | Legal spend and matter management | See record (`brightflag-wk`) | New market |
| Jun–Nov 2025 | Clio | [vLex](../data/companies/vlex.yaml) | About $1B | Over 1B legal documents in 110 jurisdictions, Vincent AI, Docket Alarm | Research was Clio's "number one feature request" (`clio-vlex-newton-lawnext`, `clio-series-g-prn`) | Content and data |
| Oct 2025 | LegalOn | [Fides](../data/companies/fides.yaml) | Undisclosed | Entity and board management | Removing "tedious, time-consuming tasks" for legal teams (`legalon-fides`) | New vertical |
| Nov 2025 | Icertis | Dioptra | Undisclosed | AI contract redlining and review | Next step after launching its Vera AI (`icertis-dioptra-2025`) | AI product |
| Dec 2025 | Scissero | [Robin AI](../data/companies/robin-ai.yaml)'s managed services team | Undisclosed | Managed legal services (about 70 staff); not Robin AI's technology | Robin AI had failed to raise a new round and sought a buyer (`robin-scissero-al`) | Team |
| Dec 2025–Jan 2026 | Filevine | Pincites | Undisclosed | Contract drafting and redlining in Word | A "best-in-class redlining solution" (`pincites-filevine`) | AI product |
| Jan 2026 | Harvey | Hexus | Undisclosed | Product demo and guide tools (not a legal company) | Its team works on Harvey's in-house legal products (`hexus-harvey-yahoo`) | Team |
| Feb 2026 | Thomson Reuters | [Noetica](../data/companies/noetica.yaml) | Undisclosed | Knowledge graph of 1.5B+ deal provisions | "Real-time market context" inside CoCounsel (`noetica-tr-blog`, `noetica-tr-6k`) | Content and data |
| Mar 2026 | Legora | [Walter AI](../data/companies/walter-ai.yaml) | Undisclosed | Agentic legal workflows for Canadian firms | Agent-native design and a Canadian presence (`walter-legora-press`) | New market (Canada) |
| Apr 2026 | Legora | [Qura](../data/companies/qura.yaml) | Undisclosed | Structured EU and Swedish legal databases | Legal research is "a cornerstone of the legal AI stack" (`qura-legora-al`, `qura-legora-press`) | Content and data |
| Apr–Sep 2026 | RELX | [Doctrine](../data/companies/doctrine.yaml) | Undisclosed | French legal research and intelligence | See record (`doctrine-relx-agreement`, `doctrine-relx-completion`) | Content and data |
| May 2026 | Legora | [Graceview](../data/companies/graceview.yaml) | Undisclosed | Regulatory monitoring with its own taxonomy, 100+ jurisdictions | Real-time regulatory visibility inside Legora (`graceview-legora-press`) | Content and data |
| May 2026 | Carta | Avantia | Undisclosed | AI-enabled law firm for asset managers, now Carta Law | Legal and compliance work inside Carta's software for private capital (`avantia-carta-itbrief`) | New vertical |
| Jun 2026 | Legora | [Cadastral](../data/companies/cadastral.yaml) | Undisclosed | AI agents for commercial real estate | Real estate legal teams "underserved by purpose-built AI" (`cadastral-nonbillable`) | New vertical |
| Jul 2026 | Harvey | [Benchmark](../data/companies/benchmark-ai.yaml) | Undisclosed | Knowledge system for asset managers | "A firm's edge is its institutional knowledge" (`benchmark-harvey`) | New vertical |
| Jul 2026 | Legora | [Wexler AI](../data/companies/wexler-ai.yaml) | Undisclosed | Fact extraction and verification across very large document sets | The "fact layer" under its agents; "source-traceable fact development" (`wexler-legora-press`) | Verification and trust |
| Sep 2026 | Harvey | Guardrails AI | Undisclosed | Guardrails, evaluation and simulation for AI agents (not a legal company) | Firms ask "how do you know what it will do?" (`guardrails-harvey`) | Verification and trust |
| Sep 2026 | Clio | [Learned Hand](../data/companies/learned-hand.yaml) | Undisclosed | AI workspace for judges and court staff | Clio's first move into the judiciary (`learned-hand-aba`, `learned-hand-lit`) | New market (courts) |

**Counts by what was bought:**

| What was bought | Deals |
|---|---|
| New vertical or market | 10 |
| AI product | 6 |
| Content and data | 5 |
| Verification and trust | 2 |
| Team | 2 |

## Three case studies

### Legora: five deals in five months

[Legora](../data/companies/legora.yaml) bought a new market (Walter AI, Canada), legal data (Qura), regulatory data (Graceview), a vertical (Cadastral, commercial real estate) and a fact layer (Wexler).

[Qura](../data/companies/qura.yaml) is the clearest data deal. It is a ten-person Stockholm company founded in 2023. It builds structured databases of Swedish sources (SFS, SOU, NJA) and EU sources (EUR-Lex, ESMA, EDPB), and shows the source passages behind each answer. It is live in 27 jurisdictions and strongest in competition law (`qura-legora-al`).

Artificial Lawyer reads the deal as Legora compensating for having no publisher-grade content, by owning a new way to structure open legal data (`qura-legora-al`). Legora's own announcement says Qura's structuring "lets AI reason over it reliably" (`qura-legora-press`).

### Clio and vLex: the practice of law meets the business of law

[Clio](../data/companies/clio.yaml) sells practice-management software: matters, billing, intake and documents. [vLex](../data/companies/vlex.yaml) sells legal content (over a billion documents across 110 jurisdictions) and Vincent AI, its research and drafting assistant built on that content (`clio-series-g-prn`).

Jack Newton, Clio's CEO, gave three reasons:
- legal research was Clio's "number one feature request";
- AI will merge the "business of law" with the "practice of law";
- the combined company can compete with what he called the Thomson Reuters and LexisNexis "duopoly" (`clio-vlex-newton-lawnext`).

Since then, Clio has used the same pattern to reach new customers. It bought ShareDo for large firms and Learned Hand for courts (`sharedo-oaklins`, `learned-hand-aba`).

### Incumbents buy AI-native products and structured data

Thomson Reuters bought [Casetext](../data/companies/casetext.yaml) in 2023 for its AI assistant, CoCounsel, which is now TR's AI brand (`casetext-orrick`). In 2026 it bought [Noetica](../data/companies/noetica.yaml), whose asset is a knowledge graph of 1.5B+ deal provisions (`noetica-tr-blog`).

RELX bought [Doctrine](../data/companies/doctrine.yaml), the French legal research platform (`doctrine-relx-completion`). In each case the incumbent added AI or structured data on top of the content it already owns.

## Patterns

1. **Structured legal data commands the highest prices.** vLex (about $1B) and Casetext ($650M) are the two largest disclosed prices. Qura, Graceview and Noetica are each valued for how they structure legal information, not just for holding documents.
2. **AI-native platforms buy layers under their agents.** Legora and Harvey bought data (Qura, Graceview), facts (Wexler) and agent reliability (Guardrails AI), each framed as making agents dependable at scale.
3. **Verification is the newest pattern, and the thinnest.** Only two deals bought it, both in July–September 2026, and neither is a legal-reasoning verifier. Wexler checks facts, and Guardrails AI tests how agents behave.
4. **Practice-management vendors buy their way into content and new customers.** Clio's three deals added content and research, large firms and courts. Filevine's two added depositions and transactional work.
5. **Most targets are small, and prices go undisclosed.** Qura had about ten people and Graceview fewer than twenty (`graceview-capitalbrief`). The 2026 deals are mostly undisclosed, which suggests early-stage, team-plus-technology prices.

## What this means for a verifiable-reasoning company

- **The structured jurisprudence graph is an asset in its own right.** Buyers have paid most for structured, owned legal data. A graph of authorities and how they relate would fit the content-and-data pattern, even before the verifier is proven.
- **The verifier matches the newest buyer need.** Legora and Harvey are paying to make their agents trustworthy (Wexler, Guardrails AI). A layer that checks legal reasoning is the next step on from checking facts and agent behaviour.
- **Likely buyers:** [Legora](../data/companies/legora.yaml) and [Harvey](../data/companies/harvey.yaml), which buy layers; [Clio](../data/companies/clio.yaml), which buys content and new customers; and [Thomson Reuters](../data/companies/thomson-reuters.yaml) and RELX / [LexisNexis](../data/companies/lexisnexis.yaml), which buy AI on top of their content. The same companies are the natural partners.
- **Price precedents:** prices are disclosed only for content and product deals ($165M to about $1B). Small, early teams have sold at undisclosed prices.

## Not yet confirmed

**Reported by trackers only:**
- Harvey and Lume (February 2026)
- Thomson Reuters and Safe Sign or Materia

**Records:** Dioptra, Evisort, Parrot, Pincites, Compliance.ai, Rowan Patents, Avantia, Hexus and Guardrails AI have no record. For the first seven, the headquarters isn't sourced yet. Hexus and Guardrails AI aren't legal companies.
