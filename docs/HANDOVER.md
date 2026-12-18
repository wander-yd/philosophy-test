# Handover for the next assistant

Status date: 2026-12-19. The repository copy is the source of truth.

## In one paragraph

The philosophy test is in the design phase. There is no application code, dependency file, or deployment. PR #1 (agent handover) is merged. Draft PR #2 contains the diagnostic methodology review, a research-backed design proposal, the Consensus reports and a separate source-quality/construct-map audit. The owner has now confirmed a compact-design principle: aim for roughly 10–12 broad, meaningful dimensions; represent philosophical nuance mainly through profile labels, explanations and evidence notes; split dimensions only when independent scores materially improve useful matching. The next task is to reassess prior proposed splits under this principle, not to continue adding axes automatically.

## What exists

| File | What it is |
|---|---|
| README.md | Project summary and links |
| docs/DESIGN.md | Original English design draft |
| docs/DESIGN.zh-TW.md | Original Traditional Chinese design draft |
| docs/METHODOLOGY_REVIEW.md | Diagnostic desk review of the original design |
| docs/DESIGN_REVISION.md | Research-backed proposal, including the compact-dimension principle and second evidence-quality / issue-map pass; not yet consolidated into the original design |
| docs/CONSENSUS_EVIDENCE_AUDIT.md | Verbatim full Consensus follow-up report, including citation markers and its source-quality assessment |
| docs/RESEARCH_SOURCE_AUDIT.md | Critical source-by-source audit, stronger reference base, missing-topic analysis and provisional 11-module hybrid map |\n| docs/MODULE_REVIEW_01_REALITY.md | Owner-review brief for Module 1: fundamental nature of reality, representation options and recommendation |
| AGENTS.md | Project-specific rules and code map |
| docs/decisions.md | Settled product and construct-design decisions |
| docs/progress.md | Current open work |

## Owner-confirmed product direction

- Core purpose: match users to philosophical schools and thinkers; self-exploration is a supporting purpose.
- Primary subject: philosophical positions. Thinking approach is secondary and must not distort the main matches.
- Results: independent school and thinker matches plus a multidimensional philosophical profile.
- Scope: global philosophical traditions where reliable scholarship and qualified review are available; Western-first is the fallback, not forced global representation.
- Initial library: aim for 20–30 school/tradition profiles without a quota.
- Religious philosophy is included through philosophical arguments and systems, not user religious identity.
- The quiz should aim for roughly 10–12 broad, meaningful core dimensions, not a fixed quota. Prefer profile-level explanation and labels for nuance. Add scores only when they independently improve useful matching.

## Confirmed narrower construct decisions

These are decisions about conceptual scope, not final wording or item approval:

- **Self:** retain the question of whether a permanent, independent self exists. Do not combine it with personal persistence over time or social/psychological construction.
- **Consequences versus duties:** retain only as a narrow conflict-priority issue, not a complete map of normative ethics. Represent virtue ethics, care ethics and contractualism in profile descriptions/evidence.
- **Moral universality:** retain universality/scope for V1; defer the separate metaethical question of moral objectivity/framework-relativity unless later shown to materially distinguish selected profiles.
- **Individual Autonomy ↔ Common Good:** measure priority between autonomy/rights and common-good claims in genuine collective-decision conflicts.
- **Philosophical optimism/pessimism:** retain as a philosophical position about the overall value/condition of the world and human existence, not mood, temperament or future expectations.
- **Substance ↔ Process:** replace Order/Structure ↔ Flux/Chaos; measure which is ontologically more fundamental, not preference for social order.

## Reopened for simplification review

The owner initially approved the following splits, then confirmed the compact-dimension principle. The earlier approvals are therefore provisional pending review; do not treat the splits as automatic:

- **Determinism ↔ Free Will:** first test whether one broad agency construct plus profile labels for compatibilist, libertarian and hard-determinist positions is enough. Keep separate determinism and agency scores only if they independently improve useful matching.
- **Meaning Found ↔ Meaning Created:** first test whether one broad meaning construct plus subjectivist, objectivist and hybrid profile labels is enough. Keep objective-value and subjective-engagement scores only if they independently improve useful matching.
- **Materialism ↔ Idealism:** approved as one broad “Physical Fundamentality ↔ Mental Fundamentality” dimension, not two scores. Use profile metadata for dualism, neutral monism, panpsychism and forms of idealism; do not force both/neither views into the midpoint.
- **Rationalism ↔ Empiricism:** retain provisionally as one narrowed knowledge-source dimension: whether substantive knowledge can be justified independently of sensory experience, not a general preference for reason versus observation.
- **Realism ↔ Constructivism:** remove provisionally as a generic score; preserve domain-specific views in profiles (scientific, moral, social, etc.) because realism and constructivism vary by subject matter and overlap with the reality dimension.
- **Skepticism ↔ Conviction:** remove provisionally as a generic bipolar score; general comfort with uncertainty belongs, if needed, in the secondary thinking-approach layer. Specific skeptical schools remain profile metadata.

## Second evidence-quality and issue-map pass

Completed a second Consensus search and independent source check. Read [RESEARCH_SOURCE_AUDIT.md](RESEARCH_SOURCE_AUDIT.md) before continuing. Key conclusions:

- The first Consensus report exposed 18 citations although metadata said 20 papers were included; two records were not individually available for audit.
- Several initial supporting records were repository preprints, theses, or non-specialist/low-visibility publications. Do not treat all cited sources as equal.
- Stronger foundations include specialist Oxford/Cambridge academic volumes, the peer-reviewed *Inquiry* ethics paper, the peer-reviewed *Religious Studies* article, specialist comparative chapters, and carefully scoped SEP entries.
- The revised proposal is an 11-module hybrid map, not 11 forced bipolar scores: reality, ontology, causation/agency, self/personhood, epistemic sources, ethical justification, moral truth/status, moral scope, justice/social order, ultimate reality/religious philosophy, and human flourishing/meaning/suffering.
- The proposal reopens the placement of optimism/pessimism and broadens the autonomy/common-good topic into a larger justice/social-order module. These remain proposals; no owner-approved decisions have been silently changed.
- Global coverage is not yet demonstrated. Chinese, Indian, Buddhist and some Islamic sources are better represented than African, Indigenous and oral traditions; qualified specialists and primary texts are still required.

## Still provisional

- Final construct count and exact definitions for every axis/module. The current research proposal is 11 hybrid issue modules, not a final score-axis list.
- Which of the proposed 11 modules should be scored, categorical, branched or profile-only; especially epistemic sources, metaethics, justice/social ontology and religious philosophy.
- Whether the optimism/pessimism topic remains core or moves to optional profile metadata.
- How to keep moral scope separate from moral truth-status and justice separate from social ontology.
- Final list and granularity of school/tradition and thinker profiles.
- Matching formula and treatment of uncertain or missing profile evidence.
- Question bank, response scale, item selection and bilingual review protocol.
- Launch language, site name, code licence and technical stack.

See docs/DESIGN_REVISION.md for current research and recommendations. Do not turn proposals into settled choices without owner review.

## Next actions

1. Owner review of the provisional 11-module hybrid map in [RESEARCH_SOURCE_AUDIT.md](RESEARCH_SOURCE_AUDIT.md); identify which modules should be scored, categorical, branched or profile-only.
2. Resolve the reopened optimism/pessimism placement and the broader justice/social-order treatment without overriding earlier decisions silently.
3. After the map is accepted, prepare a source-backed school/tradition and thinker shortlist with profile scope, primary sources and confidence notes.
4. Obtain specialist review for under-covered traditions before claiming global coverage.
5. Draft candidate questions and conduct cognitive/bilingual review only after the constructs and profile scope are stable.
6. Plan application setup separately; no current approval authorizes code or deployment.

## Boundaries and risks

- The current documents are desk research and design synthesis, not specialist peer review or empirical validation.
- No actual question bank or profile vectors have been written or validated.
- Do not copy or adapt protected material from RomanCypherpunk/12axes. Only the general idea of multidimensional scoring and profile matching may be independently implemented.
- Do not describe similarity scores as probabilities or philosophical identities.
- Do not treat unknown profile evidence as a neutral midpoint.
- Do not create generic "Eastern", "African" or "Indigenous" profiles as substitutes for tradition-specific research and qualified interpretation.
- Do not begin application implementation until the design has been reviewed and separately authorized.

## Resume checklist

1. Read AGENTS.md, this file, docs/decisions.md, docs/progress.md and docs/DESIGN_REVISION.md.
2. Check the live PR and branch before making changes.
3. Present the next bounded plan and wait for "go" before work outside the currently approved design-review scope.
4. Do not ask the owner to choose established methods or reversible implementation details. Research and recommend them.
5. Ask only about genuine product-direction decisions or user-experience changes.
6. Never claim specialist review, empirical validation, implementation or deployment without evidence.
