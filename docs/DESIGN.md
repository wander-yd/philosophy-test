# Philosophy test: design and build steps

Design date: 2026-12-19 ・ [繁體中文版](DESIGN.zh-TW.md)

## Goal, scope and ground rules

The philosophy test is a free, anonymous quiz that places a person on 12 philosophy axes and matches them to the schools and thinkers their answers resemble. The code lives in [wander-yd/philosophy-test](https://github.com/wander-yd/philosophy-test) and runs entirely in the browser: no server, no database, no account.

- **Output:** 12 axis scores (0 to 100), the top 3 matching schools, the closest thinker, the most different school, and a shareable result card.
- **Framing:** philosophy has no right answers, so the result says "which traditions your answers resemble", never "what you are".
- **Versions:** a quick and a standard length from one shared question bank (see Question design).
- **First release:** philosophy only. The aesthetics test reuses the same engine with new data files.

**Ground rules**

- All content is original: axes, questions, profile vectors, weights, thresholds, texts and visuals are written for this project.
- Nothing is copied from 12 Axes, whose license forbids copying, adapting or using its API. Only the general method (multi-axis scores, distance-based matching) is reused, and that method is not protected.
- Any third-party code we add must carry a license that allows reuse (MIT, Apache 2.0, CC0); keep its copyright notice and license text, and note it in the README.
- No personal data is collected. Answers stay in the browser; a share link carries only the 12 scores.

## The 12 axes

Each axis is a spectrum between two poles; 100 means fully Pole A, 0 fully Pole B, 50 the center. Names carry a Traditional Chinese gloss for the bilingual UI.

| # | Area | Pole A | Pole B |
| --- | --- | --- | --- |
| 1 | Reality | Materialism (物質論) | Idealism (唯心論) |
| 2 | Agency | Determinism (決定論) | Free will (自由意志) |
| 3 | Self | Substantial self (實體自我) | No-self, a constructed self (無我) |
| 4 | Knowledge | Rationalism (理性主義) | Empiricism (經驗主義) |
| 5 | Truth | Realism (實在論) | Constructivism (建構論) |
| 6 | Certainty | Skepticism (懷疑論) | Conviction (確信) |
| 7 | Ethics: ground | Consequences (結果論) | Duties and rules (義務論) |
| 8 | Ethics: scope | Universal morality (普世道德) | Relative morality (相對道德) |
| 9 | Ethics: focus | Individual first (個人優先) | Community first (共同體優先) |
| 10 | Meaning | Found in the world (客觀意義) | Created by us (自創意義) |
| 11 | Outlook | Optimism (樂觀) | Pessimism (悲觀) |
| 12 | Order | Order and structure (秩序) | Flux and chaos (流變) |

**Design checks before the questions are written**

- Some axes may not be true opposites. Skepticism and conviction (6), or optimism and pessimism (11), can both be high in one person. The pilot (see Testing) tests this, and an axis that fails is split into two independent scales instead of forcing one line.
- Axes 7, 8 and 9 touch each other. Keep their questions about distinct claims, and check their correlation in the pilot.
- Each axis needs plain-language questions that do not require knowing the pole names.

## Question design

The bank holds 96 statements, 8 per axis, split evenly between the two poles. A quiz draws a balanced subset from it, so every length uses the same data.

| Version | Questions | Per axis | Use |
| --- | --- | --- | --- |
| Quick | 24 | 2 | A first look; scores are rough |
| Standard | 48 | 4 | The default |
| Deep | 96 | 8 | The whole bank; most stable scores |

**Answer scale.** Five choices: strongly disagree, disagree, unsure, agree, strongly agree. They count as -2, -1, 0, +1, +2, so "unsure" never moves a score.

**Writing rules**

- Each statement is one claim, in everyday words, with no school or philosopher names.
- Half the statements support Pole A and half Pole B on every axis, so agreeing with everything lands near the center.
- Statements describe beliefs about life, not political parties or current events.
- Each statement has one primary axis; a small secondary weight is allowed only when a statement truly touches two.
- Write each statement in English and Traditional Chinese together, and have someone else read both before it ships.

**Data shape** (`src/data/questions.json`, one entry per statement):

```json
{
  "id": "q-014",
  "axis": "agency",
  "supports": "A",
  "weight": 1,
  "text": { "en": "...", "zh": "..." }
}
```

**Picking a subset.** Take the same number of statements from each axis, alternate Pole A and Pole B, and keep the order fixed per version so results are comparable.

## Scoring and matching

Each axis score is a weighted average of signed answers, and each profile is matched by a blend of four similarity measures whose weights we set ourselves.

**Axis score.** For an axis with answered items i, let a_i be the answer (-2 to +2), s_i be +1 if agreeing supports Pole A and -1 if it supports Pole B, and w_i the item weight.

$$
r = \frac{\sum_i w_i \, s_i \, a_i}{2 \sum_i w_i}, \qquad \text{score} = 50 + 50\,r
$$

A score of 100 means every item pointed to Pole A, 0 means every item pointed to Pole B, and 50 is balanced. The 12 scores form the user vector u.

**Strength labels.** The distance of a score from 50 maps to four labels (balanced, leaning, strong, very strong). The cut points are chosen from pilot data, not fixed in advance.

**Matching.** Every school and thinker has a profile vector p with 12 values from 0 to 100. Four measures compare u and p; each runs from 0 to 1, higher meaning more alike.

| Measure | What it catches | Idea |
| --- | --- | --- |
| Closeness | Overall gap | One minus the mean absolute gap over the 12 axes, scaled by 100 |
| Direction | Same lean | Cosine of the two vectors measured from the center (50), rescaled to 0 to 1 |
| Intensity | Same strength | One minus the gap between the two mean distances from center, scaled by 50 |
| Outlier | One big miss | One minus the largest single-axis gap, scaled by 100 |

$$
S = w_C\,C + w_D\,D + w_I\,I + w_O\,O, \qquad w_C + w_D + w_I + w_O = 1
$$

We start with equal weights of 0.25 each and tune them in the pilot until the results feel right and every profile matches itself first. Intensity stops a mild person from matching an extreme profile that merely leans the same way.

**What the user sees.** Top 3 schools by S, the single closest thinker, the lowest-S school as "furthest from you", and a confidence note based on the gap between the first and second place. Schools and thinkers are matched separately, so one list cannot crowd out the other.

## Result profiles

There are two profile sets, matched independently: about 20 schools and about 20 thinkers. Each profile is one entry in `src/data/profiles.json` with a 12-value vector, a name in both languages, a short original description, and 3 suggested books.

| Schools (first pass) | Thinkers (first pass) |
| --- | --- |
| Stoicism, Epicureanism, Pyrrhonian skepticism | Plato, Aristotle, Epicurus |
| Platonism, Aristotelian virtue ethics | Confucius, Mencius, Laozi, Zhuangzi |
| Confucianism, Daoism, Buddhism | Descartes, Spinoza, Hume |
| Rationalism, Empiricism | Kant, Mill, Schopenhauer |
| Kantian ethics, Utilitarianism | Kierkegaard, Nietzsche |
| Existentialism, Absurdism | Sartre, Camus, Beauvoir |
| Pragmatism, Phenomenology | Wittgenstein, Russell |
| Logical positivism, Postmodernism, Nihilism | Nagarjuna, Wang Yangming |

The list is a starting point; add or drop entries after the pilot.

**How vectors are set**

1. Read each tradition's own central claims and place it on each axis in our own judgment, on the 0 to 100 scale.
2. Mark axes where a tradition has no clear position as 50 with low confidence, instead of inventing a lean.
3. Have a second person set the same vectors independently, then reconcile the differences.
4. Show on the site that vectors are our interpretation, not a scholarly verdict.

**Content rules**

- Descriptions and book lists are written fresh, not paraphrased from a single source.
- No portraits of real people. Each profile gets a typographic card or an abstract glyph made for this project.
- Keep each description under 80 words, plain words, one sentence on what the tradition would say to the user.

## Architecture

```mermaid
flowchart LR
  subgraph Browser["Runs in the browser"]
    Quiz["Quiz UI<br/>one at a time"] --> Engine["Engine<br/>score and match"]
    Engine --> Result["Result page<br/>radar, matches"]
    Result --> Share["Share card<br/>PNG and URL link"]
    Data["Data files<br/>JSON, loaded once"] --> Engine
    Data --> Quiz
  end
  Host["Vercel static hosting<br/>HTML, JS and JSON, no server code"] --> Browser
```

The site is static files. The data files feed the quiz screens and the engine; the engine turns answers into scores and ranked matches; the result page and share card read that output. Hosting never sees an answer.

**Repo layout**

```text
philosophy-test/
  src/
    data/       axes.json, questions.json, profiles.json
    engine/     pick.ts, score.ts, match.ts, with unit tests
    ui/         Quiz, Result, RadarChart, ShareCard
    lib/        url.ts (share link), i18n.ts (en and zh)
  public/
  docs/         this design document
  README.md     credits and third-party licenses
  LICENSE
```

The engine has no dependency on the screens, so the aesthetics test reuses it unchanged and only swaps the files in `src/data/`.

## Result page and sharing

The result page decides whether people share the test, so it gets the most design time. It opens with the answer, then lets people dig in.

1. **Headline:** the top school's name and one line on why it fits.
2. **Radar chart:** the 12 scores on one shape, drawn as plain SVG, with the top school's vector as a faint overlay.
3. **Axis bars:** one bar per axis with both pole names at the ends, the user's marker, and the strength label.
4. **Matches:** top 3 schools with similarity as a percentage, the closest thinker, and the school furthest from the user.
5. **Your tension:** the pair of axes where the user's answers pull against each other (for example, strong determinism with strong moral duty), written as one short original paragraph.
6. **Next reads:** 3 books for the top school.
7. **Share card:** a single image with the headline, the radar and the top 3, made to be saved and posted.

**Share link.** The 12 scores and the version are written into the URL fragment (the part after `#`), for example `/r#v=std&s=62,31,...`. The fragment is not sent to any server, opening the link recomputes the result in the browser, and nothing is stored.

**Privacy copy on the page.** One line near the start: answers never leave the device, and nothing is saved.

**Image export.** The share card is rendered in the browser to a PNG. If we add a library for it, check its license first and record it in the README.

## Build steps

Eight steps, each with a check that says when it is done. Steps 3 and 4 can run in parallel.

1. **Set up the repo.** Vite, React and TypeScript in `wander-yd/philosophy-test`, a README, and a license for our own code. Done when `npm run dev` shows an empty page and a deploy preview works on Vercel.
2. **Write the data.** `axes.json` (12 axes), `questions.json` (96 statements, English and Chinese), `profiles.json` (about 40 profiles with vectors). Done when a script confirms 8 questions per axis, 4 per pole, and every vector has 12 values from 0 to 100.
3. **Build the engine.** Pure functions for subset picking, axis scoring, the four similarity measures and ranking, with unit tests. Done when the tests in Testing all pass.
4. **Build the quiz screens.** Start page with version choice, one question at a time, progress bar, back button, answers kept in memory. Done when a full run works on a phone-sized screen.
5. **Build the result page.** The seven parts listed under Result page and sharing, reading from the engine's output. Done when a run produces the same page from a share link.
6. **Add the share card.** Browser-side PNG export of the card. Done when the saved image looks right on iOS Safari and Chrome.
7. **Pilot and calibrate.** 10 to 15 people take the Standard version and rate how well the result fits. Tune weights, cut points, wording and vectors. Done when most testers call the top 3 "fair" or better.
8. **Launch.** Production deploy on Vercel, privacy line in place, README with credits and licenses. Done when the public link works on a clean browser.

The aesthetics test follows the same eight steps with new data files; the engine and screens are reused.

## Testing, calibration and open decisions

Automated tests catch logic errors; the pilot catches bad questions and bad vectors.

**Automated tests**

- **Extremes:** agreeing with every Pole A item scores 100 on that axis; every Pole B item scores 0.
- **Balance:** answering "agree" to everything lands every axis near 50.
- **Unsure:** answering "unsure" to everything gives exactly 50 on every axis.
- **Self-match:** each profile's own vector ranks that profile first among its set.
- **Subset:** each version draws equal counts per axis and equal counts per pole.
- **Share link:** encoding then decoding the 12 scores returns the same result.

**Pilot checks (10 to 15 people)**

- Does each tester find the top 3 fair? Record a 1 to 5 rating.
- Which questions do people skip, find confusing, or answer the same way as nearly everyone?
- Which axes move together (correlation above 0.7)? Merge or rewrite those.
- Do Pole A and Pole B items on one axis fail to agree with each other? Split that axis in two.
- Do two different people with very different views get the same top school? Adjust vectors or weights.

**Open decisions**

- **Language:** launch bilingual (English and Traditional Chinese), or Traditional Chinese first. Bilingual doubles the writing and proofreading.
- **Site name and look:** a calm, typographic style fits philosophy; the name is still open.
- **License for our own code:** MIT is the simplest choice.
- **Stack:** Vite, React and TypeScript, as in step 1, since it deploys to Vercel with no server.
- **Credit line:** whether to add an optional "inspired by multi-axis quizzes" note. It is not required, because no code or content is shared with any other project.
