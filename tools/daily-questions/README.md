# Adding a daily question

Save the dated problem and its selected implementations in `imports/`, add the matching question in `src/data/daily-questions/entries/YYYY-MM-DD.json`, and register it in the daily index.

Add a chapter in `src/data/daily-questions/preparation/YYYY-MM-DD.json` with the same `id` and `date`. Give it a `title`, a learning `goal`, an ordered `lessons` list, and closing `takeaway` points. Each lesson reference has a stable `slug` and a `title`. Reuse an existing skill when it teaches the same operation. Start with the smallest useful coding decision, introduce one dependency at a time, then ask for a complete solution to the daily problem.

Store the worked coding task in `src/data/daily-questions/skills/<slug>.json`. The Algo Practice renderer reads its `descriptionMarkdown` and `solutions`. Include examples, reference implementations in JavaScript and Python, intuition, approach, hints, pseudocode, a traced walkthrough for each language, time and space costs, and executable `cases` with `args` and `want`. Set `designCheck.question` to a question learners can reason about before seeing the code. In `designCheck.answer`, explain which decisions make a proposed solution work. Include cases that distinguish a tempting wrong rule from the correct one.

For short answer checks, add `checks` to the relevant lesson reference. Each has a `title`, `concept`, `prompt`, `answer`, `hint`, and `explanation`. Answers can be a number, an ordered array of numbers, or short text. The app saves responses by date and prompt.

Run `npm run daily:check`, `npm run daily:test`, and `node tools/algo-practice/check.cjs`. The last command runs the coding lesson cases in both languages. With Playwright available, run `node tools/daily-questions/preparation-browser-check.cjs http://127.0.0.1:5193/leetcode/` against a running app. The 28 archived dates from November 18 through December 15, 2026 can receive chapters incrementally. Every other saved date requires a chapter.
