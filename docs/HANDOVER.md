# Handover for the next assistant

Status date: 2026-12-19. The repository copy is the source of truth; any chat or Claude Docs copy of the design is a reading copy.

## In one paragraph

The philosophy test is designed but not built. The repository holds a README, the design in English and Traditional Chinese, and these agent files. There is no application code, no dependency file and no deployment. The next piece of work is build step 1 (project setup), and it needs the owner's "go".

## What exists

| File | What it is |
|---|---|
| `README.md` | One-paragraph description and links |
| `docs/DESIGN.md` | The design and the eight build steps (English) |
| `docs/DESIGN.zh-TW.md` | The same design in Traditional Chinese |
| `AGENTS.md` | Rules and code map for assistants |
| `docs/decisions.md` | Settled decisions, dated |
| `docs/progress.md` | Open work, one line each |

## Settled

See `docs/decisions.md`. In short: philosophy first, aesthetics later on the same engine; independent reimplementation with no content from 12 Axes; the design lives in this repository.

## Proposed in the design, not yet confirmed by the owner

Treat these as the working plan, and ask only if a step needs one of them to change.

- 12 axes, each a spectrum with two named poles (listed in `docs/DESIGN.md`).
- A bank of 96 statements, 8 per axis, 4 per pole. Versions: Quick 24, Standard 48, Deep 96.
- Five-point answer scale counted as -2, -1, 0, +1, +2. Axis score = 50 + 50 times the weighted mean of signed answers.
- Matching by four measures (closeness, direction, intensity, outlier), blended with equal starting weights of 0.25.
- About 20 schools and 20 thinkers as profiles, with vectors set by us.
- Static site, all scoring in the browser, share link in the URL fragment.

## Open: needs the owner

| Question | Recommendation | Blocks |
|---|---|---|
| Language: bilingual at launch, or Traditional Chinese first | Decide before step 2; bilingual doubles writing and proofreading | Step 2 |
| Site name | None yet | Step 8 |
| License for our own code | MIT | Step 1 (the `LICENSE` file) |
| Stack | Vite, React and TypeScript, deployed as a static site on Vercel | Step 1 |
| Whether to confirm the design as written | Ask once after the questions above | Everything |

## Next action

Build step 1: project setup. Post this plan first and wait for "go".

| Step | Model tier and effort | Notes |
|---|---|---|
| 1. Project setup | T2 default, medium (Sonnet 5.5) | Mechanical scaffolding. Done when `npm run dev` shows an empty page and a Vercel preview works. Add `LICENSE` only after the owner decides. |
| 2. Write the data | T3 strong, high (Opus 5.5) | Content design: 96 statements in two languages and about 40 vectors. Needs the language decision. |
| 3. Engine | T2 high | Pure functions with tests; write the test list in `docs/DESIGN.md` (Testing) first. |
| 4. Quiz screens | T2 high | Steps 3 and 4 can run in parallel. |
| 5. Result page | T2 high | Same page must come from a share link. |
| 6. Share card | T3 high for the riskiest part | PNG export on iOS Safari. Check the library license first. |
| 7. Pilot and calibrate | The owner runs it; T2 medium for edits | 10 to 15 people. |
| 8. Launch | T2 medium | Privacy line and README credits in place. |

Tiers follow the owner's table: a bug that fails twice moves up one tier; the thread that writes a PR merges it.

## Risks and things easy to get wrong

- Axes 6 (skepticism and conviction) and 11 (optimism and pessimism) may not be true opposites. The pilot decides; an axis that fails is split into two scales.
- Axes 7, 8 and 9 overlap. Keep their statements about distinct claims.
- Profile vectors are interpretation. Do not present them as scholarly fact.
- Do not look at 12 Axes' code or data to "check" ours. If a number feels familiar, change it.
- The share-card image library is not chosen. Check its license before adding it.
- `docs/DESIGN.md` uses LaTeX and a Mermaid diagram. GitHub renders both; other viewers may not.

## Resume checklist

1. Read `AGENTS.md`, this file, `docs/decisions.md` and `docs/progress.md`.
2. Run `git log --oneline` and compare it with `docs/progress.md`. Do not trust a status line over the repository.
3. If a start or a PR may already exist, check before retrying an action that might have happened.
4. Post the plan for the next step with model tier and effort, then wait for "go".
5. After the work, update only your own line in `docs/progress.md` in the same PR, and add any settled choice to `docs/decisions.md` with a date.
