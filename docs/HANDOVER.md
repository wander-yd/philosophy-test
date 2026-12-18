# Handover for the next assistant

Status date: 2026-12-19. The repository copy is the source of truth; chat summaries are not authoritative.

## In one paragraph

The philosophy test is in the design phase and has no application code, dependency file, or deployment. PR #1 (agent handover) is already merged. Draft PR #2 contains a diagnostic methodology review and a research-backed design revision proposal. The next action is owner review of that proposal; do not start question writing or application implementation yet.

## What exists

| File | What it is |
|---|---|
| README.md | Project summary and links |
| docs/DESIGN.md | Original English design draft |
| docs/DESIGN.zh-TW.md | Original Traditional Chinese design draft |
| docs/METHODOLOGY_REVIEW.md | Diagnostic desk review of the original design |
| docs/DESIGN_REVISION.md | Research-backed proposal for revising the design; not owner-approved |
| AGENTS.md | Project-specific rules and code map |
| docs/decisions.md | Settled project choices |
| docs/progress.md | Current open work |

## Owner-confirmed product direction

These choices were explicitly confirmed in conversation on 2026-12-19:

- Core purpose: match users to philosophical schools and thinkers; exploration is secondary.
- Primary content: philosophical positions; thinking approach is secondary and should not distort the main matches.
- Results: independent school and thinker matches plus a multidimensional philosophy profile.
- Target scope: global philosophical traditions, provided reliable scholarship and qualified review are available; otherwise a Western-first first release is acceptable.
- Target scale: 20–30 school/tradition profiles, with no forced quota.
- Include religious philosophy on the basis of philosophical arguments and systems, not the user's religious identity.

The principle that a thinker may be matched independently of school membership is already part of the original design and does not need another owner decision.

## Still provisional

The following are design proposals, not confirmed implementation decisions:

- Axis 2 is approved as two independent dimensions: causal determinism and agency/free-will account. Compatibilism must be representable as a coherent combination.
- Axis 3 is approved as a narrower permanent/independent-self construct. Personal persistence and social/psychological construction are excluded from that axis and are not added as separate V1 dimensions.
- Axis 8 is approved as moral universality/scope for V1; metaethical objectivity/framework-relativity is deferred and is not bundled into the same axis.
- Axis 7 is approved only as a narrow conflict-priority construct: outcomes versus duties when they conflict. It is not a full map of normative ethics; virtue, care and contractualist approaches remain explicit in profile descriptions/evidence.
- Axis 9 is approved as “Individual Autonomy ↔ Common Good”, limited to priority between individual autonomy/rights and common-good claims in genuine collective-decision conflicts.
- Axis 10 is approved as two independent dimensions: objective value independent of personal attitudes, and subjective caring/engagement as constitutive of meaning. Cosmic purpose versus personal-life meaning is context, not a score on either axis.
- Axis 11 is approved as philosophical optimism/pessimism concerning the overall value/condition of the world and human existence, not personality, mood or future-expectation style.
- Axis 12 is approved as “Substance ↔ Process”, asking whether enduring entities or processes/becoming are more ontologically fundamental; it is not about social order versus chaos.
- Axis 10 is approved as two independent dimensions: objective value independent of personal attitudes, and subjective caring/engagement as constitutive of meaning. Cosmic purpose versus personal-life meaning is context, not a score on either axis.
- The remaining axis definitions and total number of dimensions are still under review; do not preserve 12 if the concepts do not support it.
- The final list and granularity of school/tradition and thinker profiles.
- The matching baseline and treatment of uncertain or missing profile evidence.
- The question bank, response options and bilingual review protocol.
- Launch language, site name, code licence and technical stack.

See docs/DESIGN_REVISION.md for the current recommendations and evidence. Do not turn a proposed recommendation into a settled decision until the owner accepts the design.

## Next action

Owner reviews [PR #2](https://github.com/wander-yd/philosophy-test/pull/2), especially docs/DESIGN_REVISION.md. The assistant should explain the proposal in small portions and ask only about choices that materially change product direction or how the user experiences the quiz. Researchable methods and reversible implementation details are the assistant's responsibility.

After the owner accepts or corrects the construct map:
1. Record accepted changes in docs/DESIGN.md and docs/DESIGN.zh-TW.md.
2. Record settled choices in docs/decisions.md with the date.
3. Build the source-backed profile shortlist and identify the specialist-review gaps.
4. Only then draft candidate questions and run cognitive/bilingual review.
5. Plan application setup separately; the present approval does not authorize code or deployment.

## Boundaries and risks

- The current design and revision are desk research, not empirical validation or specialist peer review.
- No actual question bank or profile vectors have been written or validated.
- No material from RomanCypherpunk/12axes may be copied or adapted. The project may independently use the general idea of multi-axis scoring and distance-based matching.
- Do not describe similarity scores as probabilities or philosophical identities.
- Do not treat unknown profile evidence as a neutral midpoint.
- Do not create a generic "Eastern", "African", or "Indigenous" profile as a substitute for tradition-specific research and qualified interpretation.
- Do not begin build step 1 until the design has been reviewed and implementation is separately authorized.

## Resume checklist

1. Read AGENTS.md, this file, docs/decisions.md, docs/progress.md and the current design proposal.
2. Check the live PR and current branch before making changes; do not trust stale chat status.
3. Post a short plan and wait for "go" before any new work outside an already approved bounded scope.
4. Do not ask implementation-detail questions. Research, decide reversible details and document them.
5. Do not claim that specialist review, empirical validation, build, or deployment happened unless repository evidence proves it.
