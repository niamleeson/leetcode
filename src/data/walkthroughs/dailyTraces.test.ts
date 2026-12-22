import { expect, it } from 'vitest';
import { dailyQuestions, traceSheetUrl } from '../daily-questions';
import { dailyAnimations } from '../daily-questions/animations';
import { dailyTraces } from '../daily-questions/traces';
import { buildRunFrames, runExamples } from './dailyRuns';

it('has a trace sheet for exactly the registered daily problems', () => {
  expect(new Set(Object.keys(dailyTraces).map(Number))).toEqual(new Set(dailyQuestions.map(q => q.problemId)));
});

for (const entry of dailyQuestions) {
  const { date, problemId: id, runKind } = entry;
  it(`has a printable blank and worked trace matching #${id} on ${date}`, () => {
    const sheet = dailyTraces[id];
    if (!sheet) throw new Error('Add a trace sheet in src/data/daily-questions/traces for ' + id);
    expect(traceSheetUrl(entry)).toEqual(`/problem/${id}?daily=${date}&view=trace`);
    expect(sheet.question).toMatch(/\?$/);
    expect(sheet.check).toMatch(/\?$/);
    for (const text of [sheet.input, sheet.guide, sheet.explanation]) expect(text.trim()).toBeTruthy();
    expect(sheet.tables.length).toBeGreaterThan(0);
    for (const { title, columns, rows, widths, given = 1, givenRows = 0 } of sheet.tables) {
      expect(title.trim()).toBeTruthy();
      expect(columns.every(label => label.trim())).toBe(true);
      expect(given).toBeGreaterThanOrEqual(1);
      expect(given).toBeLessThan(columns.length);
      expect(givenRows).toBeGreaterThanOrEqual(0);
      expect(givenRows).toBeLessThan(rows.length);
      if (widths) {
        expect(widths).toHaveLength(columns.length);
        expect(widths.every(w => w > 0 && Number.isFinite(w))).toBe(true);
      }
      for (const row of rows) {
        expect(row).toHaveLength(columns.length);
        for (const cell of row) expect(String(cell).trim()).not.toMatch(/^(?:undefined|null|NaN)?$/);
      }
    }
    const frames = runKind && buildRunFrames(runKind, runExamples[runKind][0].nums);
    const result = frames ? frames[frames.length - 1].best : dailyAnimations[id]?.examples[0].make().answer;
    expect(result).toBeDefined();
    expect(sheet.answer).toEqual(result);
  });
}

it('keeps the edit check before the counter update and matches the run tables by index', () => {
  const [match] = dailyTraces[3983]!.tables;
  for (let i = 1; i < match.rows.length; ++i) {
    const [, , exact, withOne] = match.rows[i - 1];
    expect(match.rows[i][1]).toEqual(exact === withOne ? 'Yes' : 'No');
  }
  const [runs, trials] = dailyTraces[3872]!.tables;
  const nums = runExamples.arithmetic[0].nums;
  const frames = buildRunFrames('arithmetic', nums);
  const tables = frames.filter(frame => frame.tables).pop()!.tables!;
  expect(runs.rows[0].slice(1)).toEqual(nums);
  expect(runs.rows[2].slice(1)).toEqual(tables.ending);
  expect(runs.rows[3].slice(1)).toEqual(tables.starting);
  for (const [i, , mid, left, right, total] of trials.rows.slice(1)) {
    expect(mid).toBe((nums[Number(i) - 1] + nums[Number(i) + 1]) / 2);
    expect(total).toBe(Number.isInteger(mid) ? Number(left) + 1 + Number(right) : 'Skip');
  }
});
