# Profile Catalog — Batch 01

**Status:** exploratory, evidence-led profile records for a for-fun philosophy matching quiz  
**Date:** 2026-12-19  
**Scope:** 5 thinkers + 5 schools/traditions × 5 constructs  
**Purpose:** test whether the profile coding rubric can produce traceable, readable records before expanding the catalog.

This is a curated interpretation for philosophical exploration, not a scholarly consensus database, psychometric instrument, or validated ranking system. It does not require specialist review as a release gate. Sources and uncertainty are shown so users can inspect the reasoning; specialist review may improve quality later but is optional for this entertainment-oriented project.

## 1. Coding key

| Code | Meaning |
|---|---|
| **D** | Direct: reviewed evidence clearly addresses the construct. |
| **Q** | Qualified: relevant evidence exists, but is mixed, indirect, contested, scope-sensitive or not a clean fit. |
| **U** | Unknown: the sources reviewed do not justify a position. This does not mean the thinker or school had no view. |

Position form is recorded separately: `endpoint_A`, `endpoint_B`, `mixed_or_hybrid`, `third_position_or_non_linear`, `contested_readings`, or `not_determined`.

**Important:** D/Q/U are evidence-status labels, not scores. They must not be converted into numbers or interpreted as match strength. These records do not create profile vectors.

## 2. Construct definitions used

1. **Agency — Compatibilism ↔ Incompatibilism:** can freedom/responsibility of the relevant kind coexist with causal determinism?
2. **Self — Permanent independent self ↔ No permanent independent self:** does a person have a persisting, independent self/subject in the specified metaphysical sense?
3. **Epistemic justification — A priori ↔ Experience-dependent:** can at least some substantive knowledge be justified independently of sensory/empirical experience?
4. **Ethical conflict priority — Consequences ↔ Duties / constraints:** when expected outcomes genuinely conflict with duties, rights or constraints, which has priority?
5. **Moral scope — Impartial / universal ↔ Role- / relationship-sensitive:** how do reach, equality of concern and differentiated obligations relate?

The full construct guardrails are in [PROFILE_CODING_RUBRIC.md](PROFILE_CODING_RUBRIC.md); definitions and display labels are in [AXIS_SPECIFICATION.md](AXIS_SPECIFICATION.md).

## 3. Overview matrix

| Profile | Agency | Self | Epistemic justification | Ethical conflict priority | Moral scope |
|---|---:|---:|---:|---:|---:|
| Aristotle | Q | Q | Q | U | Q |
| David Hume | D | Q | Q | U | Q |
| Confucius | U | U | U | U | D |
| Nāgārjuna | U | D | Q | U | U |
| Ibn Sīnā (Avicenna) | Q | D | Q | U | U |
| Stoicism | D | Q | Q | U | Q |
| Mohism | U | U | Q | Q | Q |
| Advaita Vedānta (Śaṅkara) | U | Q | Q | U | U |
| Madhyamaka | U | Q | Q | U | U |
| Classical Utilitarianism | U | U | U | D | D |

The table preserves the previous feasibility pilot's qualitative baseline. The short records below explain why a code is not a numerical location. Where the evidence is thin, the code remains qualified or unknown.

## 4. Thinker profiles

### 4.1 Aristotle

**Scope:** Aristotle's surviving philosophical works; do not treat every work or period as one perfectly uniform doctrine.

| Construct | Code / position form | Evidence note |
|---|---|---|
| Agency | Q / contested_readings | Aristotle discusses voluntary and involuntary action, choice and responsibility, but does not directly formulate the modern question whether freedom can coexist with causal determinism. |
| Self | Q / mixed_or_hybrid | The soul is the form and actuality of a living body. This is not straightforwardly an independently existing personal ego, nor a simple denial of personhood. |
| Epistemic justification | Q / mixed_or_hybrid | Aristotle gives central roles to perception, experience, induction and intellect/demonstration. The broad a priori/experience-dependent line compresses distinctions among kinds of knowledge. |
| Ethical conflict priority | U / not_determined | Virtue ethics and practical wisdom do not by themselves establish whether outcomes or duties/constraints take priority in a genuine conflict. |
| Moral scope | Q / mixed_or_hybrid | His ethics and politics treat humans as social and political beings and discuss justice within the polis; this does not reduce cleanly to either impartial universalism or relationship-only morality. |

**Starting sources:** [SEP — Aristotle](https://plato.stanford.edu/entries/aristotle/); [SEP — Aristotle's Psychology](https://plato.stanford.edu/entries/aristotle-psychology/); [SEP — Aristotle's Ethics](https://plato.stanford.edu/entries/aristotle-ethics/).

### 4.2 David Hume

**Scope:** distinguish the *Treatise of Human Nature* from the *Enquiry concerning Human Understanding* and preserve the Appendix difficulty on personal identity.

| Construct | Code / position form | Evidence note |
|---|---|---|
| Agency | D / endpoint_A | Hume's account in the *Enquiry* treats liberty and necessity as compatible when properly understood. The *Treatise* formulation should be read in context rather than quoted as a simple contradiction. |
| Self | Q / endpoint_B + contested_readings | The bundle account denies a separately encountered, persisting substance-self, but Hume's Appendix expresses unresolved difficulty. Keep the qualification visible. |
| Epistemic justification | Q / mixed_or_hybrid | The distinction between relations of ideas and matters of fact gives a strong role to both demonstrative reasoning and experience; the quiz's “substantive knowledge” boundary needs care. |
| Ethical conflict priority | U / not_determined | Hume's moral sentimentalism and account of utility do not alone settle a general priority rule between consequences and duties/constraints. |
| Moral scope | Q / mixed_or_hybrid | Sympathy and the general point of view broaden moral assessment, while proximity, justice and social convention complicate a simple impartial/relationship-sensitive placement. |

**Starting sources:** [SEP — Hume](https://plato.stanford.edu/entries/hume/); [SEP — Hume on Free Will](https://plato.stanford.edu/entries/hume-freewill/); [SEP — Hume's Moral Philosophy](https://plato.stanford.edu/entries/hume-moral/).

### 4.3 Confucius

**Scope:** the early textual representations associated with Confucius, primarily the *Analects*; later Ru / Confucian developments must not be silently attributed to him.

| Construct | Code / position form | Evidence note |
|---|---|---|
| Agency | U / not_determined | The reviewed sources do not directly settle compatibility between freedom/responsibility and causal determinism. |
| Self | U / not_determined | Relational personhood and role identity do not directly answer whether a permanent, independent metaphysical self exists. |
| Epistemic justification | U / not_determined | The reviewed Confucius source discusses learning, reflection and cultivation, but does not establish a position on the technical question of whether substantive knowledge can be justified independently of sensory experience. Those themes are not enough to code this construct. |
| Ethical conflict priority | U / not_determined | Virtue, ritual and role ethics do not establish a general rule for resolving a conflict between outcomes and duties/constraints. |
| Moral scope | D / mixed_or_hybrid | Role-based and reciprocal obligations are explicit, but this does not imply that Confucius rejects broader moral concern or universal standards. |

**Starting source:** [SEP — Confucius](https://plato.stanford.edu/entries/confucius/). The entry stresses that the historical philosophy associated with Confucius is underdetermined by diverse early sources and later interpretations.

### 4.4 Nāgārjuna

**Scope:** Nāgārjuna's principal Madhyamaka arguments, especially the *Mūlamadhyamakakārikā*; do not conflate every later Madhyamaka interpretation with Nāgārjuna's own wording.

| Construct | Code / position form | Evidence note |
|---|---|---|
| Agency | U / not_determined | Dependent arising and conventional agency do not, without further argument, answer whether freedom/responsibility can coexist with causal determinism. |
| Self | D / endpoint_B, qualified explanation | The arguments against intrinsic nature apply to persons as well as other phenomena. This does not deny conventional persons or ordinary agency. |
| Epistemic justification | Q / third_position_or_non_linear | Nāgārjuna's epistemological arguments and dependence of concepts challenge simple foundations, but do not map directly onto a modern a priori/empirical continuum. |
| Ethical conflict priority | U / not_determined | The reviewed evidence does not establish a general priority rule between consequences and duties/constraints. |
| Moral scope | U / not_determined | Relational or dependent existence alone is not evidence for impartial versus relationship-sensitive moral obligations. |

**Starting sources:** [SEP — Nāgārjuna](https://plato.stanford.edu/entries/nagarjuna/); [SEP — The Theory of Two Truths in India](https://plato.stanford.edu/entries/twotruths-india/); Jan Westerhoff, [*Nāgārjuna's Madhyamaka: A Philosophical Introduction*](https://academic.oup.com/book/9039).

### 4.5 Ibn Sīnā (Avicenna)

**Scope:** Ibn Sīnā's own philosophical system; separate his metaphysical and psychological arguments from later Avicennian traditions and theological interpretations.

| Construct | Code / position form | Evidence note |
|---|---|---|
| Agency | Q / contested_readings | His account of divine causation, human action and voluntary agency has been read in compatibilist ways, but he does not simply formulate the modern determinism/free-will debate. |
| Self | D / endpoint_A, with qualification | The “Flying Man” thought experiment and his account of the rational soul support a self-aware subject not reducible to bodily awareness. The exact sense of independence must be explained, not equated with an everyday ego. |
| Epistemic justification | Q / mixed_or_hybrid | Demonstration, intellect, experience and the active intellect all matter in his epistemology. A single a priori/empirical placement would hide the system's structure. |
| Ethical conflict priority | U / not_determined | The reviewed sources do not establish a general consequences-versus-duties priority rule. |
| Moral scope | U / not_determined | The reviewed source set does not justify a clear placement on impartial versus relationship-sensitive moral scope. |

**Starting sources:** [SEP — Ibn Sīnā's Metaphysics](https://plato.stanford.edu/entries/ibn-sina-metaphysics/); [SEP — Causation in Arabic and Islamic Thought](https://plato.stanford.edu/entries/arabic-islamic-causation/); [IEP — Avicenna (Ibn Sina)](https://iep.utm.edu/avicenna-ibn-sina/); Peter Adamson, [*Ibn Sīnā (Avicenna): A Very Short Introduction*, “The human person”](https://academic.oup.com/book/46717/chapter-abstract/411423194); Peter Adamson and Fedor Benevich, [“The Thought Experimental Method: Avicenna's Flying Man Argument”](https://doi.org/10.1017/apa.2018.35).

## 5. School and tradition profiles

### 5.1 Stoicism

**Scope:** ancient Stoicism across its historical phases. Do not assume Zeno, Chrysippus, Seneca, Epictetus and Marcus Aurelius express one unchanged formulation.

| Construct | Code / position form | Evidence note |
|---|---|---|
| Agency | D / endpoint_A | Stoic determinism is developed alongside accounts of assent and responsibility; specialist scholarship treats the school as a major historical compatibilist case. |
| Self | Q / contested_readings | Stoic psychology treats the soul and its ruling faculty as corporeal, but this does not settle every aspect of persistence and personal identity in the quiz's narrow sense. |
| Epistemic justification | Q / mixed_or_hybrid | Stoic epistemology gives an important role to impressions, assent and cognitive impressions; the school also uses reason and systematic argument. |
| Ethical conflict priority | U / not_determined | Virtue as the only good and the doctrine of preferred indifferents do not automatically answer the specified conflict between consequences and duties/constraints. |
| Moral scope | Q / mixed_or_hybrid | Cosmopolitanism and oikeiōsis broaden concern, while role duties and differentiated relationships remain important. |

**Starting sources:** [SEP — Stoicism](https://plato.stanford.edu/entries/stoicism/); Susanne Bobzien, [*Determinism and Freedom in Stoic Philosophy*](https://doi.org/10.1093/0199247676.001.0001).

### 5.2 Mohism

**Scope:** distinguish early Mohist essays from later Mohist Canons and related developments; the surviving *Mozi* is layered.

| Construct | Code / position form | Evidence note |
|---|---|---|
| Agency | U / not_determined | The reviewed evidence does not establish a position on modern determinism-compatibility. |
| Self | U / not_determined | The sources reviewed do not establish a clear position on a permanent independent self. |
| Epistemic justification | Q / mixed_or_hybrid | Mohist standards, models, argument and appeals to Heaven are relevant, but do not map cleanly to the project's narrow a priori/experience-dependent construct. |
| Ethical conflict priority | Q / endpoint_A | Mohist texts assess practices by whether they promote benefit and reduce harm, and specialist scholarship describes a loose form of consequentialism. This points toward outcome-priority, but the texts do not always formulate the precise modern conflict between aggregate outcomes and duties/rights/constraints. |
| Moral scope | Q / mixed_or_hybrid | Inclusive care is central, but sources distinguish equal concern from differentiated practical treatment and obligations in actual relationships. |

**Starting sources:** [SEP — Mohism](https://plato.stanford.edu/entries/mohism/); [SEP — Mohist Canons](https://plato.stanford.edu/entries/mohist-canons/).

### 5.3 Advaita Vedānta — Śaṅkara's classical formulation

**Scope:** Śaṅkara's classical Advaita, not every later Advaita lineage or modern non-dual movement.

| Construct | Code / position form | Evidence note |
|---|---|---|
| Agency | U / not_determined | The reviewed source set does not settle the modern determinism-compatibility question. |
| Self | Q / third_position_or_non_linear | Ātman is identified with Brahman: ultimate selfhood is non-dual, not a separate individual substance and not a simple denial of self. |
| Epistemic justification | Q / mixed_or_hybrid | Scriptural testimony is authoritative for Śaṅkara's non-dual teaching; reasoning is used to interpret, defend and systematize that teaching, rather than independently proving non-duality. This combination does not reduce neatly to one pole of the axis. |
| Ethical conflict priority | U / not_determined | The sources reviewed do not establish a general priority rule between consequences and duties/constraints. |
| Moral scope | U / not_determined | Non-duality alone does not establish a position on impartial versus relationship-sensitive moral obligations. |

**Starting source:** [SEP — Śaṅkara](https://plato.stanford.edu/entries/shankara/). The entry describes Advaita as radical non-dualism and identifies ātman with Brahman; do not recode this as an ordinary individual soul.

### 5.4 Madhyamaka

**Scope:** Madhyamaka as a tradition, not a single thinker. Preserve differences among early Indian, later Indian, Tibetan and East Asian interpretations where relevant.

| Construct | Code / position form | Evidence note |
|---|---|---|
| Agency | U / not_determined | Dependent arising and conventional agency do not by themselves settle determinism-compatibility. |
| Self | Q / endpoint_B with qualification | Madhyamaka denies inherent nature, including in persons, but affirms conventional personhood within the two-truths framework. The profile-level scope is broader and more internally varied than Nāgārjuna's individual texts. |
| Epistemic justification | Q / mixed_or_hybrid | Madhyamaka arguments about the two truths, concepts and cognition are relevant but do not map cleanly to the modern a priori/experience-dependent distinction. |
| Ethical conflict priority | U / not_determined | The reviewed sources do not establish a general priority rule between consequences and duties/constraints. |
| Moral scope | U / not_determined | Compassion and the bodhisattva ideal are important in many Madhyamaka contexts, but the sources reviewed do not establish how the tradition weighs impartial concern against differentiated role- or relationship-based obligations. Compassion alone is not enough to code this construct. |

**Starting sources:** [SEP — Madhyamaka](https://plato.stanford.edu/entries/madhyamaka/); [SEP — Nāgārjuna](https://plato.stanford.edu/entries/nagarjuna/). The Madhyamaka entry explicitly distinguishes emptiness of inherent nature from nihilism and discusses the two-truths framework.

### 5.5 Classical Utilitarianism

**Scope:** classical utilitarianism associated especially with Bentham and Mill; do not silently include every later consequentialist theory.

| Construct | Code / position form | Evidence note |
|---|---|---|
| Agency | U / not_determined | Utilitarianism as a normative ethical theory does not itself determine a view on free will and causal determinism. |
| Self | U / not_determined | The ethical theory does not itself determine a metaphysical theory of personal selfhood. |
| Epistemic justification | U / not_determined | The reviewed sources establish the normative ethical theory, not a shared school-level account of whether substantive knowledge can be justified independently of sensory experience. Do not infer an epistemology from utilitarianism's use of argument. |
| Ethical conflict priority | D / endpoint_A | Right action and policy are evaluated by their consequences and the good produced; this is the defining consequentialist commitment. |
| Moral scope | D / endpoint_A | The good is assessed impartially: each person's welfare counts, rather than giving one's own welfare greater weight simply because it is one's own. |

**Starting sources:** [SEP — The History of Utilitarianism](https://plato.stanford.edu/entries/utilitarianism-history/); [SEP — Consequentialism](https://plato.stanford.edu/entries/consequentialism/).

## 6. What this batch establishes — and does not

- The rubric can represent direct, qualified and unknown evidence without forcing every profile to answer every construct.
- The same construct can produce different evidence statuses for a thinker and a whole tradition; those scopes must remain separate.
- The most informative contrasts in this small sample are Hume / Stoicism on agency, Nāgārjuna / Madhyamaka on selfhood, Mohism / classical utilitarianism on consequentialist ethics, and Confucius / Mohism / Stoicism / utilitarianism on moral scope.
- The ethical-conflict construct has substantial missingness because virtue ethics and many traditions do not directly answer the specific conflict question. Do not infer a position from general concern for welfare.
- The epistemic-justification axis is often qualified because traditions use multiple knowledge sources. It may be more informative to retain source-specific tags alongside the compact display axis.
- The sample is deliberately narrow and Western / Mediterranean / Chinese / Indian / Arabic-Islamic weighted. It does not demonstrate global coverage.

This batch is suitable as an initial entertainment-oriented catalog prototype. It is not evidence of psychometric validity, historical consensus, inter-rater reliability, or match accuracy. No numeric vectors, scores, rankings, user questions or matching implementation are created.

## 6.1 Source and construct audit — 2026-12-19

A source-focused review found four places where the first draft inferred more than the cited material established:

- **Confucius / epistemic justification:** changed Q to U. Learning, reflection and moral cultivation do not directly answer the project's narrow a priori-versus-experience-dependent justification question.
- **Mohism / ethical conflict priority:** changed D to Q, retaining a qualified outcome-priority reading. The SEP describes Mohist ethics as a loose form of consequentialism and explains its benefit standard, but the specific modern conflict between aggregate outcomes and rights/duties is not directly formulated across the layered corpus.
- **Madhyamaka / moral scope:** changed Q to U. Compassion and bodhisattva ideals do not, without further evidence, settle impartial versus relationship-sensitive obligations across a diverse tradition.
- **Classical Utilitarianism / epistemic justification:** changed Q to U. The sources reviewed establish a normative ethical theory, not a shared school-level epistemology.

The Advaita epistemology note was narrowed: scriptural authority is central to Śaṅkara's non-dual teaching; reasoning supports interpretation and defence, rather than independently proving non-duality. The Ibn Sīnā source list was corrected to use verifiable entries on his metaphysics, causation and philosophical anthropology, plus specialist work on the Flying Man argument.

This is a focused desk review, not a complete cell-by-cell primary-text audit. The remaining Q and D labels are provisional qualitative judgments. Before any numeric profile vectors are created, each scored cell still needs a traceable passage-level source and a separate coverage review.

## 7. Next small step

Use this batch to test the profile-record format and inspect whether the explanations are understandable. Fix obvious source or construct problems as they arise. Only then select a second small batch; do not expand the catalog automatically toward a quota.

## 8. Bibliography and provenance

This is a starting bibliography, not an exhaustive bibliography. The linked Stanford Encyclopedia of Philosophy entries synthesize specialist scholarship and point to further literature. Primary texts and more specialized secondary sources should be added to individual records as the catalog expands.

- [Aristotle — Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/aristotle/)
- [Aristotle's Psychology — Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/aristotle-psychology/)
- [Aristotle's Ethics — Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/aristotle-ethics/)
- [David Hume — Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/hume/)
- [Hume on Free Will — Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/hume-freewill/)
- [Hume's Moral Philosophy — Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/hume-moral/)
- [Confucius — Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/confucius/)
- [Nāgārjuna — Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/nagarjuna/)
- [The Theory of Two Truths in India — Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/twotruths-india/)
- [Causation in Arabic and Islamic Thought — Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/arabic-islamic-causation/)
- [Avicenna (Ibn Sina) — Internet Encyclopedia of Philosophy](https://iep.utm.edu/avicenna-ibn-sina/)
- [Ibn Sīnā's Metaphysics — Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/ibn-sina-metaphysics/)
- [Stoicism — Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/stoicism/)
- [Free Will — Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/freewill/)
- [Mohism — Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/mohism/)
- [Mohist Canons — Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/mohist-canons/)
- [Śaṅkara — Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/shankara/)
- [Madhyamaka — Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/madhyamaka/)
- [The History of Utilitarianism — Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/utilitarianism-history/)
- [Consequentialism — Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/consequentialism/)
