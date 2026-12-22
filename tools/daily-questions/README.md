# Adding a daily question

Every daily question requires a saved solution, a practice chapter, an interactive **Animated walkthrough** and a fully worked inline **Trace table** on the question page. Include all four in the same change. Both `npm run daily:check` and `npm run build` enforce this requirement.

Save the dated problem and its selected implementations in `imports/`, add the matching question in `src/data/daily-questions/entries/YYYY-MM-DD.json`, and register it in the daily index.

Add a chapter in `src/data/daily-questions/preparation/YYYY-MM-DD.json` with the same `id` and `date`. Give it a `title`, a learning `goal`, an ordered `lessons` list, and closing `takeaway` points. Each lesson reference has a stable `slug` and a `title`. For existing Algo Practice material, set `source` to the lesson filename without the extension or `legacy` to a DP practice step slug. Use `dailySolution` with a zero-based solution index to teach the full problem using its saved bilingual implementation. Omit these fields for a dedicated daily skill. Start with the smallest useful coding decision, introduce one dependency at a time, then ask for a complete solution to the daily problem.

For a dedicated skill, store the worked coding task in `src/data/daily-questions/skills/<slug>.json`. The Algo Practice renderer reads its `descriptionMarkdown` and `solutions`. Include examples, reference implementations in JavaScript and Python, intuition, approach, hints, pseudocode, a traced walkthrough for each language, time and space costs, and executable `cases` with `args` and `want`. Set `designCheck.question` to a question learners can reason about before reading the code. The question, answer and worked solution all appear inline. In `designCheck.answer`, explain which decisions make a proposed solution work. Include cases that distinguish a tempting wrong rule from the correct one.

For short answer checks, add `checks` to the relevant lesson reference. Each has a `title`, `concept`, `prompt`, `answer`, `hint`, and `explanation`. Use `input` to show an example on its own line. Ask for one number, one ordered list, or a short text answer. The app saves responses by date and prompt. When rewording the same exercise, keep its old prompt in `previous.prompt`. When narrowing a multi-part exercise to one number, also include the original list in `previous.answer` so only correct submissions carry over.

Run `npm run daily:check`, `npm run daily:test`, and `node tools/algo-practice/check.cjs`. The last command runs the coding lesson cases in both languages. With Playwright available, run `node tools/daily-questions/preparation-browser-check.cjs http://127.0.0.1:5193/leetcode/` against a running app. Every saved date requires a chapter.

## Required animated walkthrough

1. Register the problem ID in `src/data/daily-questions/animations/index.ts` through the appropriate lesson module. Set `solutionIndex` if the walkthrough follows a later saved solution. The two original run visualizations use `runKind` and `src/data/walkthroughs/dailyRuns.ts`.
2. Use `lesson` and `story` to trace the saved example and two contrasting cases. Show one decision per step with a short explanation, a diagram that follows the algorithm's state, and the matching one-based JavaScript and Python line numbers. Older entries without saved Python use a labeled translation in the player.
   - Pose a short, concrete question in every step title, including examples that fail. Use at most 44 characters and end it with a question mark.
   - Answer it in the caption as you would explain the diagram aloud to a learner. Say which values or positions matter, why they change, and what follows. Vary the questions as the decision changes. Give the result in words or numbers in the last answer.
   - Listen reads the question, pauses, and reads the caption. It skips the formula. Keep both parts understandable without reading code or relying on color alone. Use curly double quotes around strings of characters that should be spelled out.
3. Use the shared player so learners can play, pause, step in either direction, scrub, change speed, and switch languages without losing their place. Keep the written walkthrough available alongside the animation.
4. Show the idea with real values before introducing a formula. Use `idea(...)` once per example for the decision that makes the method work. The Key idea button jumps there and pauses. Make the step understandable if the learner skipped the introduction. Explain what changed and why. Limit captions to 110 characters, key captions to 105, and formulas to 36.
5. Review all three examples against the problem statement and both saved implementations before release. Follow the values through every decision. Verify which input may change, mark tentative values, undo failed attempts, and show how the winning result follows from the picture. Combine steps that repeat the same decision. Add an assertion for a meaningful intermediate state, especially when a correct answer can hide a misleading diagram.
6. Open the walkthrough on a short phone screen and desktop. Try Listen, Play, Key idea, rewind, and replay. Check that the question and answer stay on the right frame, including when stepping manually or switching examples. Check the layout, labels, code, and meaning of the picture at each step. Fix problems in the same change and run the checks across every date.

Run `npm run daily:animations` for a focused check of coverage, replay, code references, and example results in both languages. With Playwright available, run `node tools/daily-questions/animation-browser-check.cjs http://127.0.0.1:5193/leetcode/` against the running app to check playback, key steps, diagram labels, and code highlighting on mobile and desktop.

## Required inline trace table

Register the problem in `src/data/daily-questions/traces/`. Use the first example from its animated walkthrough. Write a short question, the inputs, and a guide to what each row records. Ask a final question about the key decision, explain it using the example values, and include the actual return value in `answer`.

Choose the state columns for this algorithm. Include one decision per row or group repeated operations when needed. Mark which values describe the state before and after the decision. Use `rowHeaders` to specify how many leading columns label each row (default 1). Set `indexed` to true for a compact layout with one column per index. Optional `widths` are relative to each other.

Always show every worked row, the explanation and the return value as soon as the question page opens. Keep the table read-only and omit blank cells and reveal controls.

Check the worked rows against the solution. The daily checks compare every final answer with the walkthrough. Run `node tools/daily-questions/trace-browser-check.cjs http://127.0.0.1:5193/leetcode/` with Playwright and Chrome to verify that the complete worked traces appear immediately on desktop and mobile.
