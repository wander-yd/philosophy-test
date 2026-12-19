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

The committed suite declares 15 Node tests (7 matcher + 8 answer-flow). **14/15 were run in Node and passed** against the exact branch copies of `matcher.mjs`, `matcher.test.mjs`, `answer-flow.mjs` and `answer-flow.test.mjs`. The one excluded Node test reads the HTML file from disk; a direct checkout was unavailable because this shell could not resolve GitHub for cloning.

The omitted test's underlying assertions were checked separately against the exact HTML returned by the GitHub branch: it contains a module script, imports only the two local modules, includes the prototype / privacy disclaimers, and contains no remote URL. The page module script was also syntax-parsed.

In addition, **8 simulated UI event-flow checks passed** using a lightweight mock DOM: complete five-answer flow and expected Hume shortlist, back-navigation answer retention, language changes during questions and results, review, restart, and all-skip no-match behavior.

These checks verify the exact branch logic, but the mock DOM is not a real browser. A Chromium visual / interaction run and phone-sized usability review remain outstanding. Passing software tests do not establish question comprehension, bilingual equivalence, match accuracy, philosophical coverage or psychometric validity.

## Limitations and stopping point

This is a local interaction prototype, not the final quiz:
- one exploratory prompt per construct is not enough for stable measurement;
- no item bank, conditional follow-up, axis score, question randomization, profile expansion or calibration was added;
- the existing ten-profile catalog is sparse, so many answers may produce few or no matches;
- exact categorical agreement is a transparent baseline, not a validated matching method;
- profile records remain provisional and evidence coverage differs by construct.

**Decision:** use this only to test whether the interaction and result explanations are understandable. Do not promote it to production or expand the scoring method based on these software tests alone.
