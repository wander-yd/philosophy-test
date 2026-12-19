# Decisions

One dated line per settled choice. Later entries may explicitly revise or reopen earlier choices; do not silently erase decision history. Proposals that remain unconfirmed belong in [HANDOVER.md](HANDOVER.md) under "Still provisional".

## Product direction

- 2026-12-19: Build the philosophy test first; the aesthetics test follows later with the same engine and new data files.
- 2026-12-19: Reimplement the general multi-axis method from scratch. Nothing is copied from 12 Axes; all project content, weights and thresholds are original.
- 2026-12-19: Keep the design in the repository (`docs/DESIGN.md`, with a Traditional Chinese copy). Claude Docs copies are reading copies only.
- 2026-12-19: Product purpose: match users to philosophical schools and thinkers; self-exploration is a supporting purpose.
- 2026-12-19: Philosophical positions are the primary subject; thinking approach is secondary and must not distort the main matches.
- 2026-12-19: Results combine independent school and thinker matches with a multidimensional philosophical profile.
- 2026-12-19: Global traditions are the target, subject to reliable scholarship and qualified review; a clearly labelled Western-first release is the fallback if broader coverage cannot meet that bar.
- 2026-12-19: Aim for 20–30 school/tradition profiles without forcing a quota.
- 2026-12-19: Include religious philosophy based on philosophical content and arguments, not user religious identity.

## Construct design decisions

- 2026-12-19: The core quiz should remain compact and exploratory. Aim for roughly 10–12 broad, useful dimensions, not a fixed quota. Prefer profile labels, explanations and evidence notes for nuance; create additional scores only when the sub-constructs are independently meaningful and materially improve school/thinker matching. Do not force false bipolar scales.
- 2026-12-19: Narrow the original Substantial Self ↔ No-self / Constructed Self axis to the question of whether a permanent, independent self exists. Personal identity over time and social/psychological construction are not combined with it or automatically added as separate V1 dimensions.
- 2026-12-19: Retain the Consequences ↔ Duties axis only as a narrow conflict-priority construct: when outcomes and duties conflict, which consideration has priority. It does not purport to represent all normative ethics; virtue ethics, care ethics and contractualism belong in profile descriptions/evidence notes rather than being forced onto this axis.
- 2026-12-19: Separate the original Universal Morality ↔ Relative Morality label into moral universality/scope and moral objectivity/framework-relativity. Retain universality/scope for V1; defer metaethical objectivity/framework-relativity unless later shown to materially distinguish the selected profiles.
- 2026-12-19: Rename and narrow Individual First ↔ Community First to Individual Autonomy ↔ Common Good. Measure priority between individual autonomy/rights and common-good claims when collective decisions create a genuine conflict; do not infer a complete political identity.
- 2026-12-19: Retain philosophical optimism ↔ pessimism as a core philosophical-position construct, scoped to the overall value/condition of the world and human existence. Do not measure personality temperament, mood or general expectations about future events.
- 2026-12-19: Replace Order/Structure ↔ Flux/Chaos with Substance ↔ Process, measuring whether enduring entities or processes/becoming are more ontologically fundamental. This is not a preference for social order versus disorder.
- 2026-12-19: **Reopened under the compact-dimension rule:** the earlier approval to split Determinism ↔ Free Will into two scores is now provisional. First test whether one broad agency construct plus profile labels for compatibilist, libertarian and hard-determinist positions can support useful matching. Retain two scores only if they add independently useful matching information.
- 2026-12-19: **Reopened under the compact-dimension rule:** the earlier approval to split Meaning Found ↔ Meaning Created into objective value and subjective engagement scores is now provisional. First test whether one broad meaning construct plus subjectivist, objectivist and hybrid profile labels can support useful matching. Retain two scores only if they add independently useful matching information.
- 2026-12-19: Retain one broad reality dimension, “Physical Fundamentality ↔ Mental Fundamentality”; do not split into separate physical and mental scores. Represent dualism, neutral monism, panpsychism and forms of idealism through profile labels/explanations. Do not force both/neither views into a misleading midpoint; consider a categorical/branching response or not-applicable marker if required.


- 2026-12-19: For Axis 9, use **Individual Rights ↔ Collective Welfare** as the short poster label. Keep the precise internal construct definition: when individual rights and collective welfare genuinely conflict, which should take priority.
- 2026-12-19: For Axis 10, use **Meaning Discovered ↔ Meaning Created** as the short poster label. Keep the precise internal construct definition grounded in objective value versus subjective commitment, while allowing hybrid positions.
- 2026-12-19: Retain Axes 2 (Substance ↔ Process), 3 (Compatibilism ↔ Incompatibilism), and 5 (A priori ↔ Experience-dependent justification) provisionally for the next matching and coverage tests; this is not final approval for scored inclusion.

- 2026-12-19: Clarify product positioning: the philosophy quiz is for fun and philosophical exploration, not a validated psychometric instrument. Evidence-led sourcing and transparent uncertainty remain quality goals, but human specialist review is optional and is not a release blocker. Global coverage may grow in small source-backed batches without a specialist-review prerequisite.
