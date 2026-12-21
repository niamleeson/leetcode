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
