# Profile-method comparison: shared-item answers vs evidence-coded profiles

**Status:** bounded feasibility pilot; not an approved production method  
**Date:** 2026-12-19  
**Scope:** 5 thinkers × 5 schools/traditions × 5 candidate constructs. No question bank, numeric profile vectors, matching formula, or application code is created here.

## 1. Decision question

Can the philosophy test safely use the 12 Axes pattern in which every thinker and school is reconstructed as answering the same item bank as the user?

This pilot compares that approach with a source-led profile method. It tests whether the positions needed for a profile can be supported by scholarship before any model is asked to answer in a historical figure's voice.

## 2. Reuse map

| Reference pattern / component | Decision | Reason |
|---|---|---|
| Independent dimensions; separate thinker and school catalogs | **Adopt** | Fits the product requirement and avoids collapsing distinct philosophical positions. |
| Same question bank for users and every profile | **Test / do not adopt as default yet** | Historical profiles often have no direct position on the exact wording; the sample below exposes the inference burden. |
| Per-profile audit trail and rationale | **Adapt** | Keep claim-level evidence, cited works, scope, confidence and reviewer notes; do not require simulated answers to every item. |
| Conditional follow-up questions | **Test when a specific construct needs them** | Useful for distinctions such as compatibilist vs libertarian vs free-will-sceptical positions, but not automatically needed for every axis. |
| Strict neutral-response caps | **Do not adopt** | “No evidence” is not a neutral philosophical position. A cap can reward speculative completion instead of honest missingness. |
| Profile similarity and complex matching | **Test later against a simple baseline** | This pilot does not contain validated numeric vectors or match-quality ground truth. |
| Structural checks, duplicate checks, anchor checks and audit history | **Adapt** | Useful quality-control ideas, but thresholds and implementation must be independently designed and tested. |

**Reference inspection:** 12 Axes' README and `profile-audit/README.md`, `NEW_PROFILE.md`, `validate.py`, `ScoringService.java`, and scoring/profile tests were inspected at repository commit `af729fdfe98815ce94c537f20ee965fcd7b6cf33`. Its profile process asks each profile to answer the full shared item set in character, records a brief per axis, preserves raw answers, and computes a vector from those answers. Its current profile validator requires all answers, blocks more than 30% neutral responses on an axis and more than 18% overall, and checks duplicate/anchor consistency. Those checks improve internal consistency; they do not establish that a historical reconstruction is true or that a questionnaire is a validated measure.

12 Axes is a **read-only research reference** for this project. Its licence is restrictive. No questions, wording, code, profile data, vectors, weights, thresholds, calibration, assets or API calls are copied or adapted.

## 3. Sample and construct selection

The sample is deliberately small and cross-tradition, not representative:

- **Thinkers:** Aristotle, David Hume, Confucius, Nāgārjuna, Ibn Sīnā (Avicenna).
- **Schools/traditions:** Stoicism, Mohism, Advaita Vedānta (Śaṅkara's classical formulation), Madhyamaka, classical Utilitarianism.
- **Constructs tested:** compatibilism/incompatibilism; permanent independent self; a priori/experience-dependent justification; consequences/duties; impartial/relationship-sensitive moral scope.

These five constructs were selected because the existing axis specification already treats them as candidate modules and they stress different failure modes: a well-documented debate, non-binary metaphysics of self, plural epistemic sources, virtue/care theories that may fall outside a binary, and contrasting approaches to moral scope.

## 4. Test-only item probes

These are **method probes only**, not approved quiz items and not a question-bank draft. Two differently keyed statements per construct are enough to expose whether the source material supports a response; they are not enough to estimate reliability.

### Agency — Compatibilism ↔ Incompatibilism
1. An action can be free and morally responsible even if it is caused by prior conditions.
2. If prior causes fully determine an action, it cannot be free in the sense required for moral responsibility.

### Self — Permanent independent self ↔ No permanent independent self
1. A person has an enduring self that exists independently of changing bodily and mental states.
2. The person does not contain a permanent, independent self; what we call a person depends on changing or relational factors.

### Epistemic justification — A priori ↔ Experience-dependent
1. Reason can justify at least some substantive claims without relying on sensory experience.
2. Claims about the world ultimately require experience rather than a priori reasoning for their justification.

### Ethical justification — Consequences ↔ Duties / constraints
1. A moral duty can constrain an action even when breaking it would produce a better overall outcome.
2. When duties and outcomes conflict, the better overall consequences should determine what is morally right.

### Moral scope — Impartial / universal ↔ Role- / relationship-sensitive
1. The same moral obligations should apply impartially regardless of the relationship between the people involved.
2. Relationships such as family or social role can create special obligations that impartial concern alone cannot replace.

## 5. Evidence-coded baseline

**Codes:**  
- **D — Direct:** selected specialist evidence explicitly supports a position on the construct.  
- **Q — Qualified:** relevant evidence exists, but the construct is mixed, contested, indirect, period-specific or does not map cleanly to the display line.  
- **— — Not scored:** the selected sources do not justify a defensible response, or the construct is not constitutive of that profile. This is not a neutral/middle position.

| Profile | Agency | Self | Epistemic justification | Ethical justification | Moral scope |
|---|---:|---:|---:|---:|---:|
| Aristotle | Q | Q | Q | — | Q |
| David Hume | D | D | Q | Q | Q |
| Confucius | — | — | Q | — | D |
| Nāgārjuna | — | Q | Q | — | Q |
| Ibn Sīnā | Q | D | Q | — | — |
| Stoicism | D | Q | Q | — | Q |
| Mohism | — | — | Q | D | Q |
| Advaita Vedānta | — | Q | Q | — | — |
| Madhyamaka | — | Q | Q | — | Q |
| Classical Utilitarianism | — | — | Q | D | D |
| **Total** | **2 D / 2 Q / 6 —** | **2 D / 5 Q / 3 —** | **0 D / 10 Q / 0 —** | **2 D / 1 Q / 7 —** | **2 D / 6 Q / 2 —** |

Across all 50 profile–construct cells: **8 direct, 24 qualified, 18 not scored**. These are qualitative evidence-coverage judgements from the sources listed below, not measured response rates or statistical estimates. A second specialist coder could change individual cells; the important signal is the repeated need for qualification and explicit missingness.

### Examples of why the qualifications matter

- **Aristotle / self:** Aristotle treats the soul as the form and actuality of a living body. That is not the same claim as an independently existing, unchanging personal self. A forced pole response would overstate the evidence.
- **Hume / self:** Hume's bundle account supports the no-substantial-self side, but the *Treatise* Appendix contains a famously difficult qualification. Record the caveat instead of treating the label as uncomplicated.
- **Nāgārjuna / self:** Madhyamaka rejects intrinsic nature; it does not simply claim that conventional persons do not exist. “No permanent independent self” needs a tradition-specific explanation.
- **Ibn Sīnā / agency:** specialist discussion suggests a compatibilist reading of his account of voluntary agency, but notes that he does not explicitly frame the modern compatibility question and that incompatibilist readings also exist. That is a qualified code, not a confident endpoint.
- **Advaita / self:** ātman is identified with Brahman. This is not equivalent to either a separate individual soul or a simple denial of self. A named non-dual state is more accurate than a midpoint.
- **Confucius / moral scope:** role-sensitive obligations are directly relevant, but this should not be interpreted as rejecting every universal moral concern.
- **Mohism / moral scope:** inclusive care is a central doctrine, but scholarship distinguishes equal concern as an attitude from the differentiated practice of benefiting people in different relationships. A single scalar answer hides that debate.
- **Virtue ethics and Utilitarianism:** Aristotle and Stoicism are not simply halfway between consequences and duties. Conversely, Utilitarianism is clearly consequentialist and impartial, while those commitments do not determine its view on free will or the metaphysics of self.

## 6. What the two methods show

### A. Shared-item profile responses (12 Axes pattern)

**Strengths**
- The user and profile are presented with the same item wording, which gives the scoring system a common surface.
- Raw item answers and per-axis rationale are auditable.
- Independent profile runs can expose inconsistent interpretations.

**Failure risk in this domain**
- A historical philosopher did not answer modern quiz statements. A model or researcher must reconstruct a counterfactual response from works, context and scholarly interpretation.
- In this sample, only 8 of 50 profile–construct cells were directly supported; 24 required qualification and 18 could not responsibly be scored from the selected evidence.
- A five-point “neutral” response cannot distinguish a genuinely middle position from “the sources do not establish this.” Requiring every item and limiting neutral answers creates pressure to infer positions that the evidence does not settle.
- A persona brief reduces drift but cannot turn missing historical evidence into direct evidence.

**Result:** do not use full shared-item simulation as the sole source of philosophical profile vectors. It may be trialled for a narrowly defined construct where direct evidence is strong, provided “unknown / not applicable / contested” are available outside the numerical score.

### B. Evidence-coded profiles

**Strengths**
- A position is entered only when a specific text, argument or specialist interpretation supports it.
- Unknown, mixed, non-linear, contested and not-applicable positions can remain explicit.
- The profile can state scope: thinker, work, period, school branch or later interpretation.
- It avoids inventing a complete modern questionnaire response on behalf of a historical figure.

**Costs and limits**
- Coding requires more specialist judgement and a transparent codebook.
- Different coders may interpret texts differently; independent coding and adjudication are needed.
- Direct comparability with users' item-derived scores is not automatic. Both sides must use the same construct definitions and a documented mapping rubric.
- This pilot does not test the accuracy of similarity rankings.

**Result:** evidence-coded profiles are the safer starting point for a historical philosophy catalog, but they need a shared coding rubric and reviewer checks.

## 7. Recommended hybrid

1. **Users:** answer an independently authored, shared question bank. Questions measure the project's approved constructs; they do not copy 12 Axes items.
2. **Profiles:** code the same constructs from primary texts and specialist scholarship, rather than simulating every profile's response to every user item.
3. **Common rubric:** define what counts as each pole, a mixed/non-linear state, a contested interpretation, unknown evidence and not-applicable. The user scoring and profile coding must map to the same construct meaning.
4. **Audit trail:** keep claim, source/work, period or tradition scope, evidence level, coder rationale, confidence, and any disagreement for each profile–axis entry.
5. **Missingness:** never convert unknown or not-applicable into 50/neutral. Keep these states separate. A later matcher must either omit unsupported dimensions from the distance calculation with a minimum-coverage rule or abstain from ranking a profile with insufficient evidence; this requires its own small test.
6. **Review:** obtain two independent codings for high-impact or contested profiles, then record adjudication. Do not create a numeric vector until the codebook and axis endpoints have been approved.

This keeps the useful part of the reference architecture—common constructs, independent profile audits, raw evidence trail, validation—without copying its in-character, full-bank response mechanism as an untested default.

## 8. Reuse / adapt / build decision

| Component | Decision now | Next check |
|---|---|---|
| Common issue constructs for users and profiles | **Adopt** | Verify each item measures only its assigned construct. |
| Shared user question bank | **Adopt in principle; not drafted here** | Cognitive interviews and bilingual review. |
| Same-item simulated responses for every historical profile | **Reject as default; limited test only** | Trial only on direct-evidence constructs and compare with independent evidence coding. |
| Evidence-coded profile record | **Adapt / specify next** | Draft a compact codebook and have two coders independently apply it to a few profiles. |
| Unknown / mixed / contested / non-linear states | **Build as explicit project data states** | Test display and matching treatment; never fold them into neutral. |
| Complex matching formula | **Defer** | First compare a transparent distance baseline against known, explainable anchor cases. |

## 9. Limits and stop point

- This is a small desk-based feasibility test, not specialist peer review, a psychometric study, inter-rater reliability analysis, or proof of matching accuracy.
- The 10-profile sample is purposive, not representative of global philosophy.
- The 10 test-only statements are not validated items and are not approved for the product.
- No 1–5 simulated answers, numeric profile vectors, match rankings or algorithm comparisons were generated; doing so before resolving evidence gaps would manufacture precision.
- The test does not approve or remove any axis and does not change `docs/decisions.md`.
- No full question bank, code, UI, deployment, stack or licence decision is included.

**Stop here:** the method decision is to prefer evidence-coded historical profiles, while keeping the shared questionnaire for user measurement. The coding rubric has since been drafted and pilot-tested in `PROFILE_CODING_RUBRIC.md`. The first exploratory catalog batch is recorded in `PROFILE_CATALOG_BATCH_01.md`. Specialist review is optional for the for-fun product; no numeric vectors or matching implementation are implied.

## 10. Sources inspected

Specialist reference sources used for this bounded sample:

- Aristotle, Stanford Encyclopedia of Philosophy: https://plato.stanford.edu/entries/aristotle/
- Hume, Stanford Encyclopedia of Philosophy: https://plato.stanford.edu/entries/hume/ and https://plato.stanford.edu/entries/hume-freewill/
- Confucius, Stanford Encyclopedia of Philosophy: https://plato.stanford.edu/entries/confucius/
- Nāgārjuna / Madhyamaka, Stanford Encyclopedia of Philosophy, “The Theory of Two Truths in India”: https://plato.stanford.edu/entries/twotruths-india/; Jan Westerhoff, *Nāgārjuna's Madhyamaka: A Philosophical Introduction*, Oxford University Press: https://academic.oup.com/book/9039
- Ibn Sīnā, Stanford Encyclopedia of Philosophy, “Ibn Sina's Metaphysics”: https://plato.stanford.edu/entries/ibn-sina-metaphysics/ and “Causation in Arabic and Islamic Thought”: https://plato.stanford.edu/entries/arabic-islamic-causation/; Peter Adamson, *Ibn Sīnā (Avicenna): A Very Short Introduction*, Oxford University Press (2023), chapter “The human person”: https://academic.oup.com/book/46717/chapter-abstract/411423194
- Stoicism, Stanford Encyclopedia of Philosophy: https://plato.stanford.edu/entries/stoicism/
- Mohism, Stanford Encyclopedia of Philosophy: https://plato.stanford.edu/entries/mohism/
- Śaṅkara / Advaita Vedānta, Stanford Encyclopedia of Philosophy: https://plato.stanford.edu/entries/shankara/
- Classical Utilitarianism, Stanford Encyclopedia of Philosophy: https://plato.stanford.edu/entries/utilitarianism-history/

The source list supports the sample's preliminary qualitative coding; it is not a complete bibliography for the eventual profile catalog.
