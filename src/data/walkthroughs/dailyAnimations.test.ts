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
      const ideas = frames.filter((f) => f.keyStep);
      expect(ideas, ex.label + ' needs one key decision').toHaveLength(1);
      expect(frames.indexOf(ideas[0])).toBeGreaterThan(0);
      expect(ideas[0].result).toBeFalsy();
      expect(ideas[0].caption.length, ex.label + ' key step').toBeLessThanOrEqual(105);
      if (!runKind && i === 0) {
        const states = new Set(frames.map((frame) => JSON.stringify(frame.board)));
        expect(states.size, 'The worked example must show the diagram changing').toBeGreaterThan(1);
      }
      for (const f of frames) {
        const step = `#${id} ${ex.label} · ${f.title}`;
        expect(f.title, step + ' needs a spoken question').toMatch(/^[^?]+\?$/);
        expect(f.title.length, step).toBeLessThanOrEqual(44);
        expect(f.caption, step + ' needs a spoken answer').toMatch(/\w[^?]*[.!]$/);
        expect(f.caption, step).not.toContain('?');
        expect(f.caption.trim(), step).not.toBe(f.formula.trim());
        expect(f.caption.length, step).toBeLessThanOrEqual(110);
        expect(f.formula.length, step).toBeLessThanOrEqual(36);
        expect([f.title, f.formula, f.caption, JSON.stringify(f.board)].join(' '), step).not.toMatch(
          /\b(undefined|NaN)\b/,
        );
        if (!runKind) {
          const board = f.board;
          const visible =
            board?.rows.length || board?.grid?.cells.length || board?.graph?.nodes.length || board?.bounds;
          expect(visible, `${ex.label} · ${f.title} needs a diagram`).toBeTruthy();
          for (const row of board?.rows ?? []) {
            const start = row.offset ?? 0;
            expect(start, step).toBeGreaterThanOrEqual(0);
            expect(start + row.cells.length, step).toBeLessThanOrEqual(row.slots ?? row.cells.length);
            for (const index of [...(row.link ?? []), ...(row.band ?? [])]) {
              expect(index, step).toBeGreaterThanOrEqual(0);
              expect(index, step).toBeLessThan(row.cells.length);
            }
          }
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

it('#3500 prices each cut using its block number and highlights the cheapest partition', () => {
  for (const ex of dailyAnimations[3500]!.examples) {
    const [nums, cost, k] = ex.args as [number[], number[], number];
    const { frames, answer } = ex.make();
    const options = frames[frames.length - 2].board!.rows;
    expect(new Set(options.map((r) => r.cuts!.join(','))).size).toBe(2 ** (nums.length - 1));
    for (const option of options) {
      let start = 0,
        block = 1,
        price = 0;
      for (const stop of [...option.cuts!, nums.length]) {
        const subtotal = nums.slice(0, stop).reduce((a, b) => a + b, 0) + k * block++;
        for (let j = start; j < stop; j++) price += subtotal * cost[j];
        start = stop;
      }
      expect(option.result).toBe('cost ' + price);
      expect(option.label === 'best').toBe(price === answer);
    }
  }
});

it('#1201 counts repeated multiples once and skips the repetitive early probes', () => {
  for (const ex of dailyAnimations[1201]!.examples) {
    const [n, ...divisors] = ex.args as number[];
    const { frames, answer } = ex.make();
    const qualifying = (limit: number) =>
      Array.from({ length: limit }, (_, i) => i + 1).filter((i) => divisors.some((d) => i % d === 0));
    expect(frames[1].board!.rows[3].cells.filter(Number)).toEqual(qualifying(6));
    expect(qualifying(answer as number)).toHaveLength(n);
    expect(frames.length).toBeLessThan(25);
    for (const { board } of frames) {
      if (!board?.bounds || board.bounds[1] > 1000 || board.rows[0]?.label !== 'count') continue;
      expect(board.rows[0].cells).toEqual([qualifying(board.bounds[1]).length]);
    }
  }
});

it('#3041 maps a consecutive chain back to distinct input copies', () => {
  for (const ex of dailyAnimations[3041]!.examples) {
    const { frames, answer } = ex.make();
    const [input, changes, chain] = frames[frames.length - 1].board!.rows;
    const indices = input.columnLabels!.map((s) => Number(s.slice(2)));
    expect(new Set(indices).size).toBe(answer);
    expect(input.cells).toEqual(indices.map((i) => (ex.args[0] as number[])[i]));
    expect(chain.cells).toEqual(input.cells.map((v, i) => Number(v) + (changes.cells[i] === 'keep' ? 0 : 1)));
    expect(chain.cells).toEqual(chain.cells.map((_, i) => Number(chain.cells[0]) + i));
  }
});

it('#2088 draws every counted pyramid, including each height at the same tip', () => {
  for (const ex of dailyAnimations[2088]!.examples) {
    const { frames, answer } = ex.make();
    const shapes = new Set<string>();
    for (const f of frames.filter((f) => f.lines.javascript.includes(16))) {
      const g = f.board!.grid!;
      const [r, c] = g.focus!,
        base = g.region!,
        inside = g.found!;
      const direction = Math.sign(base[0][0] - r);
      const h = 1 + Math.abs(base[0][0] - r);
      const cells = [...inside, ...base];
      expect(cells.length).toBe(h * h);
      for (let d = 0; d < h; d++)
        for (let col = c - d; col <= c + d; col++) {
          const y = r + direction * d;
          expect(cells).toContainEqual([y, col]);
          expect(g.cells[y][col]).toBe(1);
        }
      shapes.add([r, c, direction, h].join());
    }
    expect(shapes.size).toBe(answer);
  }
});

it('#1203 promotes only cross-group item dependencies to group arrows', () => {
  for (const ex of dailyAnimations[1203]!.examples) {
    const { frames } = ex.make();
    const [, m, group, before] = ex.args as [number, number, number[], number[][]];
    let next = m;
    const groups = group.map((g) => (g === -1 ? next++ : g));
    const edges = before.flatMap((deps, i) => deps.map((d) => [d, i]));
    const arrows = frames.flatMap((f) => (f.board!.graph?.focus ? [f.board!.graph] : []));
    expect(arrows.filter((g) => !g.square).map((g) => g.nodes)).toEqual(edges);
    expect(arrows.filter((g) => g.square).map((g) => g.nodes)).toEqual(
      edges.filter(([d, i]) => groups[d] !== groups[i]).map(([d, i]) => ['G' + groups[d], 'G' + groups[i]]),
    );
  }
});

it('#3934 raw examples include every overlapping window and the right number of copies', () => {
  for (const ex of dailyAnimations[3934]!.examples) {
    const nums = ex.args[0] as number[];
    const { frames, answer } = ex.make();
    for (let k = 1; k <= Number(answer); k++) {
      const rows = frames[k].board!.rows;
      expect(rows.length).toBe(nums.length - k + 1);
      rows.forEach((row, i) => {
        expect(row.cells).toEqual(nums.slice(i, i + k));
        const copies = rows.filter((r) => r.cells.join(',') === row.cells.join(',')).length;
        expect(row.result).toBe(copies === 1 ? 'once' : copies + ' copies');
      });
    }
  }
});

for (const id of [3946, 3947]) {
  it('#' + id + ' shows the purchase and reward totals before optimizing budgets', () => {
    for (const ex of dailyAnimations[id]!.examples) {
      const [items, budget] = ex.args as [number[][], number];
      const [[factor, price]] = items;
      const rewards = items.slice(1).filter(([v]) => v % factor === 0).length;
      const buys = ex.make().frames.filter((f) => f.board!.rows[0]?.label === 'copy');
      expect(buys).toHaveLength(Math.floor(budget / price));
      buys.forEach(({ board }, i) => {
        const [, prices, free, totals] = board!.rows;
        const earned = id === 3946 ? rewards : Math.min(i + 1, rewards);
        expect(prices.cells[i]).toBe(price);
        expect(free.cells.map(Number).reduce((a, b) => a + b, 0)).toBe(earned);
        expect(totals.cells[i]).toBe(i + 1 + earned);
      });
    }
  });
}

it('#3983 edits only s, recovers the unused edit and shows a real subsequence of t', () => {
  for (const ex of dailyAnimations[3983]!.examples) {
    const [s, t] = ex.args as string[];
    const { frames, answer } = ex.make();
    for (const frame of frames) {
      const [text, exact, chosen] = frame.board!.rows;
      if (chosen?.label !== 'one edit') continue;
      expect(text.cells.join('')).toBe(t);
      for (const [index, row] of [exact, chosen].entries()) {
        const kept = row.cells.flatMap((c, j) => (c === '' || c === '·' ? [] : [j]));
        const actual = kept.map((j) => t[j]);
        expect(kept.map((j) => row.cells[j])).toEqual(actual);
        expect(actual.filter((letter, j) => letter !== s[j]).length).toBeLessThanOrEqual(index);
        if (frame.result && index === 1) expect(actual.length === s.length).toBe(answer);
      }
    }
  }
  const { frames } = dailyAnimations[3983]!.examples[0].make();
  const kept = frames.map((f) => f.board!.rows[2]?.cells.join(''));
  expect(kept).toContain('x');
  expect(kept[frames.findIndex((f) => f.keyStep)]).toBe('·a');
  expect(kept[kept.length - 1]).toBe('·ayc');
});

it('#2301 checks replacements in the pattern-to-text direction and keeps failed matches visible', () => {
  for (const ex of dailyAnimations[2301]!.examples) {
    const [text, pattern, mappings] = ex.args as [string, string, string[][]];
    const { frames, answer } = ex.make();
    for (const f of frames) {
      const done = f.board!.rows[2];
      if (!done) continue;
      for (const [i, c] of done.cells.entries()) {
        if (c === '·' || done.bad === i) continue;
        expect(c).toBe(text[done.offset! + i]);
        if (c !== pattern[i]) expect(mappings).toContainEqual([pattern[i], c]);
      }
    }
    const last = frames[frames.length - 1].board!.rows[2];
    if (answer) expect(last.cells.join('')).toBe(text.slice(last.offset!, last.offset! + pattern.length));
    else expect(Number(last.bad)).toBeGreaterThanOrEqual(0);
  }
});

it('#2567 shows a feasible edit for each score, including the low gap of zero', () => {
  for (const ex of dailyAnimations[2567]!.examples) {
    const { frames, answer } = ex.make();
    const trials = frames.filter((f) => f.board!.rows[1]?.label === 'edited' && !f.result);
    expect(trials).toHaveLength(3);
    const scores = trials.map((f) => {
      const [before, after, gaps] = f.board!.rows;
      expect(after.cells.filter((v, i) => v !== before.cells[i]).length).toBeLessThanOrEqual(2);
      expect(new Set(after.cells).size).toBeLessThan(before.cells.length);
      const score = Math.max(...after.cells.map(Number)) - Math.min(...after.cells.map(Number));
      expect(gaps.cells[gaps.cells.length - 1]).toBe(score);
      return score;
    });
    expect(Math.min(...scores)).toBe(answer);
  }
});

it('#1357 keeps subtotals and completed bills separate and applies the discount once per eligible order', () => {
  for (const ex of dailyAnimations[1357]!.examples) {
    const [n, discount, ids, prices, orders] = ex.args as [number, number, number[], number[], number[][][]];
    const { frames } = ex.make();
    const bills: number[] = [];
    for (const [i, [products, quantities]] of orders.entries()) {
      const items = products.map((p, j) => prices[ids.indexOf(p)] * quantities[j]);
      const sum = items.reduce((a, b) => a + b, 0);
      const saved = (i + 1) % n === 0 ? (sum * discount) / 100 : 0;
      bills.push(sum - saved);
      expect(frames[2 * i + 1].board!.rows[3].cells).toEqual(items);
      expect(frames[2 * i + 2].board!.rows.map((row) => row.cells)).toEqual([
        bills,
        [sum],
        [saved],
        [sum - saved],
      ]);
    }
  }
});

it('#2097 reads backtracking in reverse and uses each original arrow once', () => {
  for (const ex of dailyAnimations[2097]!.examples) {
    const { frames, answer } = ex.make();
    const [popped, path] = frames[frames.length - 2].board!.rows;
    expect([...popped.cells].reverse()).toEqual(path.cells);
    expect(path.cells.slice(1).map((v, i) => [path.cells[i], v])).toEqual(answer);
    expect([...(answer as number[][])].sort()).toEqual([...(ex.args[0] as number[][])].sort());
  }
});
