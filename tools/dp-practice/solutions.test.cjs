const assert = require('node:assert/strict');
const { readFileSync, readdirSync } = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { test } = require('node:test');
const vm = require('node:vm');

const dir = path.resolve(__dirname, '../../src/data/dp-practice/entries');
const cases = {};
function add(slug, args, answer) {
  (cases[slug] ??= []).push({ args, answer });
}

// Build correct small inputs independently of the displayed recurrences.
for (let n = 0; n <= 8; n++) {
  const ascending = Array.from({ length: n + 1 }, (_, i) => i);
  add('count-up', [n], ascending);
  add('count-down', [n], [...ascending].reverse());
  add('recursive-sum', [n], n * (n + 1) / 2);
}
const routes = [[[]]];
for (let n = 1; n <= 10; n++) {
  routes[n] = [];
  // Enumerate all strings of ones and twos with exactly this total distance.
  for (let length = 1; length <= n; length++) {
    for (let mask = 0; mask < 2 ** length; mask++) {
      const moves = Array.from({ length }, (_, i) => 1 + ((mask >> i) & 1));
      if (moves.reduce((sum, move) => sum + move, 0) === n) routes[n].push(moves);
    }
  }
  routes[n].sort((a, b) => a.join('').localeCompare(b.join('')));
}
for (let n = 0; n <= 10; n++) {
  if (n <= 2) add('list-stair-paths', [n], routes[n]);
  add('count-stair-ways', [n], routes[n].length);
  add('memoize-stair-ways', [n], routes[n].length);
  add('stair-table', [n], routes.slice(0, n + 1).map(choices => choices.length));
}
add('memoize-stair-ways', [30], 1346269);
add('memoize-stair-ways', [40], 165580141);
for (const houses of [[], [0], [5], [4, 5, 4], [4, 9, 4], [2, 7, 9, 3, 1], [1, 3, 1, 3, 100]]) {
  let best = 0;
  for (let mask = 0; mask < 2 ** houses.length; mask++) {
    if (mask & (mask >> 1)) continue;
    best = Math.max(best, houses.reduce((sum, value, i) => sum + (((mask >> i) & 1) ? value : 0), 0));
  }
  add('house-robber', [houses], best);
}
for (let budget = 0; budget <= 10; budget++) {
  const options = [[0, 0], [2, 3], [3, 5], [5, 8]];
  add('two-offers', [budget], Math.max(...options.filter(([cost]) => cost <= budget).map(([, value]) => value)));
  for (const offers of [[[2, 2], [5, 0]], [[1, 3], [2, 5]], [[5, 0], [1, 2]], [[3, 3], [3, 3]]]) {
    let first = 0; let onePerCopy = 0;
    for (let a = 0; a * offers[0][0] <= budget; a++) {
      for (let b = 0; a * offers[0][0] + b * offers[1][0] <= budget; b++) {
        first = Math.max(first, a + b + (a ? offers[0][1] : 0) + (b ? offers[1][1] : 0));
        onePerCopy = Math.max(onePerCopy, a + b + Math.min(a, offers[0][1]) + Math.min(b, offers[1][1]));
      }
    }
    add('first-purchase-rewards', [offers, budget], first);
    add('one-reward-per-purchase', [offers, budget], onePerCopy);
  }
}
const python = `
import contextlib, io, json, sys
p = json.load(sys.stdin)
namespace = {}
exec(p['code'], namespace)
solve = namespace[p['name']]
answers = []
for args in p['inputs']:
    output = io.StringIO()
    with contextlib.redirect_stdout(output):
        result = solve(*args)
    answers.append([int(line) for line in output.getvalue().splitlines()] if p['printing'] else result)
print(json.dumps(answers))
`;
for (const filename of readdirSync(dir)) {
  const slug = path.basename(filename, '.json');
  const { solutions } = JSON.parse(readFileSync(path.join(dir, filename)));
  test(`${slug}: displayed implementations agree with independently expected answers`, () => {
    const inputs = cases[slug].map(item => item.args);
    const expected = cases[slug].map(item => item.answer);
    const printing = slug === 'count-down' || slug === 'count-up';
    for (const solution of solutions) {
      const jsName = solution.code.match(/^function (\w+)/)[1];
      const pyName = solution.pythonCode.match(/^def (\w+)/)[1];
      const solve = new vm.Script(`${solution.code}\n${jsName}`).runInNewContext({ console: { log: value => printed.push(value) } });
      let printed = [];
      const actual = inputs.map(args => { printed = []; const value = solve(...args); return printing ? printed : value; });
      assert.deepEqual(JSON.parse(JSON.stringify(actual)), expected, solution.title);
      const run = spawnSync('python3', ['-c', python], { input: JSON.stringify({ inputs, printing, name: pyName, code: solution.pythonCode }), encoding: 'utf8', timeout: 10000 });
      assert.equal(run.status, 0, run.stderr);
      assert.deepEqual(JSON.parse(run.stdout), expected, solution.title);
    }
  });
}
