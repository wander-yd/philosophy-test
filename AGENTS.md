# Philosophy test: guide for AI assistants

A free, anonymous quiz that builds a multidimensional philosophical profile and matches a person to the schools and thinkers their answers resemble. The current target is roughly 10–12 useful display axes; the final count remains subject to construct and coverage review. It runs entirely in the browser (static site, no server, no database). The live code is this repository. It currently holds the design plus a test-only categorical matcher and local browser answer-flow prototype under `prototype/`; there is still no production app, dependency file or deployment. Nothing here is legacy.

The owner writes in English and Chinese and decides what gets built. Reply in the language he writes in. His general working rules are in his private kit (`portable-ai-brain/maintenance/working-rules.md`); this file adds what is specific to this repository and wins where they differ. This repository is public, so everything an assistant needs is written here or in `docs/`.

Start every session with [docs/HANDOVER.md](docs/HANDOVER.md): it says where the work stands, what is settled, what is open, and what the next step is.

## Before planning a new feature

Read `docs/HANDOVER.md`, `docs/decisions.md`, the current relevant specification/review, and then `docs/DESIGN.md` (architecture section first). `DESIGN.md` is an earlier draft: newer owner decisions and reviewed specifications govern where it conflicts (including axis count, quiz lengths, scoring and matching). If a genuine product decision remains unresolved, explain the conflict and ask only about that decision.

## Mandatory reuse-first workflow

Before proposing or building a new feature, subsystem, scoring method, data pipeline, or architecture:

1. **Inspect this repository first:** read the current handover, decisions, design, existing implementation, tests, and progress. Do not assume an old plan is still current.
2. **Search for existing solutions:** identify mature projects or established methods that already address the requirement.
3. **Inspect the real thing:** read its source, documentation, tests, limitations, and licence/permission terms. Summaries and memory are not sufficient evidence.
4. **Map fit:** classify each relevant component as **Reuse**, **Adapt**, **Test before adopting**, or **Build only for a demonstrated gap**.
5. **Test before expanding:** define a small baseline and concrete pass/fail cases. Compare the candidate approach against the simplest adequate alternative before adding complexity.
6. **Build only for evidence-backed gaps:** do not create a parallel architecture, duplicate audit, new abstraction, or extra score merely because it is possible.
7. **Record verified deviations:** document what was reused, adapted, rejected, and why. Update this guide/handover so a new session does not restart the same investigation.

For the 12 Axes reference specifically: inspect `RomanCypherpunk/12axes` as a read-only design reference. Its repository licence is restrictive, not an open-source reuse licence. Do not copy its code, questions, wording, profiles, vectors, archetypes, scoring/matching implementation, weights, thresholds, calibration, assets, or API. Reimplement independently from this project's own requirements; if a proposed reuse might go beyond abstract design ideas, stop and obtain permission/legal review. Do not describe its tests as passing unless CI or execution evidence has been checked.

**Required output for substantial design work:** a short reuse map, the test used to decide fit, and an explicit reason for every new component. This workflow is mandatory; the owner should not need to remind the assistant.

## Rules, and why

1. **Plan first, wait for "go".** Post a short step-by-step plan that names the model tier and effort for each step. "Don't do yet" means discuss only. *Why: he wants to see each step before deciding.*
2. **Bugs: failing test first.** *Why: so the bug cannot come back.*
3. **Green checks and a review before merge.** Type check, unit tests and build must pass, and the review findings must be fixed.
4. **One concern per PR; small fixes batched.** Docs-only PRs never bump the version.
5. **Do not ask implementation details.** Decide, document, and log deviations in `docs/decisions.md`. Ask only about choices that change how people use the quiz, or about data loss or a big change of direction.
6. **Every screen works on desktop and on a phone in portrait.** Touch targets at least 44 px.
7. **Original content and implementation only.** The 12 Axes repository (`RomanCypherpunk/12axes`) is not open source and its licence is restrictive. Treat it as a read-only research reference. Do not copy or adapt its code, questions, wording, profiles, vectors, archetypes, scoring/matching implementation, weights, thresholds, calibration, assets or API. Use only independently expressed high-level design ideas; if a proposed reuse may go beyond that, stop and obtain permission/legal review. All quiz lengths, item counts and matching choices remain provisional until the current project documents and tests settle them.
8. **Third-party code needs a reuse license** (MIT, Apache 2.0, CC0). Keep its copyright notice and license text, and list it in the README. Check a library's license before adding it.
9. **Privacy by design.** Answers never leave the browser. No analytics or network request may carry answers. A share link holds only the version and the 12 scores, in the URL fragment.
10. **Framing.** Results say which traditions the answers resemble, never "you are". Profile vectors are our interpretation and the site says so.
11. **Every statement exists in English and Traditional Chinese**, and a second person reads both before it ships.
12. **No portraits of real people.** Use typographic cards or abstract glyphs made for this project.
13. **Do not mark a task done from memory.** Check the repository, `git log` and `docs/progress.md` first.
14. **Do not reopen a settled decision** unless the owner asks. Record new ones in `docs/decisions.md` with a date.

## Commands

These exist after build step 1 (project setup). Until then the repository has documents only.

| Task | Command |
|---|---|
| Install | `npm ci` |
| Type check | `npx tsc --noEmit` |
| Unit tests | `npm test` |
| Build | `npm run build` |
| Dev server | `npm run dev` |

## Code map

Planned layout (see `docs/DESIGN.md`, Architecture):

| Folder | Owns |
|---|---|
| `src/data/` | `axes.json`, `questions.json`, `profiles.json`. Data only, no code. |
| `src/engine/` | Planned production pure functions: subset picking, axis scoring and a transparent baseline matcher. Add other measures only if prewritten tests show distinct improvement. |
| `prototype/` | Test-only matcher, Node built-in tests, and local browser answer-flow prototype. Not production architecture or deployment. |
| `src/ui/` | Quiz screens, result page, radar chart, share card. |
| `src/lib/` | Share-link encoding (`url.ts`) and translations (`i18n.ts`). |

The engine must not import anything from `src/ui/`, so the aesthetics test can reuse it and only swap `src/data/`.

## Do not

- Skip, disable or delete a test to get green.
- Add a license file, a site name or a new dependency the owner has not decided on.
- Rewrite or force-push `main`.
- Start work the owner has not said go to.
