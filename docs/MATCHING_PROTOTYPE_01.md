# Matching Prototype 01 — Categorical Baseline

**Status:** test-only prototype; not production scoring or an approved final algorithm  
**Date:** 2026-12-19  
**Inputs:** the existing 10 profile records × 5 existing constructs in `PROFILE_CATALOG_BATCH_01.md`

## Purpose

Test whether the current evidence-coded catalog can produce a transparent exploratory shortlist without inventing numeric profile vectors.

## Reuse map

- **Reuse:** the existing D/Q/U evidence codes, position-form notes, five construct definitions and ten profiles.
- **Adapt:** explicit endpoint and non-linear position forms into categorical tokens for a test fixture only.
- **Test before adopting:** a simple exact-agreement baseline with a minimum of two comparable constructs.
- **Build:** only a small pure matching function and tests. No UI, framework, dependency, database, analytics or deployment.

## Prototype rules

1. User answers are categorical: `A`, `B`, `mixed`, `third`, or `skip`.
2. A profile cell is comparable only when its evidence status is D or Q and its position is explicit.
3. U and unresolved `contested_readings` are excluded. They are never converted to a midpoint.
4. D and Q are both eligible position evidence, but are reported separately. Q is not treated as a midpoint or as equally certain.
5. A profile needs at least two comparable constructs to enter the shortlist. This is a temporary anti-single-signal guardrail, not a validated threshold.
6. The displayed agreement rate is the fraction of comparable categorical positions that agree. It is not probability, confidence, psychometric validity or a claim of historical certainty.
7. Results retain the exact compared constructs and each cell's D/Q status for inspection.

## Test cases

Run with Node's built-in test runner (no dependencies):

```bash
node --test prototype/matcher.test.mjs
```

Tests cover catalog size, exclusion of U/contested cells, direct evidence, separate D/Q reporting, skipped answers, minimum coverage and invalid inputs.

## Virtual-user smoke tests

The following are synthetic answer patterns, not real participant data:

| Virtual pattern | Top exploratory result | Agreement | Comparable cells | D / Q |
|---|---|---:|---:|---:|
| Hume-like agency + no-substantial-self | David Hume | 100% | 3 | 1 / 2 |
| Outcome-priority + relationship-sensitive moral scope | Mohism | 100% | 2 | 0 / 2 |
| Consequences + impartial moral scope | Classical Utilitarianism | 100% | 2 | 2 / 0 |
| Non-linear self + third-position epistemology | Nāgārjuna | 50% | 2 | 1 / 1 |

These examples show that the baseline can distinguish some supplied patterns, but the small catalog and low coverage make ties and weakly supported matches common. The Mohism example is especially provisional because both compared cells are Q.

## Observed limitations

- Many profiles have fewer than two explicit comparable cells; they cannot be ranked for many answer patterns.
- Several qualified positions are broad `mixed_or_hybrid` labels, which are coarse and can create ties.
- Exact agreement does not express distance between nearby positions or distinguish different kinds of hybrid views.
- The five constructs are only a subset of the candidate axis system; this is not the final quiz.
- The 10-profile sample is too small and uneven to validate ranking quality.

## Decision

**Keep this as a baseline only. Do not adopt it as the production matcher yet.** It demonstrates the minimum data contract and exposes the next real bottleneck: the catalog needs clearer, source-backed position labels and broader comparable coverage before a more elaborate scoring formula is justified.

No question bank, numeric vectors, weighted scoring, matching weights, UI, app framework, deployment or new profile batch was created.
