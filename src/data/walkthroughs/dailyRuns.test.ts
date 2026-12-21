import { describe, expect, it } from 'vitest';
import arithmetic from '../daily-questions/entries/2026-12-17.json';
import nondecreasing from '../daily-questions/entries/2026-12-16.json';
import { buildRunFrames, runExamples, type RunKind } from './dailyRuns';

function isRun(kind: RunKind, values: number[]) {
  const step = values[1] - values[0];
  return values.slice(1).every((v, i) => kind === 'arithmetic' ? v - values[i] === step : v >= values[i]);
}

// For arrays of -1, 0 and 1, extending a pair needs at most ±3.
function exhaustive(kind: RunKind, nums: number[]) {
  let best = 1;
  for (let i = 0; i < nums.length; i++) {
    for (let candidate = -3; candidate <= 3; candidate++) {
      const changed = [...nums];
      changed[i] = candidate;
      for (let start = 0; start < nums.length; start++) {
        for (let end = start + best + 1; end <= nums.length; end++) {
          if (isRun(kind, changed.slice(start, end))) best = end - start;
        }
      }
    }
  }
  return best;
}

for (const kind of ['arithmetic', 'nondecreasing'] as const) {
  const saved = (kind === 'arithmetic' ? arithmetic : nondecreasing).solutions[0];
  const fn = kind === 'arithmetic' ? 'longestArithmetic' : 'longestSubarray';
  const solve = new Function(saved.code + '\nreturn ' + fn)();
  describe(kind + ' walkthrough', () => {
    for (const { label, nums } of runExamples[kind]) {
      it(label + ' follows the saved implementation and has valid references in both languages', () => {
        const original = [...nums];
        const frames = buildRunFrames(kind, nums);
        let best = 0;
        for (const f of frames) {
          if (f.best !== undefined) {
            expect(f.best).toBeGreaterThanOrEqual(best);
            best = f.best;
          }
          for (const lang of ['javascript', 'python'] as const) {
            const src = (lang === 'python' ? saved.pythonCode : saved.code).split('\n');
            expect(f.lines[lang].length).toBeGreaterThan(0);
            for (const line of f.lines[lang]) expect(src[line - 1]?.trim()).toBeTruthy();
          }
          const visible = [...nums];
          if (f.blank !== undefined) {
            expect(f.edit).toBeUndefined();
            expect(f.bands?.some(([a,b]) => a <= f.blank! && f.blank! <= b)).toBeFalsy();
          }
          if (f.result) expect(f.tables).toBeUndefined();
          if (f.edit) {
            expect(Number.isInteger(f.edit.value)).toBe(true);
            visible[f.edit.index] = f.edit.value;
          }
          for (const [a, b] of f.bands ?? []) {
            expect(a >= 0 && b >= a && b < nums.length).toBe(true);
            expect(isRun(kind, visible.slice(a, b + 1))).toBe(true);
          }
          if (f.tables && f.write) {
            const [row, i] = f.write;
            let length = 1;
            while (row === 'ending' ? i >= length && isRun(kind, nums.slice(i - length, i + 1))
              : i + length < nums.length && isRun(kind, nums.slice(i, i + length + 1))) length++;
            expect(f.tables[row][i]).toBe(length);
          }
        }
        expect(nums).toEqual(original);
        expect(best).toBe(solve(original));
        expect(frames[frames.length - 2].formula).toBe('return ' + best);
      });
    }
    it('returns a valid optimal edit on every short array including ties and drops', () => {
      for (let n = 1; n <= 5; n++) {
        for (let mask = 0; mask < 3 ** n; mask++) {
          const nums = Array.from({ length: n }, (_, i) => Math.floor(mask / 3 ** i) % 3 - 1);
          const frames = buildRunFrames(kind, nums);
          const { best, edit, bands } = frames[frames.length - 1];
          expect(best).toBe(exhaustive(kind, nums));
          const [[a, b]] = bands!;
          if (edit) nums[edit.index] = edit.value;
          expect(b - a + 1).toBe(best);
          expect(isRun(kind, nums.slice(a, b + 1))).toBe(true);
        }
      }
    });
  });
}

it('keeps earlier DP rows intact and shows the two-sided repair only on its own trial', () => {
  const frames = buildRunFrames('arithmetic', runExamples.arithmetic[0].nums);
  expect(frames.find(f => f.tables)?.tables?.ending).toEqual([1, 1, 1, 1, 1, 1, 1]);
  const trial = frames.findIndex(f => f.formula === '3 + 1 + 3 = 7');
  expect(frames[trial].edit).toEqual({ index: 3, value: 11 });
  expect(frames[trial].tables).toEqual({ ending: [1, 2, 3, 2, 2, 2, 3], starting: [3, 2, 2, 2, 3, 2, 1] });
  expect(frames[trial + 1].edit).toBeUndefined();
  expect(frames[trial + 1].best).toBe(7);
});
