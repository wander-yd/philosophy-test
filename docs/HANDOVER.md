# Handover for the next assistant

Status date: 2026-12-19. The latest axis refinement is in the current branch; use the GitHub branch copy as the source of truth. The repository copy is the source of truth.

## In one paragraph

The philosophy test remains in the design phase. A small test-only categorical matcher now exists under `prototype/` with Node built-in tests; there is now a local browser answer-flow prototype, but no production app, dependency file or deployment. PR #1 (agent handover) is merged. Draft PR #2 contains the diagnostic methodology review, research-backed design proposals, source-quality audits and a new 12 Axes-to-philosophy design mapping. The owner has confirmed a compact target of roughly 10–12 broad issue modules and, importantly, that every retained core module must have one primary display axis so all axes fit together on one shareable poster. The measurement layer may use richer items and conditional follow-ups; the poster remains compact. The exact module endpoints are still provisional.

## What exists

| File | What it is |
|---|---|
| README.md | Project summary and links |
| prototype/matcher.mjs | Test-only categorical baseline using the existing 10 profiles × 5 constructs |
| prototype/matcher.test.mjs | Node built-in tests for the baseline |
| docs/MATCHING_PROTOTYPE_01.md | Reuse map, baseline rules, virtual-user smoke tests and limitations |
| `prototype/answer-flow.html` | Local bilingual browser interaction prototype; not production UI |
| `prototype/answer-flow.mjs` | Five bilingual construct prompts and answer normalization |
| `prototype/answer-flow.test.mjs` | Node built-in tests for answer-flow data and validation |
| `docs/ANSWER_FLOW_PROTOTYPE_01.md` | Scope, reuse map, run instructions, verification and limitations |
| docs/DESIGN.md | Original English design draft |
| docs/DESIGN.zh-TW.md | Original Traditional Chinese design draft |
| docs/METHODOLOGY_REVIEW.md | Diagnostic desk review of the original design |
| docs/DESIGN_REVISION.md | Research-backed proposal, including the compact-dimension principle and second evidence-quality / issue-map pass; not yet consolidated into the original design |
| docs/CONSENSUS_EVIDENCE_AUDIT.md | Verbatim full Consensus follow-up report, including citation markers and its source-quality assessment |
| docs/RESEARCH_SOURCE_AUDIT.md | Critical source-by-source audit, stronger scholarly reference base, missing-topic analysis and provisional 11-module hybrid map |
| docs/12AXES_TO_PHILOSOPHY_MAPPING.md | Mapping of reusable 12 Axes design patterns, source-level audit and profile-method pilot decision |
| docs/PROFILE_METHOD_COMPARISON.md | Bounded comparison of shared-item profile responses vs evidence-coded historical profiles (5 thinkers × 5 schools × 5 constructs) |
| docs/AXIS_SPECIFICATION.md | Refined owner-review specification for 11 candidate display axes, with post-matrix dispositions, tighter construct boundaries and an explicit overlap check |
| docs/PROFILE_COVERAGE_MATRIX.md | Qualitative stress test of 20 profiles against all 11 candidate axes; corrected proxy-coded cells, clarified evidence gaps and recorded updated axis recommendations |
| docs/MODULE_REVIEW_01_REALITY.md | Owner-review brief for Module 1: fundamental nature of reality, representation options and recommendation |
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
- Aim for roughly 10–12 broad, meaningful core modules, not a fixed quota.
- **Poster requirement:** each retained core module has one primary display axis, and all primary axes must fit together on one compact, shareable poster. Detailed measurement may be richer than the display.
- Use the 12 Axes product pattern as a design blueprint, not as content to copy. Independently author all constructs, questions, profile data and calibration.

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
- **Materialism ↔ Idealism:** approved as one broad “Physical Fundamentality ↔ Mental Fundamentality” dimension, not two scores. Use profile metadata and conditional distinctions for dualism, neutral monism, panpsychism and forms of idealism; do not force both/neither views into a misleading midpoint.
- **Rationalism ↔ Empiricism:** retain provisionally as one narrowed knowledge-source dimension: whether substantive knowledge can be justified independently of sensory experience, not a general preference for reason versus observation.
- **Realism ↔ Constructivism:** remove provisionally as a generic score; preserve domain-specific views in profiles (scientific, moral, social, etc.) because realism and constructivism vary by subject matter and overlap with the reality dimension.
- **Skepticism ↔ Conviction:** remove the generic bipolar score provisionally; general comfort with uncertainty belongs, if needed, in the secondary thinking-approach layer. Specific skeptical schools remain profile metadata.

## Second evidence-quality and issue-map pass

Completed a second Consensus search and independent source check. Read [RESEARCH_SOURCE_AUDIT.md](RESEARCH_SOURCE_AUDIT.md) before continuing. Key conclusions:

- The first Consensus report exposed 18 citations although metadata said 20 papers were included; two records were not individually available for audit.
- Several initial supporting records were repository preprints, theses, or non-specialist/low-visibility publications. Do not treat all cited sources as equal.
- Stronger foundations include specialist Oxford/Cambridge academic volumes, the peer-reviewed *Inquiry* ethics paper, the peer-reviewed *Religious Studies* article, specialist comparative chapters, and carefully scoped SEP entries.
- The revised proposal is an 11-module hybrid map, not 11 forced bipolar scores: reality, ontology, causation/agency, self/personhood, epistemic sources, ethical justification, moral truth/status, moral scope, justice/social order, ultimate reality/religious philosophy, and human flourishing/meaning/suffering.
- The proposal reopens the placement of optimism/pessimism and broadens the autonomy/common-good topic into a larger justice/social-order module. These remain proposals; no owner-approved decisions have been silently changed.
- Global coverage is not yet demonstrated. Chinese, Indian, Buddhist and some Islamic sources are better represented than African, Indigenous and oral traditions; qualified specialists and primary texts are still required.

## 12 Axes mapping

Read [12AXES_TO_PHILOSOPHY_MAPPING.md](12AXES_TO_PHILOSOPHY_MAPPING.md). It maps independent axes, multi-item banks, Likert responses, short/long quiz versions, conditional question trees, archetype-style patterning, profile-vector matching, axis tension, separate school/thinker matching and share cards.

Important adaptation rule: one primary display axis per retained module; richer measurement and conditional tags may support it. Do not copy 12 Axes questions, political content, archetypes, profile vectors, weights, thresholds, images, code or API calls. Modules 10 and 11 do not yet have approved endpoints; do not invent final wording.

## Profile catalog — batch 01

Created `docs/PROFILE_CATALOG_BATCH_01.md` with five thinkers and five schools/traditions coded against five constructs. It records D/Q/U evidence status separately from position form, includes concise rationales and starting scholarly sources, and preserves unknowns rather than inventing neutral scores. This is an entertainment-oriented exploratory catalog, not psychometric validation or historical consensus. Specialist review is optional and not a release blocker. A source-focused review corrected four overconfident cells, narrowed the Advaita epistemology claim, and added more construct-specific bibliography links; see the catalog's source and construct audit section. Remaining labels are provisional and are not passage-level audited across all 50 cells. The next step is to inspect the record format and explanations, then decide whether a second small batch is worthwhile.

## Profile coverage matrix

Created `docs/PROFILE_COVERAGE_MATRIX.md` with a first-pass set of 20 profiles across ancient Mediterranean, modern Western, Chinese, South Asian and Arabic-Islamic traditions. It uses qualitative evidence markers rather than scores. Key findings: Axis 1 needs non-linear states; Axes 3, 7, 9, 10 and 11 are not yet demonstrated as useful school-level matching axes; Axes 5 and 6 require strict scope and profile tags; African/Africana, Latin American and Indigenous traditions remain uncovered in this sample. This is desk research only, not specialist review. No changes were made to `decisions.md`, no questions or scoring code were created, and PR #2 remains draft/unmerged.

## Axis review and refinement

Reviewed and refined the matrix and specification. Current recommendation: retain Axis 1 with named non-linear states; provisionally retain Axes 2, 3 and 10 pending stronger profile evidence; retain Axes 4, 5, 6, 8, 9 and 11 under narrowed definitions; defer Axis 7 from scored results unless matching value is demonstrated. No merges are currently justified. Generic social-order language is not evidence for Axis 9, and flourishing/liberation is not evidence for Axis 10. Axis 11 remains in the candidate core under the owner's earlier decision; the current sample lacks targeted thinker coverage.

This is a proposal refinement, not a change to `decisions.md`. No questions, numeric vectors or application code were created.

## Axis specification review

Read [AXIS_SPECIFICATION.md](AXIS_SPECIFICATION.md) as the current detailed candidate specification. It retains 11 candidate axes, including the previously owner-approved philosophical optimism/pessimism construct. The separate ultimate-reality/religious-philosophy module is proposed as a cross-cutting profile domain rather than a standalone generic axis; religious philosophical positions remain included in the profile library. Axis 7 (moral truth/status) is conditional because the owner previously deferred it unless it materially improves matching. None of these proposals has been added to `decisions.md` as a new owner decision.

The specification reuses the 12 Axes product pattern and established construct/content review, cognitive interviewing, pilot item analysis and matching audits. It does not authorize question-bank production or implementation.

## Targeted thinker coverage audit

Completed a bounded thinker-level audit for Axes 2, 3, 5, 8, 9, 10 and 11; findings and specialist starting sources are recorded in `docs/PROFILE_COVERAGE_MATRIX.md` §9 and reflected in `docs/AXIS_SPECIFICATION.md`. Key outcomes: Axis 3 has clear thinker-level contrast and is useful for thinker matching; Axis 2 has clear Aristotle/Whitehead anchors but cross-tradition analogies remain unproven; Axis 5 is a narrow mixed-source summary whose profile tags may be more useful than its score; Axis 8 has a real Mohist/Confucian contrast but needs three-part coding; Axis 9's “common good” endpoint is too broad and needs owner review; Axis 10 should distinguish objectivist, subjectivist and hybrid accounts; Axis 11 has direct specialist historical coverage but needs a third-position tag for contested thinkers.

No new owner decisions are recorded. No question bank, numeric vectors or code were created.


## Mandatory reuse-first workflow

The repo-level workflow in [AGENTS.md](../AGENTS.md) is mandatory for all substantial design and implementation work. Before proposing a new mechanism, inspect our current repository and decisions, find mature precedents, inspect actual source/tests/licences, map Reuse / Adapt / Test / Build, and run a small comparison against a baseline. Do not make the owner repeat this instruction.

For the 12 Axes source-level findings and the verified reuse map, see [12AXES_TO_PHILOSOPHY_MAPPING.md §10](12AXES_TO_PHILOSOPHY_MAPPING.md). Current status: high-level multi-axis, independent profile review, conditional-branch and validation patterns are useful; the same-item profile questionnaire and complex matcher remain unproven for philosophy and must be tested before adoption. No code or question-bank work is authorised by that audit.



## Profile matching method pilot

Completed a bounded feasibility comparison in [PROFILE_METHOD_COMPARISON.md](PROFILE_METHOD_COMPARISON.md): five thinkers and five school/tradition profiles across five constructs. The 50 profile–construct cells were provisionally coded as 8 direct, 24 qualified and 18 not scoreable from the selected sources. This is not psychometric validation or evidence of ranking accuracy.

**Current method recommendation:** users may answer a common question bank, but historical thinker/school profiles should start as evidence-coded positions on the same construct definitions—not simulated responses to every user item. Keep direct, qualified, mixed, contested, unknown and not-applicable states explicit. Do not treat unknown as neutral. A limited same-item profile pilot is only justified where a construct is directly evidenced.

No axis decision changed. No final question items, numeric profile vectors, match rankings, scoring implementation or application code were created. Once axes are reviewed, the next method task is a small two-coder profile-rubric test.

## Profile coding rubric pilot

Completed [PROFILE_CODING_RUBRIC.md](PROFILE_CODING_RUBRIC.md): evidence-status definitions (D/Q/U/N/A), separate position-form and confidence fields, evidence hierarchy, five construct-specific guardrails, and an independent two-pass pilot on Aristotle, Hume and Nāgārjuna across five constructs. Initial status agreement was 10/15; disagreements exposed source-packet coverage gaps and construct drift. The second pass was AI-assisted via Consensus, not a human specialist review; no reliability or validity claim is made. U means “not established by the sources reviewed,” not that the thinker had no view. No axis decision changed and no numeric vectors were created.

## Still provisional

- Final construct count and owner approval of the revised axis dispositions.
- Owner review of the proposed Axis 9 and Axis 10 wording, plus the provisional status of Axes 2, 3 and 5.
- How each non-linear position is presented in its one poster row without distortion.
- How to preserve non-linear positions through conditional questions and tags while producing one honest display position.
- Whether optimism/pessimism remains core or moves to optional profile metadata.
- How to keep moral scope separate from moral truth-status and justice separate from social ontology.
- Final list and granularity of school/tradition and thinker profiles.
- Production matching formula and treatment of uncertain or missing profile evidence. The prototype is only a categorical baseline; its two-cell minimum is temporary and unvalidated.
- Question bank, response scale, item selection and bilingual review protocol.
- Launch language, site name, code licence and technical stack.

See [DESIGN_REVISION.md](DESIGN_REVISION.md), [RESEARCH_SOURCE_AUDIT.md](RESEARCH_SOURCE_AUDIT.md) and [12AXES_TO_PHILOSOPHY_MAPPING.md](12AXES_TO_PHILOSOPHY_MAPPING.md). Do not turn proposals into settled choices without owner review.

## Next actions

1. Owner review [AXIS_SPECIFICATION.md](AXIS_SPECIFICATION.md), especially the candidate endpoints, Axis 1's non-linear display treatment and the conditional status of Axis 7.
2. Review the candidate axis set and method findings in `docs/PROFILE_METHOD_COMPARISON.md`; then revise or approve the axes. Do not silently change prior owner decisions.
3. Review the refined dispositions in `docs/AXIS_SPECIFICATION.md` alongside the corrected qualitative matrix in `docs/PROFILE_COVERAGE_MATRIX.md`.
4. Review the thinker-level audit in `docs/PROFILE_COVERAGE_MATRIX.md` §9 and the proposed Axis 9/10 wording in `docs/AXIS_SPECIFICATION.md`.
5. After construct approval, obtain specialist review for under-covered traditions before claiming global coverage.
6. Draft candidate questions and conduct cognitive/bilingual review only after constructs and profile scope are stable.
7. Review `docs/MATCHING_PROTOTYPE_01.md`. The owner authorized this test-only prototype; that approval does not authorize app setup, UI, deployment or production scoring.

## Boundaries and risks

- The current documents are desk research and design synthesis, not specialist peer review or empirical validation.
- No actual question bank or profile vectors have been written or validated.
- Do not copy or adapt protected material from RomanCypherpunk/12axes. Only the general design patterns (multi-axis results, item banks, conditional questions, profile matching and share-card presentation) may be independently implemented.
- Do not describe similarity scores as probabilities or philosophical identities.
- Do not treat unknown profile evidence as a neutral midpoint.
- Do not create generic "Eastern", "African" or "Indigenous" profiles as substitutes for tradition-specific research and qualified interpretation.
- Do not treat `prototype/` as production code. Do not begin application implementation, UI or deployment without separate authorization.

## Resume checklist

1. Read AGENTS.md, this file, docs/decisions.md, docs/progress.md and docs/DESIGN_REVISION.md.
2. Check the live PR and branch before making changes.
3. Present the next bounded plan and wait for "go" before work outside the currently approved design-review scope.
4. Do not ask the owner to choose established methods or reversible implementation details. Research and recommend them.
5. Ask only about genuine product-direction decisions or user-experience changes.
6. Never claim specialist review, empirical validation, implementation or deployment without evidence.


## Matching answer-flow prototype 01

Owner approved a bounded follow-up to the categorical matcher. Added a dependency-free local browser flow on branch `prototype/answer-flow-01`, based on `prototype/matching-baseline` (PR #3). See [ANSWER_FLOW_PROTOTYPE_01.md](ANSWER_FLOW_PROTOTYPE_01.md).

- `prototype/answer-flow.html`: one-question-at-a-time local interface, English / Traditional Chinese toggle, progress, back/next, results and restart.
- `prototype/answer-flow.mjs`: five original bilingual prompts, endpoint explanations and categorical-answer normalization.
- `prototype/answer-flow.test.mjs`: Node built-in tests for coverage, bilingual fields, normalization and local-page constraints.
- Reuses `prototype/matcher.mjs` and the same ten profiles. No profile positions, evidence states, minimum-coverage rule or matching formula changed.
- Answers remain in page memory; no storage, analytics, remote requests, framework, dependency or deployment was added.
- Question text is prototype wording, not cognitive-interviewed or independently bilingual-reviewed. Software tests do not establish comprehension, matching accuracy or validity.
- To run from the repository root: `python -m http.server 8000`, then open `http://localhost:8000/prototype/answer-flow.html`.
- Tests: 14/15 committed Node tests passed against exact branch module/test files; the excluded test reads the HTML file and its underlying checks were separately run against the exact branch HTML. Eight mock-DOM event-flow checks passed. This is not real browser/phone verification. See the Verification section in `docs/ANSWER_FLOW_PROTOTYPE_01.md`.

**Current stop point:** local answer flow implemented and exact-source logic checks completed. The only remaining validation in this bounded scope is a real browser / phone-sized usability check. Do not merge or expand into a production question bank, profile catalog or scoring method until that interaction check is complete and separately scoped.
