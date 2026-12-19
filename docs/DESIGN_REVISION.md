# Design revision proposal

Status: research-backed proposal; not owner-approved  
Date: 2026-12-19  
Purpose: translate the current design and preliminary methodology review into a coherent, low-maintenance product specification before question writing or implementation.

> This document proposes changes. It does not silently replace the owner's decisions or approve a new axis set. The existing **docs/DESIGN.md** remains the current draft until the owner accepts this proposal.

## 1. Product contract

### Owner-confirmed direction

- **Primary purpose:** match users to philosophical schools and thinkers; self-exploration is a supporting purpose.
- **Primary subject:** philosophical positions. Thinking approach is secondary and must not distort school/thinker matching.
- **Results:** independent school and thinker matches, alongside a multidimensional philosophy profile.
- **Scope:** global philosophical traditions are the target. The first release may be Western-first if reliable scholarship and qualified review are not available for broader coverage.
- **Initial scale:** aim for 20–30 school/tradition profiles, without treating that range as a quota.
- **Religious philosophy:** include philosophical traditions and arguments, not religious identity or affiliation.

### Product claim

Describe the product as an **exploratory philosophy-orientation quiz**. It summarizes how a person's responses compare with selected philosophical positions and scholarly interpreted profiles.

Do not claim that it discovers a person's true philosophical identity, diagnoses personality or worldview quality, measures a validated and exhaustive philosophical space, or determines what a tradition or thinker "really believes" through one numerical vector.

Preferred result language: "Your answers are closest to these profiles within this version of our curated library." Explain that profiles are editorial interpretations based on stated sources and may be contested by scholars.

### Two distinct result layers

1. **Philosophical positions (primary):** responses to defined philosophical questions create the main user profile and drive school/thinker matching.
2. **Thinking approach (secondary):** a separate, clearly labelled reflection layer may describe how the user approaches philosophical inquiry (for example, comfort with uncertainty or preferred kinds of justification). Do not mix these indicators into the primary philosophy vector unless a defensible construct and explicit rationale are developed.

A person's positions do not need to form one internally consistent school. The product should show cross-tradition affinities and tensions rather than force a single identity.

## 2. Construct map: revise before writing items

A score axis is not justified merely because two ideas are commonly contrasted. A bipolar scale assumes that both poles are endpoints of one dimension. If a person can coherently endorse both, neither, or different versions of each, a single line hides meaningful distinctions.

The target is roughly **10–12 broad, meaningful core dimensions**, not a quota. The project should not expand each philosophical distinction into a separate score by default. Define one clear, useful issue per dimension; represent exceptions, alternative schools and nuanced combinations in profile descriptions, evidence notes and result explanations. Split an issue into multiple scores only when the sub-claims are independently meaningful to the user and materially improve school/thinker matching. If a topic cannot be represented honestly on one line, consider a categorical or explanatory profile treatment rather than automatically creating more axes. Do not preserve 12 merely for symmetry, and do not force the final count to 12.

| Current axis | Conceptual problem | Proposed treatment |
|---|---|---|
| 1. Materialism ↔ Idealism | Physicalism/materialism, idealism, dualism, neutral monism and panpsychism are importantly different positions, but naming every alternative does not require a separate score for each. A forced linear midpoint can misrepresent dualism (“both”) and neutral monism (“neither”). | **One broad dimension — owner approved 2026-12-19:** use “Physical Fundamentality ↔ Mental Fundamentality” as one broad reality/metaphysics topic; do not split into two scores. Use profile labels/explanations for dualism, neutral monism, panpsychism and forms of idealism. Do not force “both/neither” views into a misleading midpoint; consider a small categorical/branching response or a not-applicable marker if the linear response cannot represent them. |
| 2. Determinism ↔ Free will | Determinism and free will are not simple opposites because compatibilism is a coherent position; indeterminism alone does not establish agency. | **Simplification review required.** The owner initially approved a two-score split, but under the subsequently approved 10–12 broad-dimension principle that split is provisional, not automatic. First test whether a single broad agency issue plus profile labels for compatibilist, libertarian and hard-determinist positions can support the desired matches without misrepresentation. Keep two scores only if the distinction between causal determinism and agency independently changes useful matching results. |
| 3. Substantial self ↔ No-self / constructed self | The axis mixes the existence of an enduring independent subject, personal identity over time, and the social/psychological formation of identity. Buddhist no-self arguments are not simply the claim that ordinary persons do not exist. | **Narrow and rename.** If retained, measure one defined metaphysical claim about whether there is a permanent, independent self/subject. Remove "constructed self" from the opposite pole. Treat personal persistence and socially/psychologically constituted identity as separate questions; add them only if the construct map shows a clear need. |
| 4. Rationalism ↔ Empiricism | The familiar contrast is often caricatured as “reason versus senses”. Both traditions use reasoning and experience; the key issue is whether substantive knowledge can be justified independently of sensory experience, or whether its materials/starting points ultimately depend on experience. Few philosophers fit neatly into either camp. | **Retain one axis, narrowed and renamed:** “Experience-dependence of knowledge” (经验依赖程度). It concerns whether some substantive knowledge about reality can be justified independently of sensory experience, not whether a person generally prefers logic or observation. Use profile notes for mixed/domain-specific views. |
| 5. Realism ↔ Constructivism | Realism is commonly domain-specific: someone can be realist about the physical world but non-realist about moral or aesthetic value. Constructivism also has different meanings in science, social ontology and ethics, and does not always deny a mind-independent world. A generic “truth” axis overlaps with Axis 1 and risks conflating unrelated debates. | **Remove as a generic core score.** Store domain-specific views (scientific realism/constructive empiricism, social construction, moral realism/anti-realism, etc.) as profile metadata and explanations. Do not replace it with another broad “truth” axis unless a distinct, user-relevant question is identified. |
| 6. Skepticism ↔ Conviction | Philosophical skepticism is a family of arguments about whether particular knowledge claims can be known or justified; conviction is confidence in a belief. Belief, disbelief and suspension of judgement are distinct attitudes. | **Remove the generic bipolar score.** Put general comfort with uncertainty / willingness to suspend judgement under the secondary thinking-approach layer, if needed. Preserve specific philosophical forms (Pyrrhonian, Cartesian, Humean or domain-specific skepticism) as profile metadata. Do not equate skepticism with low confidence, indecision or open-mindedness. |
| 7. Consequences ↔ Duties/rules | A contrast between two influential ways of justifying actions, but not a map of normative ethics as a whole. Virtue ethics centres character and practical wisdom; care ethics centres relationships and responding to needs; contractualism centres principles that can be justified to others. These do not simply sit between consequences and duties. | **Narrowed for V1 — owner approved 2026-12-19.** Retain only as a conflict-priority dimension: when outcomes and duties conflict, which consideration has priority? Do not present it as a complete ethics spectrum. Represent virtue ethics, care ethics and contractualism explicitly in profile descriptions and evidence notes; add another measured dimension only if it materially improves matching and can be defined independently. |
| 8. Universal ↔ Relative morality | The label blends at least two different issues: the scope of moral principles (whether some norms apply to everyone) and metaethical status (whether moral truth/justification is objective or framework-relative). Observed cultural disagreement alone establishes neither relativism nor the absence of universal norms. | **Separate conceptually — owner approved 2026-12-19.** Retain universality/scope in the V1 core construct map; defer moral objectivity/framework-relativity unless later shown to materially distinguish the selected traditions and thinkers. Do not equate cultural sensitivity with moral relativism. |
| 9. Individual first ↔ Community first | The labels can imply selfish individualism versus collectivism and blur personal autonomy, rights, relational obligations, social identity and the common good. These are distinct dimensions in liberal and communitarian theory. It also risks overlapping with Axis 3 (what the self is), Axis 7 (what justifies an action) and Axis 8 (whether moral principles apply universally). | **Narrowed and renamed for V1 — owner approved 2026-12-19.** Use “Individual Autonomy ↔ Common Good” and measure priority between individual autonomy/rights and common-good claims when collective decisions create a genuine conflict. Specify the domain (e.g. public policy or community decisions); do not measure metaphysical selfhood, moral universality, or whether a person is caring/selfish. |
| 10. Meaning found ↔ Meaning created | The label conflates cosmic purpose with meaning in an individual life, and conflates objective value with personal meaning-making. Subjectivist, objectivist and hybrid accounts are distinct. | **Simplification review required.** The owner initially approved a two-score split, but under the subsequently approved 10–12 broad-dimension principle the split is provisional. First test whether one broad question about what makes a life meaningful can support the intended school/thinker matches, with subjectivist, objectivist and hybrid positions represented in profile labels and explanations. Keep two scores only if objective value and subjective engagement independently alter meaningful matches and cannot be represented clearly within one broader construct. Cosmic purpose versus personal meaning is profile scope/context, not the same issue. |
| 11. Optimism ↔ Pessimism | The label can refer to temperament or future expectations, but philosophical optimism/pessimism is also a substantive evaluative position. It must not be conflated with mood, dispositional optimism, fatalism, skepticism or nihilism. Its domain/scope must be explicit. | **Retained in a narrower philosophical form — owner approved 2026-12-19:** evaluate the overall value/condition of the world and human existence, not the user’s general mood or prediction that events will go well. Keep it distinct from Axis 10: meaning in life is not the same question as whether human existence is, on balance, good/worthwhile. |
| 12. Order/structure ↔ Flux/chaos | Order and change can coexist; "chaos" has technical and colloquial meanings. This label also risks confusing social/political preference for order with a metaphysical view of reality. | **Renamed and narrowed — owner approved 2026-12-19:** “Substance ↔ Process” (本體論：實體與過程). Measure which is more fundamental in explaining reality: enduring things/substances that undergo change, or processes/becoming from which relatively stable things emerge. Do not frame process philosophy as chaos or substance metaphysics as denying change. |


### Review of reality, knowledge, truth and skepticism (first integration pass)

This pass reviewed the four original adjacent topics together, rather than treating each label as an automatic score.

| Original topic | Recommended V1 treatment | Why |
|---|---|---|
| Materialism ↔ Idealism | Keep one broad reality/metaphysics topic; no automatic two-score split. Consider a small categorical response if one line cannot represent “both/neither” honestly. | Dualism, neutral monism and panpsychism are not points on a simple physical-to-mental continuum. Preserve them in profile interpretation. |
| Rationalism ↔ Empiricism | Retain one narrowed knowledge-source dimension: **experience-dependence of knowledge**. | Both reason and experience are used by both traditions; the issue is whether substantive knowledge can be justified independently of sensory experience. |
| Realism ↔ Constructivism | Remove as a generic core score; keep domain-specific positions in profiles. | Realism/non-realism is selective across subject matters, and constructivism has domain-specific meanings. It overlaps with the metaphysical reality topic. |
| Skepticism ↔ Conviction | Remove as a generic bipolar score; place general uncertainty/suspension-of-judgement under the secondary thinking-approach layer. | Philosophical skepticism evaluates particular knowledge claims and their justification; conviction is not its opposite. Named skeptical traditions remain profile metadata. |

#### Why these are not four equivalent axes

- **Axis 1 concerns what reality is.** Its profile library must preserve alternatives that a simple line cannot represent.
- **Axis 4 concerns how knowledge is grounded.** It can be a useful single epistemological dimension if narrowly defined.
- **Axis 5 concerns whether particular kinds of facts/properties are mind-independent or framework-dependent.** It is not a single global property of a person; a person can hold different positions in different domains.
- **Axis 6 concerns arguments about the limits of knowledge.** It is not a confidence scale. A specific skeptical tradition can be matched as a profile without asking every user to score their general “conviction”.

This should reduce duplication while keeping distinctions that matter to the school/thinker library. The proposal is provisional pending the owner's review; it does not finalize the entire construct map.

**Sources**
- SEP, “Rationalism vs. Empiricism” (substantive revision 2026-11-25): https://plato.stanford.edu/entries/rationalism-empiricism/
- SEP, “Realism” (substantive revision 2026-04-27): https://plato.stanford.edu/entries/realism/
- SEP, “Idealism” (substantive revision 2026-05-05): https://plato.stanford.edu/entries/idealism/
- SEP, “Skepticism” (substantive revision 2026-01-11): https://plato.stanford.edu/entries/skepticism/
- SEP, “Scientific Realism”: https://plato.stanford.edu/entries/scientific-realism/
- SEP, “Relativism” (substantive revision 2025-01-10): https://plato.stanford.edu/entries/relativism/

### Reference benchmark: how 12 Axes handles scope and nuance

The current public README and repository for RomanCypherpunk/12axes describe a political quiz with twelve independent bipolar axes, a five-point response scale, and profile matching. The README says its profiles answer the same 240-question pool as users; the result is framed as exploratory rather than a scientific instrument. Its axis definitions are deliberately broad, and the project explicitly warns that profiles are simplified models and question framing reflects the authors' choices.

What this reference demonstrates:
- Keep independent dimensions so combinations are visible instead of averaging unlike positions into one left/right label.
- Use a balanced item pool to reduce simple agreement-direction bias.
- Compare user and profile responses through the same question set where feasible, rather than relying only on hand-assigned vectors.
- State the interpretive limits of the results.

What it does **not** demonstrate:
- It does not solve every conceptual exception to a bipolar axis. Its model uses neutral as the midpoint and accepts simplification.
- It is a political quiz, so its axes do not establish how philosophical positions should be represented.
- Its own README explicitly says it is not a scientific instrument.

For this project, take the design lesson—clear broad axes, independent results, transparent limitations—not the assumption that every philosophical issue must be forced onto a line. The possibility of profile-answering the same questionnaire can be evaluated later when the profile calibration workflow is designed. No questions, profile data, code or text from that project are copied or adapted.

Reference: https://github.com/RomanCypherpunk/12axes

### Design rule: avoid over-fragmenting the philosophy

The agreed product direction is a compact exploratory quiz, not a full taxonomy of philosophical positions. Aim for roughly 10–12 broad core dimensions, while allowing fewer or somewhat more only where the content warrants it.

Apply this decision rule to every proposed split:

1. **One score per useful issue, not one score per academic distinction.** A philosophical literature may distinguish several concepts without the quiz needing to measure each one.
2. **Profile metadata is the default for nuance.** Use profile labels, short explanations, evidence notes and result caveats to represent alternatives such as dualism, neutral monism, compatibilism, hybridism, virtue ethics or care ethics.
3. **Split only on demonstrated need.** Require a clear reason that the sub-constructs are independently meaningful to users and materially improve school/thinker matching.
4. **Do not fake a continuum.** If one broad issue cannot honestly be expressed as a bipolar score, consider a categorical/branching result or explain the limitation; do not blindly add more axes.
5. **Check redundancy across the whole map.** A dimension must add information not already captured by another dimension or by profile descriptions.
6. **Preserve earlier owner decisions as history, but allow explicit reconsideration.** The earlier approvals to split Axis 2 and Axis 10 are reopened for a simplification review under this newer, higher-level design rule. No additional axes are created merely because a split is intellectually possible.

The practical test is: would the extra score change the top school/thinker matches in a useful, explainable way? If not, keep the nuance in the profile layer.

### First construct review: highest-priority corrections

These three items should be resolved before any statements are drafted.

#### Axis 2 — Agency: determinism and free will

<em>Earlier owner approval: split into two independent dimensions. Reopened for simplification review under the later 10–12 broad-dimension principle.</em>

**Current status: provisional; do not add two scores automatically.**

Causal determinism is a thesis about how events follow from the past and laws of nature. Free will concerns the kind of control, alternatives or sourcehood required for agency. Compatibilism exists precisely because these are not simple opposites: it holds that free will is compatible with determinism. Contemporary accounts also disagree about what free will requires (for example, alternative possibilities versus sourcehood or reasons-responsive control).

For the simplified design pass, first test one broad **agency under causation** issue. Profile metadata should record at least:
- whether the view accepts causal determinism;
- what kind of control or freedom it requires for agency;
- whether it regards free will as compatible with determinism.

These are distinctions to preserve in scholarship and profile descriptions, not automatically three separate scores. A single categorical or branched response may represent them better than a forced continuum. Only retain two independent scores if they demonstrably improve the user's school/thinker matches.

Example: someone can accept a deterministic universe and still believe a person acts freely when acting from their own reasons and values without coercion. That is not a contradiction; it is a compatibilist position. Conversely, randomness does not by itself give an agent control.

#### Axis 3 — Self: substance, persistence and construction

<em>Owner decision, 2026-12-19: approved retaining only the permanent/independent-self question in the core construct map. Personal persistence and social/psychological construction are excluded from this axis and are not added as new V1 dimensions.</em>

**Decision: narrow the core axis and remove "constructed self" from its pole label.**

The existing label combines at least three questions:

1. **Substantial/independent self:** is there a permanent, independent subject or core that underlies changing experiences?
2. **Personal persistence:** what makes a person at one time the same person at another (psychological continuity, bodily continuity, or another account)?
3. **Construction/constitution of identity:** to what extent are a person's identity and self-understanding shaped by memory, relationships, language and social practices?

These questions can receive different answers. A person may think identity is socially constructed while also believing that a persisting subject exists. Conversely, denying a permanent independent self does not require denying conventional personhood or the practical continuity of persons.

For the initial core construct map, retain only the first question, defined clearly as whether there is a permanent, independent subject or core underlying changing experiences. Do not treat Buddhist *anattā* as a generic "constructed identity" view or as equivalent to saying no persons exist. Buddhist accounts have their own arguments, vocabulary and internal history; the relevant specialist literature must be used when assigning profiles.



#### Axis 7 — Ethics: consequences and duties

<em>Owner decision, 2026-12-19: approved to retain a narrow conflict-priority construct for V1.</em>

**Decision: keep the contrast, but narrow what it claims to measure.**

The current pair resembles a classic contrast between consequentialist and deontological theories. Consequentialism assesses choices by the value of the outcomes they bring about; deontological approaches hold that some duties, rights or constraints matter independently of producing the best overall outcome. But this is not an exhaustive map of moral philosophy.

Three distinctions matter:
- **Consequentialism:** consequences or states of affairs determine what is right.
- **Deontology:** duties, rights, principles or constraints can limit what may be done even for good outcomes.
- **Virtue ethics:** moral evaluation is grounded in virtues, character and practical wisdom rather than reducing right action to outcomes or rule-following.
- **Care ethics and contractualism** also offer distinctive accounts that should not be forced onto the same line.

For the first release, the low-complexity option is to measure only **priority when consequences and duties conflict**. It should not be described as the user's entire ethical philosophy. The curated school/thinker profiles should separately explain whether a tradition centres virtue, care, or justifiability to others, and flag that the V1 numerical matching only partially represents those approaches. A dedicated additional construct should be added only if it materially improves the target profile matches.




#### Axis 11 — Philosophical optimism and pessimism

<em>Owner decision, 2026-12-19: approved retaining this as a philosophical position, not a personality or mood measure.</em>

**Decision: do not discard the philosophical construct; remove the personality-temperament interpretation.**

Recent scholarship treats philosophical optimism/pessimism as a genuine topic in the history of philosophy, including arguments about the value/condition of the world and whether human existence is preferable to nonexistence. This is not the same as being cheerful, expecting tomorrow to go well, or having a pessimistic temperament.

The terms must be separated from:
- **psychological optimism/pessimism:** a person's habitual expectation that events will turn out well or badly;
- **fatalism:** the claim that human agency cannot change certain outcomes;
- **nihilism:** denial of some kind of value or meaning;
- **skepticism:** doubt about knowledge or justification.

For a philosophy-position quiz, a possible core construct is **the overall value of the world and human existence**: whether human existence and the world are, on balance, good/worthwhile or deeply bad/deficient. Do not treat this as a forecast about future events.

Keep it distinct from Axis 10:
- Axis 10 asks what makes a life meaningful (objective value, subjective engagement, or both).
- Axis 11 asks whether human existence/the world is, on balance, valuable or disvaluable.
A person could believe life has meaning while judging existence harshly, or believe existence is worthwhile without believing that it has an objective/cosmic purpose.

However, scope is critical: a thinker may be pessimistic about one domain and optimistic about another. The item and every profile coding must specify whether the judgement concerns the world overall, human existence, human nature, or expected future conditions. For V1, choose one scope and do not let a general temperament answer stand in for a philosophical judgement.

**Sources:**
- Mor Segev (2022), *The Value of the World and of Oneself: Philosophical Optimism and Pessimism from Aristotle to Modernity*, Oxford University Press. The book defines the debate around the world's value/condition and whether human existence is preferable to nonexistence: https://doi.org/10.1093/oso/9780197634073.001.0001
- Paul Prescott (2012), “What Pessimism Is”, *Journal of Philosophical Research*, 37, 337–356. DOI: https://doi.org/10.5840/jpr20123716
- David Benatar (2022), “A Pessimism Primer”, American Philosophical Association Blog, distinguishing philosophical positions from psychological disposition: https://blog.apaonline.org/2022/09/27/a-pessimism-primer/


#### Axis 9 — Individual autonomy and the common good

<em>Owner decision, 2026-12-19: approved the narrower construct and the name “Individual Autonomy ↔ Common Good”.</em>

**Decision: retain only as a defined conflict-priority construct, and rename it.**

The original "Individual first ↔ Community first" wording is too broad. It may sound like a choice between selfishness and collectivism, which is not the relevant philosophical distinction.

Keep these concepts separate:
- **Personal autonomy / individual rights:** the importance of individuals being able to direct their own lives and having rights that constrain collective decisions.
- **Common good / relational obligations:** the importance of shared social conditions, public goods and obligations arising from membership in a political or social community.
- **Social constitution of identity:** how social relations help shape a person's identity. This belongs to the separate self/identity discussion, not this axis.

For V1, define the construct as **priority between individual autonomy/rights and common-good claims when collective decisions create a genuine conflict**. Specify a domain, such as public policy or community decisions. Do not infer that someone is selfish, collectivist, liberal or communitarian in every aspect of life from one score.

To avoid construct overlap:
- Axis 3 asks what kind of self exists.
- Axis 7 asks what justifies an action when outcomes and duties conflict.
- Axis 8 asks whether moral principles apply universally.
- Axis 9 asks how individual autonomy/rights should be weighed against shared goods and relational obligations in collective decisions.

If the team cannot write clear items that isolate this trade-off, remove the dimension rather than retain a vague "individual versus community" scale.



#### Axis 10 — Meaning: objective value and subjective engagement

<em>Earlier owner approval: split into two independent dimensions. Reopened for simplification review under the later 10–12 broad-dimension principle.</em>

**Current status: provisional; do not add two scores automatically.**

The old "Found in the world ↔ Created by us" wording mixes two separate distinctions:

1. **Scope:** Is the question about an overarching purpose of humanity/the universe (cosmic meaning), or about what makes an individual life meaningful? These are not opposites. A person can hold views about both. Record which scope a thinker or tradition addresses as profile context; do not use it as a bipolar score.
2. **Grounding:** Does meaning depend on value that is at least partly independent of an individual's attitudes (objectivism), on the individual's caring, goals or commitments (subjectivism), or on both (hybridism)?

For the simplified design pass, first test one broad **what makes a life meaningful?** issue. Profile metadata should distinguish:
- **Subjectivist:** subjective caring, commitment or engagement is central.
- **Objectivist:** objective worth can confer meaning independently of a person's attitudes.
- **Hybridist:** meaningfulness requires or is substantially enhanced by both objective worth and subjective engagement.

These are meaningful philosophical alternatives, but they do not automatically require two user-facing scores. A categorical/profile-level representation may be more faithful and simpler. Retain separate objective-value and subjective-engagement scores only if they demonstrably improve useful school/thinker matching. Cosmic purpose versus personal meaning remains profile scope/context, not the same issue.

**Sources:** Stanford Encyclopedia of Philosophy, "The Meaning of Life" (substantive revision 2026), especially the standard distinction between meaning in a life and cosmic meaning, and its account of subjectivism, objectivism and hybridism:
- https://plato.stanford.edu/entries/life-meaning/


#### Axis 8 — Ethics: universality and moral objectivity

**Recommendation: separate the concepts; do not treat "universal" and "relative" as simple opposites.**

There are at least two questions here:

1. **Universality / scope:** Are there moral principles that apply to all people, regardless of culture or community? This concerns who a norm applies to. A person may believe in universal principles while also allowing that their application depends on circumstances.
2. **Moral objectivity / framework-relativity:** Are moral judgements objectively true or justified independently of a particular person's or culture's standards, or is their truth/justification relative to a framework? This is a metaethical question about the status of moral judgements.

A third claim must not be confused with either: **descriptive moral diversity** is the empirical observation that societies disagree about morality. Disagreement by itself does not prove that morality is relative, nor does it prove that universal moral principles do not exist.

For V1, my default is to preserve the universality/scope question if it contributes meaningfully to cross-tradition matching, and defer the more abstract metaethical objectivity question unless the profile library demonstrates that it materially distinguishes the traditions and thinkers being included. This avoids adding an abstract axis merely because the original label combined two concepts.



#### Axis 8 — Ethics: universality and moral objectivity

<em>Owner decision, 2026-12-19: approved. Retain moral universality/scope in V1; defer moral objectivity/framework-relativity.</em>

The concepts are separated in the design. The V1 construct is whether moral principles apply universally or are dependent on a particular community/context. It does **not** measure whether moral facts are objectively true. Descriptive cultural disagreement is not itself proof of relativism.


#### Axis 6 — Certainty: skepticism and conviction

**Recommendation: remove the current bipolar form; keep epistemology in the core only with a defined proposition or domain.**

Philosophical skepticism is not simply low confidence or indecisiveness. It challenges whether particular kinds of claims count as knowledge or are adequately justified. Confidence is a graded attitude toward a belief. Belief, disbelief and suspension of judgement are also distinct responses, not just points on a single confidence line.

For V1, either:
- define one domain-specific epistemological question about the limits of knowledge and measure the user's position on that question; or
- move general comfort with uncertainty / readiness to suspend judgement into the secondary inquiry-style layer.

A narrower alternative is **fallibilism versus infallibilism**: whether a belief may count as knowledge despite some possibility of error. This is a more precise epistemological debate, but it should not be presented as another name for skepticism versus conviction.


### Additional domain coverage to check

The current axes are heavy on individual metaphysics and ethics. Before finalizing the construct map, check whether the product meaningfully represents:
- epistemology and standards of knowledge;
- metaphysics and personal identity;
- ethics and moral reasoning;
- social/political philosophy and the relation between persons and communities;
- philosophy of religion and arguments about ultimate reality;
- meaning, existence, and value.

This is a coverage review, not a requirement to create one axis per domain. Some traditions do not separate these topics in the same way as modern academic departments.

### Required definition card for every retained construct

Before drafting statements, each construct needs:
1. Exact question being measured.
2. Plain-language meaning of higher and lower scores.
3. Explicit exclusions: what this construct does not measure.
4. Coherent positions that should not be collapsed into either endpoint.
5. Whether it is bipolar, multidimensional, domain-specific, or better represented as categories/branches.
6. Primary scholarly sources and a short rationale.

**Gate:** no item writing for a construct until its definition and boundaries have been reviewed. A specialist may recommend splitting or removing it.



### Axis 1 — Reality: physical and mental fundamentality

<em>Owner decision, 2026-12-19: approved as one broad dimension, “Physical Fundamentality ↔ Mental Fundamentality”; do not split into two scores.</em>

**Decision: retain one broad reality/metaphysics topic.**

The original line leaves important metaphysical positions without a defensible place:
- **Physicalism/materialism:** everything is physical, or appropriately grounded in the physical.
- **Idealism:** reality is fundamentally mental or mind-dependent in a metaphysical sense.
- **Dualism:** the mental and physical are both real and fundamentally distinct.
- **Neutral monism:** the ultimate nature of reality is neither mental nor physical, with both deriving from something more basic.
- **Panpsychism:** mentality is fundamental and widespread in nature; it is not simply the midpoint between physicalism and idealism.

The first test should be whether one broad, accessible issue about the fundamental nature of reality can serve the matching purpose while profile tags and explanations preserve the distinctions above. If it cannot be represented honestly as one bipolar score, use a categorical/profile-level representation rather than automatically creating physical- and mental-fundamentality scores.

Separate physical and mental scores remain a possible later option only if the project can show that they independently improve useful school/thinker matching. The scores must not be treated as an exhaustive classification.

The original line leaves important metaphysical positions without a defensible place:
- **Physicalism/materialism:** everything is physical, or appropriately grounded in the physical.
- **Idealism:** reality is fundamentally mental or mind-dependent in a metaphysical sense.
- **Dualism:** the mental and physical are both real and fundamentally distinct.
- **Neutral monism:** the ultimate nature of reality is neither mental nor physical, with both deriving from something more basic.
- **Panpsychism:** mentality is fundamental and widespread in nature; it is not simply the midpoint between physicalism and idealism.

Any future two-score proposal would allow physical and mental fundamentality to be high together (potentially compatible with dualist profiles) or both low (potentially compatible with neutral-monist or other views). This is a useful conceptual observation, not a decision to add two dimensions. If the construct is later scored, use "physical" rather than "matter", because contemporary physics includes entities and properties not easily described as ordinary matter.

**Sources:**
- Stanford Encyclopedia of Philosophy, “Physicalism” (substantive revision 2026): https://plato.stanford.edu/entries/physicalism/
- Stanford Encyclopedia of Philosophy, “Idealism” (substantive revision 2026): https://plato.stanford.edu/entries/idealism/
- Stanford Encyclopedia of Philosophy, “Dualism” (substantive revision 2025): https://plato.stanford.edu/entries/dualism/
- Stanford Encyclopedia of Philosophy, “Neutral Monism” (substantive revision 2023): https://plato.stanford.edu/entries/neutral-monism/
- Stanford Encyclopedia of Philosophy, “Panpsychism”: https://plato.stanford.edu/entries/panpsychism/


### Axis 12 — Substance and process

<em>Owner decision, 2026-12-19: approved renaming and narrowing to “Substance ↔ Process”.</em>

**Decision: replace “Order ↔ Flux/Chaos” with a more precise metaphysical construct.**

The current poles are not opposites. A world can contain stable structures and ongoing change; "order" and "chaos" also carry evaluative or political meanings that are not the intended metaphysical issue.

The clearer philosophical debate is **substance metaphysics versus process metaphysics**:

- **Substance priority:** enduring things/entities are fundamental; processes are generally understood as changes or activities involving those entities.
- **Process priority:** processes, activities and becoming are fundamental; relatively stable things are patterns or organizations maintained within ongoing processes.

Important qualification: substance metaphysicians do not deny that change and processes exist. The debate concerns what is ontologically basic, not whether change happens. Process philosophers likewise do not deny stable patterns; they interpret stability as dynamically maintained. Therefore do not label the poles "static" versus "changing", "order" versus "chaos", or imply either side denies the other's phenomena.

This can remain a core metaphysical dimension if phrased at the level of explanatory/ontological priority. It may overlap with the separate self construct only if item wording focuses specifically on personal identity; keep it about reality in general.

**Global scope caution:** do not assign traditions to “substance” or “process” by geographic shorthand (e.g. West = substance, East = process). Traditions contain internal debates, and categories developed in one academic literature may not map cleanly onto another. Each school/thinker needs source-based interpretation in its own conceptual vocabulary.

**Sources:**
- Stanford Encyclopedia of Philosophy, “Process Philosophy” (2022): https://plato.stanford.edu/entries/process-philosophy/
- John Dupré (2017), “The Metaphysics of Evolution”, *Royal Society Open Science*, 4: 160648: https://doi.org/10.1098/rsos.160648


## 3. Global profile library

### Inclusion principle

Global coverage is the target, but representation must not become tokenism. A tradition is included only when the team can define the profile at a defensible level, identify reputable scholarship and relevant primary sources, and obtain competent review of its interpretation.

If a tradition lacks adequate sources or a suitably knowledgeable reviewer for this release, mark it as **not yet covered**. Do not substitute a generic "Eastern", "African", "Indigenous", or "religious" vector. If global coverage cannot meet this bar in time, release a clearly labelled Western-first library rather than overstate coverage.

### Candidate pool for research, not a promised launch list

The following are starting points for a source-and-expertise audit. Inclusion remains conditional.

| Area | Candidate profiles / traditions | Main caution |
|---|---|---|
| Ancient Mediterranean | Platonism; Aristotelian philosophy; Stoicism; Epicureanism; Pyrrhonian skepticism | Distinguish schools and periods; do not reduce each thinker to a single doctrinal slogan. |
| Modern and contemporary European/North American | Rationalist traditions; empiricism; Kantian/critical philosophy; utilitarianism; virtue ethics; existentialism; pragmatism; phenomenology | These are not all the same kind of profile: some are methods, some ethical theories, some broad movements. Define comparable profile units. |
| Chinese and East Asian | Classical Confucian traditions; Mohism; Lao-Zhuang Daoist philosophy; the Fa tradition (often labelled "Legalism"); Neo-Confucian traditions; selected Chinese Buddhist schools | "Chinese philosophy" is not one position. "Legalism" is a historically loaded label; branches and periods matter. Do not conflate Daoist philosophy with Daoist religious institutions. |
| South Asian | Nyāya epistemology; Sāṃkhya; Advaita Vedānta; Madhyamaka Buddhism; Jain philosophy / anekāntavāda; selected Buddhist Abhidharma traditions | Traditions have internal debates and distinct metaphysical/epistemic commitments. "Indian philosophy" is not one profile. |
| Arabic, Islamic and Persianate | Avicennian falsafa; Muʿtazilite kalām; Ashʿarite kalām; Suhrawardian Illuminationism; Averroist philosophy | Do not collapse falsafa and kalām into one "Islamic philosophy" profile. Religious identity is not the construct. |
| Africana and African traditions | Specific, well-sourced work on Ubuntu-related relational ethics; specific Yoruba philosophical concepts or named thinkers where appropriate | "Africana philosophy" is an umbrella field, not a single school. Ubuntu is not one uniform doctrine shared by every African culture. Require region- and language-aware specialist review. |
| Latin American | Philosophy of Liberation and selected named thinkers/traditions | Do not treat Latin American philosophy as a single worldview. Identify the movement, period and internal disagreements. |
| Indigenous traditions | Only named, community-/nation-specific traditions with appropriate scholarly and community-aware sources | Never create a generic Indigenous profile. Respect distinct knowledge systems, local terminology, context and authority to interpret. |

This candidate pool is larger than the eventual first release. Select 20–30 only if the evidence and review capacity justify that many. If not, publish fewer profiles and state the coverage boundary.

### Profile units and evidence records

Maintain two independent ranking sets:
- **Schools/traditions:** a defined school, movement, or branch, with its time period and scope.
- **Thinkers:** an individual represented through a specified body of work or period.

A thinker may cross schools, disagree with their contemporaries, or change their views. Show historical affiliations as context, not as a rule that forces the thinker into one school vector.

Each profile record should contain:
- stable ID, display name and language variants;
- type (school/tradition or thinker);
- scope, period, branches included and excluded;
- primary texts and reputable secondary scholarship, with edition/section/page where practical;
- rationale for each supported construct position;
- evidence status per construct: supported, contested, mixed, or not established;
- confidence/evidence strength stored separately from the position value;
- two independent readings/codings where feasible, reviewer expertise, disagreement notes and adjudication.

A value of 50 must mean a supported middle/balanced position. **Unknown or insufficiently evidenced is not 50.** Store it as unknown and exclude that dimension from the profile's comparison, while visibly reporting evidence coverage. Do not blindly average two incompatible raters.

## 4. Matching and result interpretation

### Recommended first baseline

Do not launch with four arbitrary measures blended at equal weights. The current proposed measures partly duplicate one another (average absolute gap and maximum single-axis gap), while centered cosine similarity has a zero-vector edge case when all user scores are 50.

Use a transparent **mean absolute distance over supported, comparable constructs** as the first baseline candidate. It is easy to explain and test. Treat it as a baseline, not a validated truth. Compare more complex measures only if they add a distinct, pre-specified interpretation and improve fixed test cases.

Implementation requirements:
- match schools and thinkers independently;
- compare only constructs with adequate profile evidence;
- never replace missing profile evidence with 50;
- report profile evidence coverage alongside the match;
- test ties, zero/missing information, all-middle responses and sensitivity to reasonable coding changes;
- check whether rankings change substantially when uncertain profile assignments are excluded or shifted within their defensible range;
- do not tune weights until outputs "feel right"; specify test cases and criteria first.

A match score is a relative output of the chosen formula, **not a probability that the person belongs to a school**. A first-versus-second gap is a ranking margin, not calibrated confidence. Use labels such as "closest matches" and "match separation" only when their meaning is explained.

### Do not erase mixed or uncertain answers

The current design assigns "unsure" a numerical zero. That merges at least three different response states:
- genuinely balanced / neither side;
- mixed or context-dependent;
- not enough knowledge or unable to judge.

For the first item format, retain an ordered agree–disagree response scale, but make **"I don't know enough to answer" a separate non-scoring response**. Where a question is genuinely context-dependent, write a more specific scenario or record that state separately; do not force it into the scale's midpoint. Interpret middle scores cautiously and show answer coverage. Avoid calling 50 "neutral" unless the response pattern supports that interpretation.

## 5. Question and bilingual review protocol

No statements are drafted in this proposal. Once the construct map is approved:

- Start with a broader candidate pool than the intended final bank; keep or remove items based on construct coverage and comprehension evidence, not just numerical convenience.
- Each item expresses one claim, uses everyday language, avoids school names and specialist knowledge, and does not smuggle in two claims or a moral judgement.
- Map each item to one primary construct. Do not introduce secondary cross-loadings in V1 without a clear theoretical reason.
- Test reverse-keyed wording for comprehension effects; balanced keying does not automatically remove agreement bias and can introduce confusing language.
- Review English and Traditional Chinese for conceptual equivalence, not literal word matching. Keep a record of translation choices and terms that lack a clean equivalent.
- Conduct cognitive interviews in both languages. Ask participants to explain what they thought the statement meant and how they chose their response.
- Make "not enough information" distinct from a meaningful middle response. Use context-specific items rather than asking respondents to resolve philosophical ambiguities that scholars themselves debate.

The International Test Commission's adaptation guidelines are relevant as a process reference, but this project is creating original items rather than translating a validated source instrument. Translation alone does not establish equivalence.

## 6. Staged quality and validation plan

Keep claims proportional to evidence.

| Stage | Work | What it can establish | What it cannot establish |
|---|---|---|---|
| 1. Construct review | Define constructs, map coverage and alternatives; invite relevant philosophy expertise | Defensible content boundaries and obvious gaps | Statistical structure or reliability |
| 2. Item review | Independent expert review of item-to-construct fit; bilingual review | Content relevance and interpretation risks | Population-level measurement quality |
| 3. Cognitive pre-test | Think-aloud/debriefing with a small diverse group in each launch language; 10–15 can be a first issue-finding round | Comprehension, response-option use, confusing language and completion problems | Validation, stable factor structure, representativeness |
| 4. Usability pilot | Test completion time, missing answers, navigation and result comprehension | Whether the product flow is usable and understandable | Psychometric validity |
| 5. Measurement study, only if needed | Pre-register intended claims and analyses; collect a sample sized for those analyses; examine internal structure, reliability, convergent/discriminant evidence, test–retest and language equivalence where relevant | Evidence for specific, bounded measurement claims | Universal validity across traditions, languages or populations |

A 10–15 person pilot is not a validation study. It is useful for finding issues, but small pre-tests can miss common problems. Perneger et al. (2014) recommend 30 as a default for their questionnaire pre-test context; that is not a universal sample-size rule. If the project later claims psychometric quality, sample size must follow the planned model and design. Do not use a single correlation threshold (for example, 0.7) as an automatic rule to merge axes. Use theory, item content and appropriate quantitative evidence together.

For bilingual use, do not interpret differences between language groups as philosophical differences until item interpretation and relevant measurement equivalence have been examined.

## 7. Sources and review standard

Prefer:
1. primary philosophical texts in reputable editions, interpreted in context;
2. peer-reviewed scholarship and academic-press books;
3. specialist reference works (for example, the Stanford Encyclopedia of Philosophy and Internet Encyclopedia of Philosophy) for entry points and bibliographies;
4. regional and language-specific scholarship, not only English-language summaries.

Wikipedia and unsourced popular summaries may help locate terms but should not be the evidence basis for vectors. For Indigenous and other living traditions, published texts alone may not be sufficient; local authority, community context and appropriate consultation matter.

### Method and measurement references

- AERA, APA, & NCME (2014), *Standards for Educational and Psychological Testing*: https://www.testingstandards.net/ — validity evidence and limits on score interpretation.
- International Test Commission, *Guidelines for Translating and Adapting Tests*: https://www.intestcom.org/page/14 — adaptation across language and cultural contexts.
- Clark & Watson (2019), "Constructing validity: New developments in creating objective measuring instruments", *Psychological Assessment*, 31, 1412–1427. DOI: https://doi.org/10.1037/pas0000626
- Boateng et al. (2018), "Best Practices for Developing and Validating Scales for Health, Social, and Behavioral Research: A Primer", *Frontiers in Public Health*. DOI: https://doi.org/10.3389/fpubh.2018.00149
- Koller, Levenson, & Glück (2017), "What Do You Think You Are Measuring?", *Frontiers in Psychology*. DOI: https://doi.org/10.3389/fpsyg.2017.00126
- Perneger et al. (2014), "Sample size for pre-tests of questionnaires", *Quality of Life Research*. DOI: https://doi.org/10.1007/s11136-014-0752-2
- Furr (2008), "A Framework for Profile Similarity: Integrating Similarity, Normativeness, and Distinctiveness", *Journal of Personality*. DOI: https://doi.org/10.1111/j.1467-6494.2008.00521.x
- Carlier et al. (2024), "A Comparison of Measures for Assessing Profile Similarity in Dyads", *Psychologica Belgica*. DOI: https://doi.org/10.5334/pb.1297

### Philosophy reference starting points

These are starting points for research and profile sourcing, not substitutes for primary texts or domain specialists:

- Compatibilism and free will: https://plato.stanford.edu/entries/compatibilism/
- Chinese ethics: https://plato.stanford.edu/entries/ethics-chinese/
- Daoism: https://plato.stanford.edu/entries/daoism/
- Mohism: https://plato.stanford.edu/entries/mohism/
- Chinese Legalism / Fa tradition: https://plato.stanford.edu/entries/chinese-legalism/
- Madhyamaka: https://plato.stanford.edu/entries/madhyamaka/
- Jain philosophy: https://plato.stanford.edu/entries/jainism/
- Indian epistemology: https://plato.stanford.edu/entries/epistemology-india/
- Arabic and Islamic philosophy of religion: https://plato.stanford.edu/entries/arabic-islamic-religion/
- Ibn Sina: https://plato.stanford.edu/entries/ibn-sina/
- Suhrawardi: https://plato.stanford.edu/entries/suhrawardi/
- Africana philosophy: https://plato.stanford.edu/entries/africana/
- Latin American philosophy: https://plato.stanford.edu/entries/latin-american-philosophy/

## 8. Proposed sequence and stop point

1. Owner reviews this proposal and the diagnostic **docs/METHODOLOGY_REVIEW.md**.
2. Resolve only material changes to product direction. Reversible implementation details stay with the project agent.
3. After the construct map is accepted, prepare a source-backed profile shortlist and seek specialist review where needed.
4. Only then draft candidate questions and run bilingual cognitive review.
5. Implement the simplest scoring baseline after the constructs and data contract are stable.

**Current stop point:** design proposal ready for owner review. No question bank, profile vectors, technical stack, application code, deployment, or psychometric validation has been produced by this work.


## 2026-12-19 — Second evidence-quality and independent issue-map pass

The detailed source screening, cross-tradition issue audit and provisional V1 architecture are in [RESEARCH_SOURCE_AUDIT.md](RESEARCH_SOURCE_AUDIT.md). The full second Consensus report is preserved in [CONSENSUS_EVIDENCE_AUDIT.md](CONSENSUS_EVIDENCE_AUDIT.md).

### Evidence correction

The first Consensus report was more confident than its bibliography justified. Its returned report exposed 18 cited records despite saying 20 papers were included; two included records were not available for individual audit. Several prominent supporting citations were Zenodo deposits, a thesis, or sources outside specialist philosophy. The strongest foundations identified in the two passes include the *Inquiry* article on ethics, the *Frontiers in Psychology* cross-cultural survey (with its limited scope), the Oxford Handbooks of Metaphysics and World Philosophy, the Cambridge Element on causation, a peer-reviewed *Religious Studies* article, and specialist comparative chapters. None establishes a definitive 10–12-axis taxonomy.

### Provisional issue modules (not owner-approved)

The research now supports a **hybrid map of approximately 11 issue modules**, not eleven automatic bipolar scores:

1. Reality's fundamental nature — physical, mental, both or neither.
2. Ontological structure — substance and process.
3. Causation and agency — with sourcehood, alternative possibilities and responsibility kept distinguishable.
4. Self and personhood — substantial self, no-self, personal continuity and relational/conventional personhood not conflated.
5. Epistemic authority — perception, reason, inference, memory, testimony, revelation and meditative experience as potentially distinct sources.
6. Ethical justification — consequences, duties/constraints, virtue/character and relationships/care.
7. Moral truth/status — realism, anti-realism, constructivism and related metaethical options.
8. Moral scope — universal versus context- or relationship-dependent norms, distinct from moral truth/status.
9. Justice and social order — distribution, equality, need, desert, liberty, authority and common good.
10. Ultimate reality and religious philosophy — theism, non-theism, revelation, experience and ultimate reality as philosophical positions, not demographic identity.
11. Human flourishing, meaning and suffering — meaning, eudaimonia, liberation, salvation and suffering represented carefully rather than collapsed into one line.

### Consequential changes proposed for review

- Replace the narrow rationalism/empiricism score with an epistemic-sources module. A single reason-versus-experience scale misses testimony, inference, introspection and other sources central to several traditions.
- Promote moral objectivity/metaethical truth-status to a separate candidate module, while keeping it distinct from moral universality/scope.
- Broaden the political topic beyond Individual Autonomy ↔ Common Good. Keep that trade-off as one sub-question within justice/social order; treat social ontology and relational personhood as separate questions.
- Reframe Consequences ↔ Duties as a broader normative-justification module that acknowledges virtue and relational/care approaches. Hammerton's alternative ethics taxonomy is useful but remains one argued proposal, not a settled cross-tradition taxonomy.
- Do not assume religious philosophy needs a single scored axis. Use explicit philosophical profile tags and conditional branches; never infer them from religious identity.
- Reopen the earlier retention of philosophical optimism/pessimism for review. The current evidence gives it weaker matching priority than metaphysics, epistemology, ethics and political philosophy. This is a proposal only; the owner-approved decision remains in the decision log until explicitly changed.
- Keep causal metaphysics, composition, universals/particulars and aesthetics under review rather than automatically turning each into a V1 score.

**Decision boundary:** no new construct decisions have been owner-approved in this pass. Existing decisions remain recorded in docs/decisions.md. The map above is a research recommendation for the owner's next review, not a silent revision of the approved product scope.
