# Adding a daily question

Save the dated problem and its selected implementations in `imports/`, and add the corresponding question in `src/data/daily-questions/entries/YYYY-MM-DD.json`. Register the question in the daily index.

Add its practice lesson in `src/data/daily-questions/preparation/YYYY-MM-DD.json` with the same numeric `id` and ISO `date`. A lesson needs a `title`, a learning `goal`, at least two ordered `steps`, and a `takeaway` list. Start with a small example of the prerequisite skill, then ask the learner to apply it to a fresh input resembling the daily question.

Give each step a `title`, a brief `concept`, a concrete `prompt`, one checkable `answer`, a `hint`, and an `explanation` that shows how to get the answer. Use a JSON number, a nonempty array of numbers in the expected order, or short text for a case-insensitive match. Give each prompt its own wording so the app can save responses independently. Include the information the learner needs directly in the prompt.

Run `npm run daily:check` and `npm run daily:test`. To exercise the practice flow against a running app, run `node tools/daily-questions/preparation-browser-check.cjs http://127.0.0.1:5193/leetcode/` with Playwright available. The 28 archived questions dated November 18 through December 15, 2026 can receive lessons incrementally. Every other saved date, including a newly backfilled date, requires a matching lesson.
