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

The answer-flow tests cover construct coverage/order, bilingual prompt fields, answer normalization, deliberate skips, invalid input, local module loading and the page’s non-validation/privacy wording. The matcher’s original seven tests remain unchanged.

The answer normalization and matcher behavior were exercised in a local Node test run (14 checks passed on a local reconstruction of the branch source). The committed suite defines one additional static HTML check that was not included in that local run. The environment could not clone the remote branch, so this was not an execution of the exact GitHub checkout. The committed HTML module script was syntax-parsed, and static inspection confirmed that it imports only local modules and contains no remote-request or persistent-storage APIs. A real browser/phone usability review has not been performed in this environment. Passing unit tests verifies code paths and data structure, not question comprehension, match accuracy, philosophical coverage or psychometric validity.

## Limitations and stopping point

This is a local interaction prototype, not the final quiz:
- one exploratory prompt per construct is not enough for stable measurement;
- no item bank, conditional follow-up, axis score, question randomization, profile expansion or calibration was added;
- the existing ten-profile catalog is sparse, so many answers may produce few or no matches;
- exact categorical agreement is a transparent baseline, not a validated matching method;
- profile records remain provisional and evidence coverage differs by construct.

**Decision:** use this only to test whether the interaction and result explanations are understandable. Do not promote it to production or expand the scoring method based on these software tests alone.
