# Adding a daily question

Every daily question requires a saved solution, a practice chapter, and an interactive **Animated walkthrough** on the question page. Include all three in the same change. Both `npm run daily:check` and `npm run build` enforce this requirement.

Save the dated problem and its selected implementations in `imports/`, add the matching question in `src/data/daily-questions/entries/YYYY-MM-DD.json`, and register it in the daily index.

Add a chapter in `src/data/daily-questions/preparation/YYYY-MM-DD.json` with the same `id` and `date`. Give it a `title`, a learning `goal`, an ordered `lessons` list, and closing `takeaway` points. Each lesson reference has a stable `slug` and a `title`. For existing Algo Practice material, set `source` to the lesson filename without the extension or `legacy` to a DP practice step slug. Use `dailySolution` with a zero-based solution index to teach the full problem using its saved bilingual implementation. Omit these fields for a dedicated daily skill. Start with the smallest useful coding decision, introduce one dependency at a time, then ask for a complete solution to the daily problem.

For a dedicated skill, store the worked coding task in `src/data/daily-questions/skills/<slug>.json`. The Algo Practice renderer reads its `descriptionMarkdown` and `solutions`. Include examples, reference implementations in JavaScript and Python, intuition, approach, hints, pseudocode, a traced walkthrough for each language, time and space costs, and executable `cases` with `args` and `want`. Set `designCheck.question` to a question learners can reason about before reading the code. The question, answer and worked solution all appear inline. In `designCheck.answer`, explain which decisions make a proposed solution work. Include cases that distinguish a tempting wrong rule from the correct one.

For short answer checks, add `checks` to the relevant lesson reference. Each has a `title`, `concept`, `prompt`, `answer`, `hint`, and `explanation`. Use `input` to show an example on its own line. Ask for one number, one ordered list, or a short text answer. The app saves responses by date and prompt. When rewording the same exercise, keep its old prompt in `previous.prompt`. When narrowing a multi-part exercise to one number, also include the original list in `previous.answer` so only correct submissions carry over.

Run `npm run daily:check`, `npm run daily:test`, and `node tools/algo-practice/check.cjs`. The last command runs the coding lesson cases in both languages. With Playwright available, run `node tools/daily-questions/preparation-browser-check.cjs http://127.0.0.1:5193/leetcode/` against a running app. Every saved date requires a chapter.

## Required animated walkthrough

1. Register the problem ID in `src/data/daily-questions/animations/index.ts` through the appropriate lesson module. Set `solutionIndex` if the walkthrough follows a later saved solution. The two original run visualizations use `runKind` and `src/data/walkthroughs/dailyRuns.ts`.
2. Use `lesson` and `story` to trace the saved example and two contrasting cases. Show one decision per step with a short explanation, a diagram that follows the algorithm's state, and the matching one-based JavaScript and Python line numbers. Older entries without saved Python use a labeled translation in the player.
3. Use the shared player so learners can play, pause, step in either direction, scrub, change speed, and switch languages without losing their place. Keep the written walkthrough available alongside the animation.

Run `npm run daily:animations` for a focused check of coverage, replay, code references, and example results in both languages. With Playwright available, run `node tools/daily-questions/animation-browser-check.cjs http://127.0.0.1:5193/leetcode/` against the running app to check playback and highlighting on mobile and desktop.
