# Answer Flow Prototype 01

**Status:** local browser prototype; exploratory only  
**Date:** 2026-12-19  
**Branch:** `prototype/answer-flow-01`  
**Base:** `prototype/matching-baseline`

## Goal

Check whether a person can answer the five existing philosophical constructs and receive an understandable shortlist from the existing categorical matcher.

## Reuse map

- **Reuse:** `prototype/matcher.mjs`, the ten existing evidence-coded profiles, and the five construct definitions.
- **Adapt:** expose the matcher’s existing answer tokens through a one-question-at-a-time browser flow; add short original bilingual prompt text and endpoint explanations.
- **Do not change:** profile positions, D/Q/U evidence codes, the two-comparable-construct minimum, or the matcher formula.
- **Build:** one dependency-free HTML page and a small data/normalization module. No app framework, package manifest, server, database, analytics or deployment.

## Answer flow

Each of the five existing constructs is shown once, in this order:

1. Compatibilism ↔ Incompatibilism.
2. Permanent independent self ↔ No permanent independent self.
3. A priori justification ↔ Experience-dependent justification.
4. Consequences ↔ Duties / constraints.
5. Universal / impartial ↔ Role- / relationship-sensitive moral scope.

For each, the user chooses A, B, mixed / depends, neither / another position, or skip. The endpoint descriptions are construct-specific. In particular:
- the agency question asks whether freedom/responsibility can coexist with determinism; it does not ask whether determinism is true;
- the self question is metaphysical and does not deny ordinary personhood;
- the epistemic question concerns dependence of justification on sensory/empirical experience;
- the ethics question applies only to a genuine conflict between outcomes and duties/rights/constraints;
- the moral-scope question distinguishes impartial obligations from legitimate role/relationship-sensitive duties without equating the latter with relativism.

English and Traditional Chinese are both available. The wording is prototype copy, not a cognitively interviewed or independently bilingual-reviewed question bank.

## Result display

- The page calls the existing `matchProfiles` function with the user’s categorical answers.
- It shows up to five profiles, agreement count against comparable constructs, direct (D) and qualified (Q) evidence counts, and the exact construct-level comparisons.
- Unknown and unresolved contested cells remain excluded. Profiles with fewer than two comparable constructs remain excluded.
- The UI does not present the agreement rate as probability or confidence. The baseline has no minimum-agreement threshold, so a profile with zero agreements can still appear if it has enough comparable cells; the result page explicitly warns that the list is only relative to this sparse catalog.
- Answers remain in page memory only. There is no local storage, analytics, network request, or server-side processing.

## Run locally

From the repository root:

```bash
python -m http.server 8000
```

Open `http://localhost:8000/prototype/answer-flow.html` in a browser. Stop the server with Ctrl+C.

Run the tests:

```bash
node --test prototype/matcher.test.mjs prototype/answer-flow.test.mjs
```

## Verification

The committed source currently declares 15 Node tests: 7 for the matcher and 8 for the answer flow. The exact `node --test` suite was **not** run against a direct checkout in this environment: the shell could not resolve GitHub for cloning, and no GitHub Actions run was available for this branch.

Instead, the exact source files returned by the GitHub branch were evaluated directly:
- 19 source-level assertions passed, covering construct coverage, bilingual copy fields, answer normalization and validation, representative matching output, all-skip behavior, page controls, local imports, and absence of network / persistent-storage APIs.
- 8 simulated UI event-flow checks passed using a lightweight mock DOM: complete answer flow, expected Hume shortlist, back-navigation answer retention, language changes during questions and results, review, restart, and all-skip no-match behavior.
- The page's actual module script was syntax-parsed.

These checks cover the exact branch source but do not replace the committed Node test runner or a real browser. A Chromium visual / interaction run and phone-sized usability review have not been performed. Passing source assertions and event simulation do not establish question comprehension, bilingual equivalence, match accuracy, philosophical coverage or psychometric validity.

## Limitations and stopping point

This is a local interaction prototype, not the final quiz:
- one exploratory prompt per construct is not enough for stable measurement;
- no item bank, conditional follow-up, axis score, question randomization, profile expansion or calibration was added;
- the existing ten-profile catalog is sparse, so many answers may produce few or no matches;
- exact categorical agreement is a transparent baseline, not a validated matching method;
- profile records remain provisional and evidence coverage differs by construct.

**Decision:** use this only to test whether the interaction and result explanations are understandable. Do not promote it to production or expand the scoring method based on these software tests alone.
