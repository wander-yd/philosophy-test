# Methodology review

Status: preliminary design review  
Date: 2026-12-19  
Scope: conceptual review of the proposed 12 axes, question-bank specification, scoring and matching design, profile calibration, and validation plan.

## Executive summary

The project has a workable *software shape*: answers are converted into a 12-dimensional score vector, then compared with independently authored profile vectors. That general architecture is straightforward to implement.

The main risk is not the code or the choice of distance formula. It is whether the 12 dimensions represent coherent, sufficiently distinct philosophical questions. Several proposed axes combine concepts that can coexist, are not direct opposites, or operate at different levels of analysis. If those constructs are unclear, a more sophisticated matching algorithm will only produce precise-looking rankings from ambiguous inputs.

**Recommendation:** keep the project as an exploratory, educational reflection tool for now. Do not describe it as a validated philosophical measure, a personality test, or a reliable classification of a person's philosophical identity. Resolve the construct definitions before writing the 96 statements or assigning profile vectors.

This is a desk review of the design documents, not an empirical validation study or a specialist peer review. The repository does not yet contain the 96 statements or profile vectors, so this review cannot assess individual item wording, actual vector assignments, or observed score behaviour.



**Proposed resolution:** see [DESIGN_REVISION.md](DESIGN_REVISION.md). It translates this diagnostic review into a research-backed design proposal, records the owner's confirmed product direction, and defines conditional global-profile inclusion, matching, uncertainty, and staged review requirements. It remains a proposal pending owner approval.

## 1. What is sound in the current direction

- Keeping the scoring engine separate from content and UI is a good low-maintenance architecture. It allows a later aesthetics quiz to reuse generic code without reusing philosophical assumptions.
- Keeping answers in the browser and putting only the 12 resulting scores in a share-link fragment is a clear privacy boundary, provided implementation and analytics preserve it.
- Treating profile vectors as project interpretations rather than scholarly facts is essential.
- Separating school matches from thinker matches avoids mixing unlike profile types in one ranking.
- Planning a pilot before tuning weights is better than treating initial weights as established facts.
- A five-point response scale is understandable to a general audience. It does not, by itself, make a set of statements a valid scale.

These are useful foundations. They do not resolve the construct-validity issues below.

## 2. Review of the 12 axes

A bipolar axis assumes that its poles describe opposite ends of one underlying dimension. That is stronger than saying the two ideas are related or often contrasted in introductory explanations. If a person can coherently endorse both poles, or reject both, a single line may misrepresent them.

| # | Current axis | Main issue | Recommendation |
|---|---|---|---|
| 1 | Materialism ↔ Idealism | These are broad metaphysical families, not exhaustive opposites. Dualism, neutral monism, and other positions do not sit neatly between them. “Idealism” also covers importantly different views. | **Narrow before writing items.** Define the exact question, such as whether reality is fundamentally mind-independent/physical or mind-dependent/mental. Decide how non-binary positions will be represented. |
| 2 | Determinism ↔ Free will | This frames free will as the opposite of determinism, but compatibilists explicitly hold that free will can coexist with determinism. Free will also has several competing definitions. | **Redesign.** Do not score this as one simple line. Consider separate questions about causal determinism and about the kind of agency or control required for free action. If retained as one axis, explicitly distinguish compatibilist positions. |
| 3 | Substantial self ↔ No-self / constructed self | “A substantial self,” “no-self,” and “a constructed self” are not one contrast. A constructed or socially shaped self need not imply that no self exists; a bundle or process account is not identical to every Buddhist account of no-self. | **Redesign.** Separate (a) whether there is a persisting underlying self and (b) how much the self is constituted by memory, relationships, language, or social processes. |
| 4 | Rationalism ↔ Empiricism | This is a historically important epistemological contrast, but most everyday reasoning uses both reason and experience. The axis can conflate the source of knowledge, justification, and preferred method. | **Narrow.** Ask which source is treated as more fundamental in a specified kind of knowledge. Avoid implying that a person must reject one source to value the other. |
| 5 | Realism ↔ Constructivism | Both labels have multiple domain-specific meanings. Constructivism about social categories or knowledge does not necessarily deny a mind-independent world. “Realism” can refer to different claims in metaphysics, science, ethics, and social ontology. | **Narrow substantially or split by domain.** Specify what is supposedly independent of human minds or practices. Do not treat constructivism as a general denial of reality. |
| 6 | Skepticism ↔ Conviction | Skepticism is a stance or method toward claims and evidence; conviction is a degree of confidence. A person can be methodologically skeptical and strongly convinced by good evidence. | **Split.** Measure willingness to withhold judgment separately from strength of confidence in a particular belief. The current poles are not opposites. |
| 7 | Consequences ↔ Duties and rules | This compares two families of normative ethical theory, but it leaves out virtue ethics, care ethics, pluralist theories, and mixed approaches. It may also confuse judging outcomes with caring about consequences. | **Retain only as a narrowly defined contrast.** Ask what primarily justifies an action when duties and outcomes conflict. Permit mixed or context-sensitive answers. |
| 8 | Universal morality ↔ Relative morality | “Universal” can mean that a norm applies to everyone; “objective” can mean that its truth does not depend on a person's or culture's attitudes. These are different claims. Relativism also has several forms. | **Redesign the labels and items.** Separate the scope of moral norms from the claim that moral truth is relative to a person or culture. Avoid equating universalism with moral objectivism. |
| 9 | Individual first ↔ Community first | This concerns whose interests or claims receive priority, not the same question as the justification or scope of moral rules. “Individual” and “community” are broad and can both matter to the same person. | **Potentially retain as a trade-off dimension.** Use concrete cases where individual rights and collective interests conflict. Do not infer a complete political ideology from this score. |
| 10 | Meaning found in the world ↔ Meaning created by us | Objective meaning, religiously grounded meaning, discovered purpose, personal meaning-making, and existentialist accounts are not one simple opposition. People can believe that some meaning is discovered and some is created. | **Split or narrow.** Separate belief in objective/purposeful meaning from the role of human agency in making meaning. Define whether the question is metaphysical, religious, or existential. |
| 11 | Optimism ↔ Pessimism | These are often expectations about future outcomes or evaluations of life, not necessarily philosophical positions about reality. A person can be optimistic about human action and pessimistic about current institutions. | **Move out of the core philosophy axes or define narrowly.** If retained, measure expectations about a specified subject and time horizon. Do not assume optimism and pessimism are exhaustive opposites. |
| 12 | Order and structure ↔ Flux and chaos | Order and change can coexist. “Chaos” has a technical meaning in some fields and a colloquial meaning of disorder; neither is simply the opposite of structure. | **Redesign the construct.** If the intended contrast is metaphysical, define stability/being versus process/becoming. Avoid using “chaos” as a synonym for change. |

### The ethics cluster: axes 7–9

These three axes can remain distinct if their questions are carefully separated:

- **Axis 7 — justification:** What makes an action right: its consequences, or duties and constraints?
- **Axis 8 — moral authority or scope:** Are moral claims valid independently of a particular culture or framework, or relative to such frameworks?
- **Axis 9 — priority in conflict:** When interests conflict, whose claims receive priority: individuals or communities?

This distinction is promising, but the current labels are too broad. A question about respecting individual rights may accidentally measure both axes 7 and 9; a question about cultural practices may accidentally measure both axes 8 and 9. Each statement should have one clearly defined primary construct.

### Overall axis recommendation

Do not force all 12 axes to remain bipolar merely to preserve the number 12. The number is a product-design choice, not evidence that the underlying philosophical space naturally has 12 independent dimensions.

For each proposed axis, write a short construct definition containing:
1. The exact question being measured.
2. What a high score and a low score mean.
3. What the axis does **not** measure.
4. Two or three coherent positions that should not be collapsed into either pole.
5. Whether the dimension is genuinely bipolar or should be split into two separate scales.

Only then decide whether to keep, rename, split, or remove an axis.

## 3. Question-bank design

### What can be reviewed now

The design proposes 96 statements, eight per axis, with four supporting each pole. The Quick, Standard, and Deep versions use 2, 4, and 8 items per axis respectively. Statements are intended to use everyday language, avoid philosopher names, and be written in English and Traditional Chinese.

These are reasonable drafting constraints, but the actual question bank is not in the repository yet. Therefore, **no item-level content review has been performed**.

### Risks to address before drafting

1. **Two items per axis is very thin coverage.** The 24-item Quick version gives only two observations for each dimension. Present it as a rough introduction, not a stable measurement. Avoid detailed claims based on small score differences.
2. **Reverse-keyed statements can introduce wording effects.** Supporting each pole equally helps counter simple agreement tendencies, but negatively phrased or confusing items can create errors of their own. Use clear, direct statements and test whether respondents understand them as intended.
3. **One statement should measure one claim.** Avoid double-barrelled items (two claims joined together), loaded wording, abstract terminology, and statements that require specialist knowledge.
4. **Do not add secondary axis weights casually.** The current JSON example has one axis and one weight per item, while the prose allows secondary weights. For the first version, use one primary axis per item. Revisit cross-loading only if there is a clear theoretical and empirical reason.
5. **Bilingual equivalence is not just translation.** English and Traditional Chinese items should preserve the same claim and difficulty. Have bilingual readers review meaning, not only grammar; then check whether speakers of each language interpret items similarly.
6. **Do not assume balanced keying guarantees balance.** It only helps under the intended scoring and equivalent item difficulty. The response pattern “agree to everything” should be tested, not treated as proof that acquiescence has been solved.

### Suggested item-review checklist

Before an item enters the bank, check:

- Is the construct and target of the statement explicit?
- Does it express one claim only?
- Can a non-specialist understand it without knowing the pole labels?
- Could a reasonable person agree with both poles, or neither, without contradiction?
- Does it accidentally measure another axis more strongly?
- Is the statement neutral rather than flattering, shaming, or socially desirable?
- Do the English and Traditional Chinese versions express the same claim?
- Can the answer options represent genuine uncertainty rather than forcing a side?

A short cognitive interview is useful here: ask a few people to explain what they thought each statement meant and how they chose an answer. This catches interpretation problems that a numerical pilot alone may miss.

## 4. Scoring and matching

### Axis score formula

The proposed formula is internally consistent with the stated coding:

- Answers are coded from -2 to +2.
- An item supporting Pole A keeps the answer sign; an item supporting Pole B reverses it.
- The weighted mean is normalized to -1 through +1, then mapped to 0–100.

The extreme and unsure-answer tests in the design are appropriate unit tests. Add tests for missing answers, uneven item weights, and every possible answer on a single item.

### Important scoring issues

**A. A score of 50 is not automatically neutrality.** It can result from genuine uncertainty, a balanced mixture of positions, or opposing answers to different statements. These patterns have different meanings. The result page should not interpret all of them as the same psychological state.

**B. The direction measure has an undefined edge case.** Cosine similarity of vectors centered at 50 is undefined if either vector is exactly at the center on all axes (a zero vector). The implementation needs an explicit rule for this case before the engine is built.

**C. Closeness and Outlier partly duplicate each other.** Closeness uses the average absolute gap (an L1 distance); Outlier uses the largest single-axis gap (an L-infinity distance). They capture different summaries, but both penalize large gaps. Giving each an equal 0.25 weight may count some distance information twice. Compare a simpler baseline before keeping both.

**D. Equal weights are a starting convention, not a validated choice.** The four weights should not be tuned until results “feel right.” That invites confirmation bias. Define what a good match means, create test cases in advance, and compare candidate scoring rules against those cases.

**E. “Self-match ranks first” is necessary but weak.** A profile compared with itself should rank first under most sensible distance functions. Passing this test does not show that the ranking is meaningful for real users or that two different profiles are distinguishable.

**F. A first-versus-second-place gap is not calibrated confidence.** It is only a ranking margin. Unless it is tested against external judgments or repeated measurements, label it as a “match gap” or “ranking separation,” not a probability or confidence level.

**G. Similarity percentages are not probabilities.** A score of 82% should not imply an 82% chance that a person belongs to a school. Explain that it is a relative similarity score produced by this project's chosen formula.

### Recommended first implementation baseline

Keep the engine simple and testable:

1. Calculate each axis score independently.
2. Compare the user's vector with each profile using a clearly defined baseline distance, such as mean absolute distance.
3. Add a second measure only if it captures a distinct, justified property and improves prewritten test cases.
4. Handle zero vectors, missing values, and ties explicitly.
5. Keep the formula and its limitations visible in the project documentation.

The four-measure blend can remain an experiment, not a fixed requirement. It should earn its complexity.

## 5. Profile vectors and calibration

The proposed approach—read each tradition's central claims, assign a 0–100 value on each axis, and have a second person independently rate the vectors—is a sensible start. It is not yet a calibration method.

### Main risks

- **False precision:** A value such as 73 may look measured even when it is an informed interpretation. Use coarse anchors or ranges during drafting, and store confidence or evidence notes internally.
- **Unclear neutral values:** A value of 50 could mean “the tradition genuinely balances both poles” or “we do not know.” These must not be treated as equivalent. Represent uncertainty separately from the substantive position.
- **Inconsistent profile levels:** A broad tradition, a specific school, and a historical thinker are not interchangeable units. Define what counts as a profile and keep comparisons at a consistent level.
- **Thinkers change over time:** A thinker's views can differ across works and periods. Define which works, period, or mature position the vector represents; otherwise the vector may flatten genuine development.
- **Rater disagreement:** Two people assigning vectors independently is useful only if disagreements are recorded and discussed systematically. Do not simply average incompatible interpretations.
- **Profile overlap:** Similar traditions may legitimately have similar vectors. The system should not manufacture artificial differences just to produce a more varied ranking.

### Recommended profile record

Before creating the final vectors, maintain an internal record for each profile with:

- The profile's scope and definition.
- The primary sources or reputable scholarship used.
- A short rationale for each non-neutral axis assignment.
- A separate confidence or evidence-strength field.
- The second rater's independent assessment and unresolved disagreements.

For thinkers, add the period or body of work being represented. For traditions, state which branch or interpretation is in scope.

Do not automatically encode “no clear position” as 50 and then treat it as a known midpoint. In a later version, the matcher may need to down-weight or omit axes with insufficient profile evidence.

## 6. Validation plan

The current plan proposes a pilot of 10–15 people and a correlation threshold of 0.7 for identifying axes that move together.

That is useful as an **early usability and comprehension pilot**, but it is not enough to establish that the test measures 12 distinct constructs. Correlations from such a small sample are highly unstable. A threshold alone cannot decide whether two dimensions should be merged: theory and item content must be considered too.

A useful staged plan is:

### Stage 1 — Concept review

- Define each construct before writing items.
- Ask at least one other person with relevant philosophy or measurement expertise to challenge the definitions.
- Check that poles are genuinely contrasting and that important alternatives are not being forced into the middle.

### Stage 2 — Cognitive interviews and language review

- Ask a small, varied group to explain what they think each item means.
- Identify ambiguous, double-barrelled, culturally loaded, or overly academic statements.
- Review English and Traditional Chinese meaning equivalence.

### Stage 3 — Usability pilot

- Use approximately 10–15 people to test completion time, skipped items, confusing wording, and whether result descriptions are understandable.
- Treat this as product and wording feedback, not psychometric validation.

### Stage 4 — Larger measurement study

Only after the constructs and items are stable, collect enough responses for the analyses actually planned. Evaluate, as appropriate:

- Item distributions and missing responses.
- Whether items intended for one axis behave as a coherent set.
- Whether the proposed dimensional structure is supported.
- Whether axes are empirically distinguishable.
- Test–retest stability if the project intends scores to be stable over time.
- Expected relationships with relevant external measures or independently coded philosophical positions.
- Differences in item interpretation and score behaviour across languages.

The required sample size depends on the design and analysis; do not pick a number simply because it sounds standard. A 10–15-person usability pilot should not be described as validation.

Measurement-development guidance commonly distinguishes content validity, internal structure, reliability, and cross-cultural validity. These are separate questions, not one general “pilot passed” result. The COSMIN framework is designed for health measurement instruments, so it is a useful methodological reference here, not a certification standard for this project.

## 7. Result interpretation and user-facing claims

The proposed wording—“which traditions your answers resemble,” not “what you are”—is the right direction. Keep that boundary throughout the interface.

Recommended safeguards:

- Call the outputs **similarity matches**, not diagnoses, identities, or definitive classifications.
- State that the profile vectors are editorial interpretations and that other scholars may place a tradition differently.
- Do not call the first/second ranking gap “confidence” unless it has been empirically calibrated.
- Do not imply that a 0–100 axis score is a percentage of belief or a probability.
- Explain that a middle score can reflect mixed views, uncertainty, or limitations in the items.
- Avoid claims such as “your two beliefs conflict” when two axes merely show an unusual combination. Describe the combination first; only call it a tension if the relationship is theoretically justified.
- Keep the Quick version explicitly exploratory.

## 8. Prioritized decisions before content writing

| Priority | Decision | Recommendation |
|---|---|---|
| P0 | What kind of product is this? | Position it as an exploratory educational reflection quiz, not a validated psychometric instrument. |
| P0 | Which axes are genuinely bipolar? | Rework axes 2, 3, 6, 8, 10, and 11 before drafting; narrow 1, 4, 5, 7, 9, and 12. |
| P0 | Are there exactly 12 axes? | Treat 12 as provisional. Do not preserve an axis count at the expense of conceptual clarity. |
| P1 | How should uncertain or missing profile positions work? | Separate unknown evidence from a genuine midpoint. |
| P1 | What is the first matching baseline? | Start with one transparent distance measure; compare added measures against predefined cases. |
| P1 | What does the pilot establish? | Separate usability feedback from evidence about measurement quality. |
| P1 | How will bilingual equivalence be checked? | Use bilingual cognitive review before interpreting language-group score differences. |

## 9. Suggested next sequence

1. Agree on the product claim and intended audience.
2. Rewrite the 12 construct definitions and decide which axes to split, narrow, or remove.
3. Have the revised construct map reviewed before writing questions.
4. Draft a small set of candidate statements per construct and run cognitive interviews.
5. Finalize the bank only after the wording and construct boundaries are defensible.
6. Define profile scope and evidence records before assigning vectors.
7. Implement the simplest scoring baseline, then test whether extra matching measures add value.

Do not begin by tuning the four similarity weights. The construct map is the upstream dependency.

## References and methodological starting points

These sources support the measurement-development principles used in this review. They are not sources for copying content or profile values.

- American Educational Research Association, American Psychological Association, & National Council on Measurement in Education. *Standards for Educational and Psychological Testing* (2014). Overview of validity evidence and score interpretation: https://www.testingstandards.net/
- Mokkink et al. (2010). “The COSMIN checklist for assessing the methodological quality of studies on measurement properties of health status measurement instruments.” *Quality of Life Research*. https://doi.org/10.1007/s11136-010-9606-8
- COSMIN. *Guideline for selecting outcome measurement instruments*. Useful for distinguishing content validity, internal structure, reliability, and cross-cultural validity: https://cosmin.nl/
- Stanford Encyclopedia of Philosophy. “Free Will” and “Compatibilism.” Useful background for why determinism and free will are not simple opposites: https://plato.stanford.edu/entries/freewill/ and https://plato.stanford.edu/entries/compatibilism/
- Stanford Encyclopedia of Philosophy. “Moral Relativism.” Useful background for distinguishing forms of moral relativism: https://plato.stanford.edu/entries/moral-relativism/

---

**Review boundary:** This document evaluates the design as it exists on 2026-12-19. It does not approve changes to the axes, question bank, profile set, or implementation. Those remain owner decisions.
