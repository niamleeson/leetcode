const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { spawnSync } = require('node:child_process');
const test = require('node:test');

const entry = JSON.parse(fs.readFileSync(path.join(__dirname, '../../src/data/daily-questions/entries/2026-11-28.json'), 'utf8'));
assert.equal(entry.id, 3947);
const variants = [
  ['DFS without memoization', 'maximumSaleItems2DFS'],
  ['Bottom-up DP (Bounded + Unbounded Knapsack)', 'maximumSaleItems2DP'],
].map(([title, name]) => {
  const solution = entry.solutions.find(solution => solution.title === title);
  assert.ok(solution, `${title} is available`);
  return { ...solution, name };
});
const [dfs, dp] = variants;

// Enumerate paid-copy counts, then assign each copy to a different eligible
// free recipient. This oracle does not use recursive take/skip or knapsack.
function brute(items, budget) {
  const counts = Array(items.length).fill(0);
  let best = 0;
  function visit(i, remaining) {
    if (i === items.length) {
      let total = counts.reduce((sum, count) => sum + count, 0);
      for (let j = 0; j < items.length; j++) {
        let availableCopies = counts[j];
        for (let k = 0; k < items.length && availableCopies > 0; k++) {
          if (j !== k && items[k][0] % items[j][0] === 0) {
            total++;
            availableCopies--;
          }
        }
      }
      best = Math.max(best, total);
      return;
    }
    for (let count = 0; count * items[i][1] <= remaining; count++) {
      counts[i] = count;
      visit(i + 1, remaining - count * items[i][1]);
    }
  }
  visit(0, budget);
  return best;
}

const cases = [
  { items: [[1, 6], [2, 4], [3, 5]], budget: 19, expected: 5 },
  { items: [[2, 8], [1, 10], [6, 6], [4, 12], [5, 20], [5, 17]], budget: 35, expected: 7 },
  { items: [[1, 2], [2, 3], [3, 3]], budget: 6, expected: 5 },
  // One paid copy can earn only one free copy, unlike Part I.
  { items: [[1, 1], [2, 10], [3, 10]], budget: 1, expected: 2 },
  { items: [[1, 1], [2, 10], [3, 10]], budget: 2, expected: 4 },
  // After two distinct rewards are used, two more paid copies add only two.
  { items: [[1, 1], [2, 10], [3, 10]], budget: 4, expected: 6 },
  // Equal factors still represent different types with different ordered pairs.
  { items: [[1, 1], [1, 1]], budget: 2, expected: 4 },
  { items: [[1, 1], [1, 1]], budget: 3, expected: 5 },
  // Free copies do not trigger another round of gifts.
  { items: [[1, 1], [2, 10], [2, 10]], budget: 1, expected: 2 },
  // No other types means no gifts, even with repeated purchases.
  { items: [[1, 2]], budget: 7, expected: 3 },
  { items: [[1, 2]], budget: 1, expected: 0 },
  { items: [[2, 2], [3, 3], [3, 9]], budget: 6, expected: 3 },
  { items: [[1, 1000000000]], budget: 3, expected: 0 },
  // A zero remaining budget is reached internally; the supplied DFS keeps
  // visiting skip branches and rejects purchases with a negative-budget call.
  { items: [[1, 2], [2, 3]], budget: 0, expected: 0 },
];
let seed = 3947;
const random = max => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed % max; };
for (let trial = 0; trial < 500; trial++) {
  const n = 1 + random(4);
  const items = Array.from({ length: n }, () => [1 + random(n), 1 + random(6)]);
  const budget = 1 + random(10);
  cases.push({ items, budget, expected: brute(items, budget) });
}
// Exhaust valid factors and short equal/unequal price combinations.
for (let n = 1; n <= 3; n++) {
  const choices = Array.from({ length: n }, (_, i) => i + 1).flatMap(factor => [1, 2].map(price => [factor, price]));
  for (let encoding = 0; encoding < choices.length ** n; encoding++) {
    let value = encoding;
    const items = Array.from({ length: n }, () => {
      const item = [...choices[value % choices.length]];
      value = Math.floor(value / choices.length);
      return item;
    });
    for (let budget = 1; budget <= 6; budget++) cases.push({ items, budget, expected: brute(items, budget) });
  }
}

function runPython(sources, inputs) {
  const result = spawnSync('python3', ['-c', [
    'import copy,json,sys',
    'payload=json.load(sys.stdin)',
    'answers=[]',
    'for source in payload["sources"]:',
    '    namespace={}',
    '    exec(source["code"],namespace)',
    '    solver=namespace["Solution"]()',
    '    values=[]',
    '    for case in payload["cases"]:',
    '        before=copy.deepcopy(case["items"])',
    '        values.append(solver.maximumSaleItems(case["items"],case["budget"]))',
    '        assert case["items"] == before, source["name"] + " modified input"',
    '    answers.append(values)',
    'print(json.dumps(answers))',
  ].join('\n')], {
    input: JSON.stringify({ sources, cases: inputs }),
    encoding: 'utf8', timeout: 30000, maxBuffer: 4 * 1024 * 1024,
  });
  assert.ifError(result.error);
  assert.equal(result.status, 0, result.stderr);
  return JSON.parse(result.stdout);
}

test('3947: both supplied solutions match independent purchase enumeration in JavaScript and Python', () => {
  const expected = cases.map(item => {
    assert.ok(item.items.every(([factor]) => factor >= 1 && factor <= item.items.length));
    assert.equal(brute(item.items, item.budget), item.expected);
    return item.expected;
  });
  const original = JSON.stringify(cases);
  for (const solution of variants) {
    const context = vm.createContext({ cases, answers: [] });
    vm.runInContext(`${solution.code}\nfor (const item of cases) answers.push(${solution.name}(item.items, item.budget));`, context, { timeout: 10000 });
    assert.deepEqual(Array.from(context.answers), expected, `${solution.name}: every JavaScript result`);
    assert.equal(JSON.stringify(cases), original, `${solution.name}: inputs are unchanged`);
  }
  assert.deepEqual(runPython(variants.map(solution => ({ name: solution.name, code: solution.pythonCode })), cases),
    variants.map(() => expected));
});

function tracePython(solution, items, budget) {
  const result = spawnSync('python3', ['-c', [
    'import ast,json,sys',
    'payload=json.load(sys.stdin)',
    'events={"calls":[],"pairs":[],"updates":[]}',
    'class Trace(ast.NodeTransformer):',
    '    bounded=False',
    '    def visit_For(self,node):',
    '        old=self.bounded',
    '        if isinstance(node.target,ast.Name) and node.target.id=="count": self.bounded=True',
    '        self.generic_visit(node)',
    '        self.bounded=old',
    '        if isinstance(node.target,ast.Name) and node.target.id=="j":',
    '            node.body.insert(0,ast.parse("record_pair(i,j)").body[0])',
    '        return node',
    '    def visit_FunctionDef(self,node):',
    '        self.generic_visit(node)',
    '        if node.name=="dfs":',
    '            args=",".join(arg.arg for arg in node.args.args)',
    '            node.body.insert(0,ast.parse("record_call("+args+")").body[0])',
    '        return node',
    '    def visit_Assign(self,node):',
    '        self.generic_visit(node)',
    '        if len(node.targets)==1:',
    '            target=node.targets[0]',
    '            if isinstance(target,ast.Subscript) and isinstance(target.value,ast.Name) and target.value.id=="dp":',
    '                phase="bounded" if self.bounded else "unbounded"',
    '                count="count" if self.bounded else "None"',
    '                extra=ast.parse("record_update(i,"+repr(phase)+","+count+",c,dp.copy())").body[0]',
    '                return [node,extra]',
    '        return node',
    'namespace={',
    ' "record_call":lambda *args:events["calls"].append(list(args)),',
    ' "record_pair":lambda i,j:events["pairs"].append([i,j]),',
    ' "record_update":lambda i,phase,count,c,values:events["updates"].append({"i":i,"phase":phase,"count":count,"c":c,"values":values}),',
    '}',
    'tree=Trace().visit(ast.parse(payload["source"]))',
    'exec(compile(ast.fix_missing_locations(tree),"saved_solution.py","exec"),namespace)',
    'events["result"]=namespace["Solution"]().maximumSaleItems(payload["items"],payload["budget"])',
    'print(json.dumps(events))',
  ].join('\n')], {
    input: JSON.stringify({ source: solution.pythonCode, items, budget }),
    encoding: 'utf8', timeout: 5000,
  });
  assert.ifError(result.error);
  assert.equal(result.status, 0, result.stderr);
  return JSON.parse(result.stdout);
}

function recordedPairs(trace) {
  return [...trace.matchAll(/^\s*Reward check: i = (\d+), j = (\d+)/gm)].map(match => [Number(match[1]), Number(match[2])]);
}

test('3947: DFS walkthroughs show every reward check and recursive call, including rejected purchases', () => {
  const items = [[1, 2], [2, 3], [3, 3]];
  const budget = 6;
  const calls = [];
  const pairs = [];
  const code = dfs.code
    .replace('function dfs(i, remaining, purchaseCount) {', 'function dfs(i, remaining, purchaseCount) { recordCall(i, remaining, purchaseCount);')
    .replace('const [otherFactor] = items[j];', 'const [otherFactor] = items[j]; recordPair(i, j);');
  assert.notEqual(code, dfs.code);
  const result = vm.runInNewContext(`${code}\n${dfs.name}(items, budget)`, {
    items, budget,
    recordCall: (...args) => calls.push(args),
    recordPair: (...args) => pairs.push(args),
  }, { timeout: 1000 });
  assert.equal(result, 5);
  assert.equal(pairs.length, items.length ** 2);
  assert.ok(calls.some(([, remaining]) => remaining < 0), 'Unaffordable purchases reach the negative-budget base case');
  assert.ok(calls.some(([i, remaining]) => i < items.length && remaining === 0), 'Zero budget still expands this supplied recurrence');
  assert.ok(calls.some(([i, , count]) => i === 0 && count > 2), 'The walkthrough reaches purchases after rewards run out');
  const python = tracePython(dfs, items, budget);
  assert.equal(python.result, result);
  assert.deepEqual(python.calls, calls, 'Python executes the same complete call tree');
  assert.deepEqual(python.pairs, pairs);
  for (const trace of [dfs.walkthrough, dfs.pythonWalkthrough]) {
    const recorded = [...trace.matchAll(/^\s*Call (\d+): dfs\((\d+), (-?\d+), (\d+)\)/gm)];
    assert.deepEqual(recorded.map(match => Number(match[1])), calls.map((_, i) => i + 1), 'Every call has a consecutive number');
    assert.deepEqual(recorded.map(match => match.slice(2, 5).map(Number)), calls, 'Every call/state is shown in execution order');
    assert.deepEqual(recordedPairs(trace), pairs, 'Every factor pair is checked in execution order');
  }
});

test('3947: DP walkthroughs show every bounded pass and unbounded update in both languages', () => {
  const items = [[1, 2], [2, 3], [3, 3]];
  const budget = 6;
  const updates = [];
  const pairs = [];
  // Observe each assignment after it occurs, without altering its calculation.
  const code = dp.code
    .replace('const [otherFactor] = items[j];', 'const [otherFactor] = items[j]; recordPair(i, j);')
    .replace('dp[c - price] + 2\n                );', 'dp[c - price] + 2\n                ); recordUpdate(i, "bounded", count, c, [...dp]);')
    .replace('dp[c - price] + 1\n            );', 'dp[c - price] + 1\n            ); recordUpdate(i, "unbounded", null, c, [...dp]);');
  assert.notEqual(code, dp.code);
  const result = vm.runInNewContext(`${code}\n${dp.name}(items, budget)`, {
    items, budget,
    recordPair: (...args) => pairs.push(args),
    recordUpdate: (i, phase, count, c, values) => updates.push({ i, phase, count, c, values: Array.from(values) }),
  }, { timeout: 1000 });
  assert.equal(result, 5);
  assert.equal(pairs.length, items.length ** 2);
  assert.equal(updates.length, 23);
  assert.deepEqual([...new Set(updates.filter(update => update.phase === 'bounded').map(update => update.count))], [0, 1]);
  const python = tracePython(dp, items, budget);
  assert.equal(python.result, result);
  assert.deepEqual(python.updates, updates, 'Python executes the same complete update sequence');
  assert.deepEqual(python.pairs, pairs);
  for (const trace of [dp.walkthrough, dp.pythonWalkthrough]) {
    const recorded = [...trace.matchAll(/^\s*Update (\d+): i = (\d+), phase = (bounded|unbounded), count = (\d+|none), c = (\d+)/gm)];
    const snapshots = [...trace.matchAll(/^  dp = (\[[^\n]+\])/gm)].map(match => JSON.parse(match[1]));
    assert.deepEqual(recorded.map(match => Number(match[1])), updates.map((_, i) => i + 1));
    assert.deepEqual(recorded.map(match => ({ i: Number(match[2]), phase: match[3], count: match[4] === 'none' ? null : Number(match[4]), c: Number(match[5]) })),
      updates.map(({ values, ...update }) => update), 'Every capacity and bounded round is shown in execution order');
    assert.deepEqual(snapshots, updates.map(update => update.values), 'The full DP array is shown after every update');
    assert.deepEqual(recordedPairs(trace), pairs, 'Every reward-counting pair is checked in execution order');
  }
});
