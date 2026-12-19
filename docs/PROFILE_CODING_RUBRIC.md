# Profile Coding Rubric — Philosophy Test

**Status:** exploratory coding rubric; suitable for a for-fun profile catalog, not a validated measurement standard  
**Date:** 2026-12-19

This rubric implements the method decision in [PROFILE_METHOD_COMPARISON.md](PROFILE_METHOD_COMPARISON.md): users may answer a common question bank, while historical profiles are coded from texts and specialist scholarship rather than being required to simulate answers to every item.

## 1. Unit of coding

The unit is **one profile × one construct × one declared scope**. A profile is not automatically the whole philosopher for all time. Record the thinker/school, period, work, school branch or interpretive lineage, and whether the claim is the thinker's own, a later commentator's, or a modern scholarly reconstruction.

If a thinker changes position or a tradition contains significant internal branches, create separately scoped records rather than averaging them into one score.

## 2. Evidence status

| Code | Meaning | When to use |
|---|---|---|
| **D — Direct** | Clear, relevant support | A primary text or strong specialist interpretation explicitly addresses the defined construct and supports a reasonably clear position. |
| **Q — Qualified** | Relevant but qualified | Evidence is mixed, indirect, disputed, scope-sensitive, non-linear, or does not map cleanly to the display endpoints. |
| **U — Unknown** | Insufficient evidence reviewed | The current source set does not justify a position. This says nothing about whether the philosopher had a view. |
| **N/A — Not applicable** | Construct does not meaningfully apply | The construct is genuinely not a useful distinguishing claim for this profile/scope. Use rarely and explain why. |

**Critical distinction:** D/Q/U/N/A describes evidence quality and applicability, not location on the axis. Never convert U to a midpoint, and never use Q as a vague “somewhere in the middle” score.

### Record position separately

For every D or Q record, use a separate **position_form** field:
- **endpoint_A**
- **endpoint_B**
- **mixed_or_hybrid**
- **third_position_or_non_linear**
- **contested_readings**
- **not_determined**

A direct source can support a non-linear position. Evidence status must not be mistaken for philosophical stance.

## 3. Evidence hierarchy

Prefer evidence in this order:

1. **Primary text in context**, using a reliable critical edition or scholarly translation. Record book/chapter/section/verse or Bekker/Stephanus-style locator where available.
2. **Peer-reviewed specialist scholarship** that directly interprets the relevant primary text or construct.
3. **Scholarly monographs and academic reference works** from credible specialist publishers.
4. **Specialist encyclopedias** (e.g. Stanford Encyclopedia of Philosophy) for orientation and synthesis; follow their cited scholarship for contested claims.
5. **General academic overviews or anthologies** for context, not as the sole basis for a disputed endpoint.
6. **Popular summaries, unsourced websites or model-generated descriptions** are discovery aids only, not coding evidence.

A citation is not enough by itself. State what claim the source supports and how it maps to the construct. A source discussing a neighbouring topic is not direct evidence.

### Evidence record required

Every D or Q entry must include:
- exact philosophical claim being coded;
- source title, author, year and stable URL/DOI;
- primary-text locator or relevant section/page where available;
- explanation of source relevance;
- contrary evidence or important qualification;
- confidence: **high**, **medium** or **low**;
- what additional evidence could change the code.

For U, list sources searched and the specific evidence gap. Do not write “the philosopher had no view” unless that stronger historical claim is itself supported.

## 4. Construct-specific guardrails

Apply the current definitions in [AXIS_SPECIFICATION.md](AXIS_SPECIFICATION.md).

### AGENCY — Compatibilism ↔ Incompatibilism
Code only whether freedom/responsibility of the relevant kind can coexist with causal determinism.
- Voluntary action, choice, deliberation, moral responsibility or causal dependence alone do **not** establish compatibilism.
- A theory of conditioned or relational agency does **not** automatically answer the determinism-compatibility question.
- Keep compatibilism, libertarianism, hard determinism, hard incompatibilism and free-will scepticism as distinct position tags.

### SELF — Permanent independent self ↔ No permanent independent self
Code whether a person has a persisting, independent self/subject in the specified metaphysical sense.
- Distinguish a substantial, independent self from conventional personhood, psychological continuity, moral agency and a soul understood as the form of a living body.
- Rejecting intrinsic nature (svabhāva) is relevant only when the source establishes how that applies to the person/self.
- Do not describe Madhyamaka as denying the conventional existence of persons merely because it rejects an intrinsically existent self.

### EPISTEMIC JUSTIFICATION — A priori ↔ Experience-dependent
Code whether at least some substantive knowledge can be justified independently of sensory/empirical experience.
- Do not code a general preference for reason or observation.
- Count the actual epistemic claim: e.g. a priori knowledge of relations of ideas versus experience-dependent knowledge of matters of fact.
- Multiple sources of knowledge (perception, inference, testimony, revelation, introspection, meditative insight) need source-specific tags; source plurality alone does not settle the axis.
- If “substantive” is ambiguous for a tradition, mark Q and explain the interpretation rather than silently broadening the construct.

### ETHICAL CONFLICT PRIORITY — Consequences ↔ Duties / constraints
Code only a stated priority when expected outcomes genuinely conflict with duties, rights or constraints.
- Virtue ethics, care ethics, character formation, practical wisdom or role ethics do not by themselves answer this question.
- Concern for welfare or utility is not sufficient unless it establishes priority over competing constraints.
- If the selected texts do not discuss the relevant conflict, use U, not N/A.

### MORAL SCOPE — Universal / impartial ↔ Role-/relationship-sensitive
Code how obligations or moral concern apply across persons and whether relationships/roles can generate differentiated obligations. Record separately:
1. **Reach:** who is owed moral concern or justice?
2. **Equality:** must concern or treatment be equal?
3. **Differentiation:** can relationships, roles or circumstances create special obligations or alter priority?

Universal principles can coexist with special obligations. Differentiated obligations do not automatically imply relativism or denial of universal concern. Social embeddedness, communal identity or political interdependence alone is not sufficient evidence.

## 5. Confidence is separate from evidence status

| Confidence | Meaning |
|---|---|
| **High** | Strong, direct, well-contextualized source support; little unresolved interpretive dispute for this exact claim. |
| **Medium** | Good evidence, but scope, translation, source interpretation or a live scholarly dispute matters. |
| **Low** | Plausible reading, but source support is thin, indirect or dependent on a contested reconstruction. |

D/high can support a clear claim. Q/high can mean scholarship is confidently clear that the position is mixed or non-linear. U/low means the search was limited; it does not mean the thinker held a weak or neutral position.

## 6. Two-coder procedure

1. Freeze the construct definition and profile scope before coding.
2. Give both coders the same source packet and codebook. Do not show coder A's completed matrix to coder B.
3. Each coder independently records status, position form, claim, source locator, confidence and qualification for every cell.
4. Compare **status**, **position form** and **scope** separately. Do not reduce disagreement to a single agreement percentage.
5. For each disagreement, each coder states the evidence and construct rule that led to the decision.
6. Adjudicate by returning to the primary text and specialist source. Do not settle disagreement by averaging scores or choosing the more confident coder.
7. If disagreement remains reasonable, retain Q/contested_readings, preserve both readings and identify the dispute.
8. If neither coder can substantiate a position, use U and document the search gap.
9. Keep original independent records and the adjudicated record; never overwrite the audit trail.

For this pilot, the second pass was generated independently through Consensus from a separately assembled source packet. It is an **AI-assisted second coding**, not a human specialist's independent judgement. It tests whether the rules expose disagreement; it does not establish inter-rater reliability.

## 7. Pilot test: three thinkers × five constructs

### Coder A — source-led first pass

This pass used the current axis definitions and a broader specialist source check, including current SEP entries on Hume, Aristotle and Nāgārjuna.

| Profile | Agency | Self | Epistemic justification | Ethical conflict priority | Moral scope |
|---|---|---|---|---|---|
| **Aristotle** | Q — voluntary action and responsibility are clear; the modern determinism-compatibility question is not directly his framing. | Q — soul as form/actuality of a living body; not a simple independently existing personal ego. | Q — practical wisdom and scientific knowledge differ; the axis's sensory-independence question is not directly settled by that distinction. | U — virtue ethics and practical wisdom do not establish outcome-versus-constraint priority. | Q — justice has a community scope, with wider cooperative and benevolent reasons; not a simple universal/particular endpoint. |
| **David Hume** | D — widely recognized compatibilist account; distinguish the Treatise and Enquiry formulations. | Q — bundle/succession account of perceptions, but Hume's Appendix doubts and later interpretations complicate a simple endpoint. | Q — Hume's Fork distinguishes a priori relations of ideas from experience-dependent matters of fact; “substantive” needs careful interpretation. | U — utility, artificial justice and moral sentiment do not alone establish a general priority rule for duties versus outcomes. | Q — sympathy and a corrected general point of view support broader assessment, while proximity and the scope of justice complicate impartiality. |
| **Nāgārjuna / Madhyamaka** | U — dependent/conditioned agency does not itself answer compatibilism versus incompatibilism. | D — rejects a self existing through svabhāva; conventional persons and ordinary experience are not thereby denied. | Q — epistemological critique and mutual-dependence interpretations are relevant, but do not map cleanly to the modern a priori/experience-dependent contrast. | U — reviewed evidence does not establish a priority rule between consequences and constraints. | U — relational or structural ethics does not by itself establish the scope/equality/differentiation of moral obligations. |

### Coder B — independent AI-assisted second pass

| Profile | Agency | Self | Epistemic justification | Ethical conflict priority | Moral scope |
|---|---|---|---|---|---|
| **Aristotle** | Q | Q | Q | U | Q |
| **Hume** | U | U | Q | U | U |
| **Nāgārjuna / Madhyamaka** | Q | D | Q | U | Q |

Coder B's pass and its source references are recorded in the [independent Consensus review](https://consensus.app/search/independently-code-three-philosophical-profiles-ar/wOsdIh_DTHqUNMLtVxosKg/).

### Comparison and adjudication

- **Aristotle:** 5/5 status codes agree. This is an initial consistency signal, not a reliability estimate.
- **Hume:** only epistemic justification and ethical conflict priority agree (2/5). Coder B's U codes for agency, self and moral scope reflect a thin source packet, not evidence that Hume lacked positions. The wider source check supplies direct support for compatibilism, the bundle/succession account with an Appendix qualification, and the general point of view/sympathy account. Adjudicated statuses: D, Q and Q respectively.
- **Nāgārjuna:** self, epistemic justification and ethical conflict priority agree (3/5). Coder B's Q for agency is rejected: relational/conditioned agency is not the determinism-compatibility question. Coder B's Q for moral scope is also rejected: a recent structural-justice reconstruction is not direct evidence about impartial versus relationship-sensitive obligations. Adjudicated statuses: U and U.
- **Overall:** 10/15 status codes agree before adjudication. The five disagreements expose two distinct issues: source-packet coverage and construct drift. This is not a Cohen's kappa or inter-rater reliability result; the coders are AI-assisted and the sample is only 15 cells.

### What the pilot changes in the rubric

1. U must explicitly mean **not established by the sources reviewed**, never “the thinker had no view.”
2. A relevant adjacent idea is not enough: conditioned agency ≠ compatibilism; social interdependence ≠ role-sensitive moral scope; virtue ethics ≠ duties-over-outcomes.
3. Hume shows why the evidence record must capture textual development and authorial self-correction (the Treatise Appendix).
4. Nāgārjuna shows why metaphysical claims need a tradition-specific explanation: rejecting svabhāva does not erase conventional persons.
5. Evidence status, position form and confidence must be separate fields.

## 8. Reuse / adapt / build decision

| Component | Decision | Reason |
|---|---|---|
| Existing axis definitions | **Reuse** | Use AXIS_SPECIFICATION.md as the construct source; do not redefine axes inside profile records. |
| Qualitative E/P/U/— coverage matrix | **Adapt** | Keep evidence status separate from position form and confidence; define U as source-set insufficiency. |
| Profile evidence audit trail | **Reuse / extend** | Add claim, scope, locator, counterevidence, coder and adjudication fields. |
| Mandatory same-item simulated profile answers | **Do not adopt as default** | The previous pilot found too much historical inference and missingness. |
| Numeric vectors and matcher | **Defer** | Do not map D/Q/U to numbers. A separate calibration and missing-data test is required. |
| Specialist human review | **Optional quality improvement** | Useful for contested or high-impact entries, but not a release blocker for an entertainment-oriented quiz. Keep source notes and uncertainty visible. |

## 9. Limits and stop point

- Three profiles and five constructs are a rubric stress test, not a representative sample.
- The second coder is an AI research agent, not a human specialist; its Hume evidence packet was notably incomplete.
- The 10/15 initial agreement count is descriptive only. No reliability coefficient or validity claim is warranted.
- The current codes are provisional desk-research records for an exploratory entertainment product, not validated measurements or final scholarly consensus. profile data.
- No axis decisions changed; no questions, numeric vectors, matching algorithm, UI or application code were created.

**Stop point reached:** the rubric is usable for a larger specialist-reviewed pilot, but should not be applied to the entire 20–30 profile catalog until a human domain reviewer checks the definitions and source packet.

## 10. Sources used in the pilot

**Aristotle**
- Stanford Encyclopedia of Philosophy, [Aristotle](https://plato.stanford.edu/entries/aristotle/) and [Aristotle's Psychology](https://plato.stanford.edu/entries/aristotle-psychology/): soul as form/actuality of a living body; qualifications concerning separability and intellect.
- Jozef Müller, “Agency and Responsibility in Aristotle's Eudemian Ethics,” *Phronesis* (2015), DOI: https://doi.org/10.1163/15685284-12341284: voluntary action and responsibility; Aristotle is not framed as adopting either modern compatibilist or libertarian alternate-possibilities principle.
- David J. Riesbeck, “Aristotle and the Scope of Justice,” *Journal of Ancient Philosophy* (2016): https://doi.org/10.11606/issn.1981-9471.v10i1p59-91: scope of justice and cooperative/benevolent relations.
- Stanford Encyclopedia of Philosophy, [Aristotle's Ethics](https://plato.stanford.edu/entries/aristotle-ethics/): practical wisdom, virtue and the limits of rule-based moral decision procedures.

**David Hume**
- Stanford Encyclopedia of Philosophy, [Hume on Free Will](https://plato.stanford.edu/entries/hume-freewill/): Hume's compatibilist argument in the *Treatise* and *Enquiry*, including interpretive differences.
- Stanford Encyclopedia of Philosophy, [David Hume](https://plato.stanford.edu/entries/hume/): Hume's Fork; the bundle/succession account of personal identity and Appendix doubts; sympathy, the general point of view and justice.
- Don Garrett, “Hume's Self-Doubts about Personal Identity,” *The Philosophical Review* (1981), 90:337–358; and C. G. Swain, “Being Sure of One's Self: Hume on Personal Identity,” *Hume Studies* (1991), 17:107–124, both listed in the SEP bibliography.

**Nāgārjuna / Madhyamaka**
- Stanford Encyclopedia of Philosophy, [Nāgārjuna](https://plato.stanford.edu/entries/nagarjuna/): rejection of a self existing with *svabhāva*, personal identity, epistemic instruments and the two truths; conventional personhood is not erased.
- Sonam Thakchöe and Julien Tempone-Wiltshire, “Madhyamaka Philosophy of No-Mind,” *Journal of Indian Philosophy* (2019), DOI: https://doi.org/10.1007/s10781-019-09388-z: later Madhyamaka epistemology and contested interpretations of justification; do not attribute every later exegetical claim directly to Nāgārjuna.
- The independent Consensus pass also surfaced recent work on recursive/relational selfhood and structural agency. These are treated as interpretive leads, not sufficient evidence for the agency or moral-scope axes.

The Consensus second-coder packet was uneven and included a passing anthology treatment of Hume; the broader SEP check was therefore used to adjudicate Hume's U codes. Some Consensus leads are theses, preprints or recent interpretations and were not elevated above primary-text-based specialist evidence.
