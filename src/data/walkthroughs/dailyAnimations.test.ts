import { execFileSync } from 'node:child_process';
import { expect, it } from 'vitest';
import { dailyQuestions, loadDailyQuestion } from '../daily-questions';
import { dailyAnimations } from '../daily-questions/animations';
import type { Lesson } from '../daily-questions/animations/story';
import { buildRunFrames, runExamples } from './dailyRuns';

function javascript(code: string, id: number) {
  const name = code.match(/(?:var|function|class) (\w+)/)?.[1];
  const solve = new Function(code + '\nreturn ' + name)();
  return (args: unknown[]) => {
    if (id === 1352) {
      const [nums, queries] = args as number[][];
      const obj = new solve();
      nums.forEach((x) => obj.add(x));
      return queries.map((k) => obj.getProduct(k));
    }
    if (id === 1357) {
      const obj = new solve(...args.slice(0, 4));
      return (args[4] as number[][][]).map((order) => obj.getBill(...order));
    }
    return solve(...args);
  };
}

function pythonResults(id: number, source: string, inputs: unknown[][]) {
  const run = `import json, sys
id, source, inputs = json.load(sys.stdin)
ns = {}
exec(source, ns)
def solve(args):
    if id == 1352:
        obj = ns["ProductOfNumbers"]()
        for num in args[0]:
            obj.add(num)
        return [obj.getProduct(k) for k in args[1]]
    if id == 1357:
        obj = ns["Cashier"](*args[:4])
        return [obj.getBill(*order) for order in args[4]]
    obj = ns["Solution"]()
    method = next(k for k in vars(type(obj)) if not k.startswith("_"))
    return getattr(obj, method)(*args)
print(json.dumps([solve(args) for args in inputs]))`;
  return JSON.parse(
    execFileSync('python3', ['-I', '-c', run], {
      encoding: 'utf8',
      input: JSON.stringify([id, source, inputs]),
      timeout: 5000,
    }),
  );
}

for (const { date, problemId: id, runKind } of dailyQuestions) {
  it(`${date} #${id} has three replayable examples matching both displayed solutions`, async () => {
    const daily = await loadDailyQuestion(date);
    const lesson = dailyAnimations[id];
    const solution = daily.solutions[lesson?.solutionIndex ?? 0];
    const examples: Lesson['examples'] | undefined = runKind
      ? runExamples[runKind].map(({ nums, label }) => ({
          label,
          args: [nums],
          make: () => {
            const frames = buildRunFrames(runKind, nums);
            return { frames, answer: frames[frames.length - 1].best };
          },
        }))
      : lesson?.examples;
    if (!examples) {
      throw new Error(
        `${date} #${id} requires an animated walkthrough. Register it in src/data/daily-questions/animations/index.ts.`,
      );
    }
    expect(examples).toHaveLength(3);
    const python = solution.pythonCode ?? lesson?.python;
    if (!python) throw new Error('Missing Python for ' + id);
    const solve = javascript(solution.code, id);
    const original = structuredClone(examples.map((e) => e.args));
    const py = pythonResults(id, python, original);
    const sources = { javascript: solution.code.split('\n'), python: python.split('\n') };
    for (const [i, ex] of examples.entries()) {
      const trace = ex.make();
      const { frames, answer } = trace;
      expect(answer, ex.label + ' JS').toEqual(solve(structuredClone(original[i])));
      expect(answer, ex.label + ' Python').toEqual(py[i]);
      expect(ex.args).toEqual(original[i]);
      expect(ex.make()).toEqual(trace);
      expect(frames.length).toBeGreaterThan(1);
      expect(frames[frames.length - 1].result).toBe(true);
      if (!runKind && i === 0) {
        const states = new Set(frames.map((frame) => JSON.stringify(frame.board)));
        expect(states.size, 'The worked example must show the diagram changing').toBeGreaterThan(1);
      }
      for (const f of frames) {
        if (!runKind) {
          const board = f.board;
          const visible =
            board?.rows.length || board?.grid?.cells.length || board?.graph?.nodes.length || board?.bounds;
          expect(visible, `${ex.label} · ${f.title} needs a diagram`).toBeTruthy();
        }
        for (const lang of ['javascript', 'python'] as const) {
          expect(f.lines[lang].length).toBeGreaterThan(0);
          for (const line of f.lines[lang]) {
            expect(sources[lang][line - 1]?.trim(), `${ex.label} · ${f.title} ${lang}:${line}`).toBeTruthy();
          }
        }
      }
    }
  });
}

// Check what learners actually see, not just the final solver results.
it('#2104 shows each subarray exactly once per pass, with ties at the rightmost extreme', () => {
  for (const example of dailyAnimations[2104]!.examples) {
    const nums = example.args[0] as number[];
    const { frames } = example.make();
    for (const kind of ['maximum', 'minimum']) {
      const expected: number[][] = [];
      for (let i = 0; i < nums.length; i++) {
        for (let j = i; j < nums.length; j++) {
          const slice = nums.slice(i, j + 1);
          const extreme = kind === 'maximum' ? Math.max(...slice) : Math.min(...slice);
          expected.push([i, j, i + slice.lastIndexOf(extreme)]);
        }
      }
      const actual: number[][] = [];
      for (const frame of frames) {
        const [source, ...slices] = frame.board!.rows;
        if (source.result !== kind || !frame.lines.javascript.includes(19)) continue;
        for (const slice of slices) {
          const start = slice.offset!;
          const stop = start + slice.cells.length - 1;
          expect(slice.cells).toEqual(nums.slice(start, stop + 1));
          expect(start + Number(slice.hot)).toBe(source.hot);
          actual.push([start, stop, Number(source.hot)]);
        }
      }
      expect(actual.sort(), example.label + ' ' + kind).toEqual(expected.sort());
    }
  }
});

it('#2060 rewinds both prefixes before retrying 12 and shows the letters filling the gap', () => {
  const { frames } = dailyAnimations[2060]!.examples[0].make();
  const prefixes = frames.map(({ board }) => board!.rows.slice(2).map((r) => r.cells.join('')));
  const retry = frames.findIndex((f) => f.lines.javascript.includes(13));
  expect(retry).toBeGreaterThan(0);
  expect(prefixes[retry - 1]).toEqual(['a???b', 'a???b?????']);
  expect(frames[retry - 1].board!.rows[3].bad).toEqual([5, 6, 7, 8, 9]);
  expect(prefixes[retry]).toEqual(['a', 'a']);
  expect(prefixes[retry + 1]).toEqual(['a' + '?'.repeat(12), 'a']);
  const common = 'a' + '?'.repeat(9);
  for (let i = 0; i <= 3; i++) {
    const prefix = common + 'xyz'.slice(0, i);
    expect(prefixes[retry + 2 + i]).toEqual([prefix + '?'.repeat(3 - i), prefix]);
  }
});

it('#2060 supplies a valid common word for each success and shows the conflicting letters on failure', () => {
  for (const example of dailyAnimations[2060]!.examples) {
    const { frames, answer } = example.make();
    const rows = frames[frames.length - 1].board!.rows;
    const [a, b] = rows.slice(2).map((r) => r.cells.join(''));
    if (answer) {
      expect(a).toBe(b);
      expect(a).toMatch(/^[a-z]+$/);
      for (const [side, row] of rows.slice(0, 2).entries()) {
        expect(row.cells.join('')).toBe(example.args[side]);
        const pattern = row.cells.map((t) => (Number(t) ? '.'.repeat(Number(t)) : t)).join('');
        expect(a).toMatch(new RegExp('^' + pattern + '$'));
      }
    } else {
      expect([a, b]).toEqual(['??b', '??c']);
      expect(rows.slice(2).map((r) => r.bad)).toEqual([[2], [2]]);
    }
  }
});
