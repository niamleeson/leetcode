const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const { readFileSync, readdirSync } = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const entries = path.resolve(__dirname, '../../src/data/daily-questions/entries');
const entryById = new Map(readdirSync(entries).filter(name => name.endsWith('.json')).map(name => {
  const entry = JSON.parse(readFileSync(path.join(entries, name), 'utf8'));
  return [entry.id, entry];
}));
const readEntry = id => { assert.ok(entryById.has(id), `Missing daily problem ${id}`); return entryById.get(id); };
const load = (id, name) => {
  const solution = readEntry(id).solutions.find(({ code }) => new RegExp(`^(?:var|class|function) ${name}\\b`).test(code));
  assert.ok(solution, `Missing implementation ${name} for daily problem ${id}`);
  return vm.runInNewContext(`${solution.code}\n;${name}`, {}, { timeout: 1000 });
};
const equal = (actual, expected, input) => assert.deepEqual(JSON.parse(JSON.stringify(actual)), expected, JSON.stringify(input));
let seed = 20261126;
const random = max => {
  seed ^= seed << 13;
  seed ^= seed >>> 17;
  seed ^= seed << 5;
  return Math.floor((seed >>> 0) / 4294967296 * max);
};
function* arrays(length, values) {
  for (let number = 0; number < values ** length; number++) {
    let digits = number;
    yield Array.from({ length }, () => { const value = digits % values + 1; digits = Math.floor(digits / values); return value; });
  }
}

test('2914: pair changes agree with exhaustive valid binary strings', () => {
  const solve = load(2914, 'minChanges');
  assert.equal(solve('1001'), 2);
  for (let length = 2; length <= 8; length += 2) {
    const strings = Array.from({ length: 2 ** length }, (_, value) => value.toString(2).padStart(length, '0'));
    const valid = strings.filter(value => value.match(/0+|1+/g).every(run => run.length % 2 === 0));
    for (const value of strings) {
      const expected = Math.min(...valid.map(candidate => [...value].filter((bit, i) => bit !== candidate[i]).length));
      equal(solve(value), expected, value);
    }
  }
});

test('2567: three extremes match brute-force changes and leave input unchanged', () => {
  const solve = load(2567, 'minimizeSum');
  assert.equal(solve([1, 4, 7, 8, 5]), 3);
  const score = values => {
    const sorted = [...values].sort((a, b) => a - b);
    let low = Infinity;
    for (let i = 1; i < sorted.length; i++) low = Math.min(low, sorted[i] - sorted[i - 1]);
    return sorted.at(-1) - sorted[0] + low;
  };
  for (let length = 3; length <= 4; length++) for (const values of arrays(length, 3)) {
    let expected = Infinity;
    for (let i = 0; i < length; i++) for (let j = i + 1; j < length; j++) {
      for (let first = 1; first <= 3; first++) for (let second = 1; second <= 3; second++) {
        const changed = [...values];
        changed[i] = first;
        changed[j] = second;
        expected = Math.min(expected, score(changed));
      }
    }
    const before = [...values];
    equal(solve(values), expected, values);
    equal(values, before, 'input');
  }
  assert.equal(solve([1, 1, 1, 1000000000, 1000000000]), 0);
});

test('3041: every real copy is used at most once across duplicates and separated groups', () => {
  const solve = load(3041, 'maxSelectedElements');
  assert.equal(solve([2, 1, 5, 1, 1]), 3);
  assert.equal(solve([1, 4, 7, 10]), 1);
  assert.equal(solve([1, 1, 1]), 2);
  for (let trial = 0; trial < 250; trial++) {
    const values = Array.from({ length: 1 + random(9) }, () => 1 + random(12));
    let expected = 0;
    for (let mask = 0; mask < 2 ** values.length; mask++) {
      const changed = new Set(values.map((value, i) => value + ((mask >> i) & 1)));
      for (const start of changed) {
        let length = 0;
        while (changed.has(start + length)) length++;
        expected = Math.max(expected, length);
      }
    }
    equal(solve(values), expected, values);
  }
});

test('3331: simultaneous reparenting agrees with an independently rebuilt tree', () => {
  const solve = load(3331, 'findSubtreeSizes');
  equal(solve([-1, 0, 0, 1, 1, 1], 'abaabc'), [6, 3, 1, 1, 1, 1]);
  equal(solve([-1, 0, 4, 0, 1], 'abbba'), [5, 2, 1, 1, 1]);
  for (let trial = 0; trial < 250; trial++) {
    const length = 1 + random(60);
    const parent = [-1, ...Array.from({ length: length - 1 }, (_, i) => random(i + 1))];
    const labels = Array.from({ length }, () => String.fromCharCode(97 + random(5))).join('');
    const changed = [...parent];
    for (let node = 1; node < length; node++) {
      let ancestor = parent[node];
      while (ancestor !== -1 && labels[ancestor] !== labels[node]) ancestor = parent[ancestor];
      if (ancestor !== -1) changed[node] = ancestor;
    }
    const expected = Array(length).fill(0);
    for (let node = 0; node < length; node++) for (let ancestor = node; ancestor !== -1; ancestor = changed[ancestor]) expected[ancestor]++;
    equal(solve(parent, labels), expected, { parent, labels });
  }
  const warning = readEntry(3331).solutions[0].notes.join(' ');
  assert.match(warning, /100,000/);
  assert.match(warning, /recursion/i);
  assert.match(warning, /iterative/i);
});

test('2124: accepted strings contain all a characters before all b characters', () => {
  const solve = load(2124, 'checkString');
  assert.equal(solve('abab'), false);
  for (let length = 1; length <= 9; length++) for (let value = 0; value < 2 ** length; value++) {
    const text = value.toString(2).padStart(length, '0').replaceAll('0', 'a').replaceAll('1', 'b');
    equal(solve(text), /^a*b*$/.test(text), text);
  }
});

test('1352: queries cross resets and match direct products within the numeric constraints', () => {
  const ProductOfNumbers = load(1352, 'ProductOfNumbers');
  const example = new ProductOfNumbers();
  [3, 0, 2, 5, 4].forEach(value => example.add(value));
  assert.equal(example.getProduct(2), 20);
  assert.equal(example.getProduct(4), 0);
  for (let trial = 0; trial < 30; trial++) {
    const stream = [], instance = new ProductOfNumbers();
    let sinceZero = 1;
    for (let step = 0; step < 100; step++) {
      let value = random(11);
      if (sinceZero * value > 2147483647) value = 0;
      sinceZero = value === 0 ? 1 : sinceZero * value;
      stream.push(value);
      instance.add(value);
      const count = 1 + random(stream.length);
      const expected = Number(stream.slice(-count).reduce((product, number) => product * BigInt(number), 1n));
      equal(instance.getProduct(count), expected, { stream, count });
    }
  }
});

test('3411: early stopping agrees with all subarrays using exact BigInt arithmetic', () => {
  const solve = load(3411, 'maxLength');
  const gcd = (a, b) => { while (b) [a, b] = [b, a % b]; return a; };
  assert.equal(solve([2, 3, 4, 5, 6]), 3);
  assert.equal(solve(Array(100).fill(1)), 100);
  assert.equal(solve(Array(100).fill(10)), 2);
  for (let trial = 0; trial < 250; trial++) {
    const values = Array.from({ length: 2 + random(30) }, () => 1 + random(10));
    let expected = 0;
    for (let left = 0; left < values.length; left++) {
      let product = 1n, common = 0n, multiple = 1n;
      for (let right = left; right < values.length; right++) {
        const number = BigInt(values[right]);
        product *= number;
        common = gcd(common, number);
        multiple = multiple / gcd(multiple, number) * number;
        if (product === common * multiple) expected = Math.max(expected, right - left + 1);
      }
    }
    equal(solve(values), expected, values);
  }
});

const loadUniqueSubarrayVariants = () => {
  const solutions = readEntry(3934).solutions;
  assert.deepEqual(solutions.map(solution => solution.title), ['Binary search + exact sequence IDs', 'Binary search + rolling hash', 'Simple suffix sorting + LCP', 'Optimized suffix array + LCP', 'Suffix automaton']);
  return solutions.map(({ title, code }) => {
    const declaration = code.match(/^(?:var (\w+) = function|function (\w+))\(/);
    const name = declaration?.[1] ?? declaration?.[2];
    assert.ok(name, 'Each saved implementation declares its entry function');
    return { title, solve: vm.runInNewContext(`${code}\n;${name}`, {}, { timeout: 1000 }) };
  });
};
const bruteSmallestUniqueSubarray = values => {
  for (let length = 1; length <= values.length; length++) {
    const frequencies = new Map();
    for (let start = 0; start + length <= values.length; start++) {
      const key = JSON.stringify(values.slice(start, start + length));
      frequencies.set(key, (frequencies.get(key) ?? 0) + 1);
    }
    if ([...frequencies.values()].includes(1)) return length;
  }
};
const rollingHashCode = () => readEntry(3934).solutions.find(solution => solution.title === 'Binary search + rolling hash').code;
const exactSequenceCode = () => readEntry(3934).solutions.find(solution => solution.title === 'Binary search + exact sequence IDs').code;

test('3934: all five implementations match exhaustive and randomized subarray counts', () => {
  const variants = loadUniqueSubarrayVariants();
  const cases = [[[1, 2, 1, 2, 1], 3], [[3, 3, 3], 3], [[2, 1, 2, 3, 3], 1], [[1, 1, 2, 2, 1], 2], [[1, 20, 2, 1, 20, 2], 2], [[100000], 1], [[100000, 99999, 100000, 99999], 2], [[1, 11, 11, 1, 11, 11], 2]];
  for (const [input, expected] of cases) for (const { solve } of variants) equal(solve(input), expected, input);
  for (let length = 1; length <= 6; length++) for (const input of arrays(length, 3)) {
    const expected = bruteSmallestUniqueSubarray(input);
    for (const { solve } of variants) equal(solve(input), expected, input);
  }
  const alphabet = [1, 2, 9994, 10001, 99999, 100000];
  for (let trial = 0; trial < 300; trial++) {
    const length = 1 + random(30);
    const period = 1 + random(8);
    const pattern = Array.from({ length: period }, () => alphabet[random(alphabet.length)]);
    const input = Array.from({ length }, (_, i) => trial % 2 === 0 ? pattern[i % period] : alphabet[random(alphabet.length)]);
    const before = [...input];
    const expected = bruteSmallestUniqueSubarray(input);
    for (const { solve } of variants) {
      equal(solve(input), expected, input);
      equal(input, before, 'Input must remain unchanged');
    }
  }
  // Direct window comparisons and copied suffixes are learning versions; stress the optimized variants.
  const optimized = new Set(['Optimized suffix array + LCP', 'Suffix automaton']);
  for (const { title, solve } of variants) {
    if (optimized.has(title)) assert.equal(solve(Array(10000).fill(7)), 10000);
  }
});

test('3934: exact sequence IDs check every length across power-of-two boundaries and overlapping blocks', () => {
  const code = exactSequenceCode();
  const result = 'return lo;';
  assert.ok(code.includes(result));
  let hasUnique;
  const inspect = check => { hasUnique = check; };
  const solve = vm.runInNewContext(`${code.replace(result, `inspect(hasUnique);\n    ${result}`)}\n;smallestUniqueSubarray`, { inspect }, { timeout: 1000 });
  const lengths = [1, 2, 3, 4, 5, 7, 8, 9, 15, 16, 17, 31, 32, 33, 63, 64, 65];
  const inputs = [
    [1, 2, 1, 2, 1],
    // The delimiter distinguishes [1,11] (twice) from [11,1] (once).
    [1, 11, 11, 1, 11, 11],
    [100000, 9994, 9994, 100000, 100000, 9994, 9994, 100000],
    [1, 9994, 100000, 10001, 1, 9994, 100000, 10001],
  ];
  for (const length of lengths) {
    inputs.push(Array(length).fill(100000));
    inputs.push(Array.from({ length }, (_, i) => [9994, 100000][i % 2]));
    inputs.push(Array.from({ length }, (_, i) => [9994, 100000, 1, 10001, 9994][i % 5]));
  }
  let checkedLengths = 0;
  for (const input of inputs) {
    equal(solve(input), bruteSmallestUniqueSubarray(input), input);
    for (let length = 1; length <= input.length; length++) {
      const windows = new Map();
      for (let start = 0; start + length <= input.length; start++) {
        const sequence = JSON.stringify(input.slice(start, start + length));
        windows.set(sequence, (windows.get(sequence) ?? 0) + 1);
      }
      const expected = [...windows.values()].includes(1);
      assert.equal(hasUnique(length), expected, JSON.stringify({ input, length }));
      checkedLengths++;
    }
  }
  assert.ok(checkedLengths > 1000, 'Check complete windows at every length, including overlapping first/last blocks');
});

test('3934: exact sequence IDs handle 100,000 repeated and high-cardinality values', () => {
  const solve = vm.runInNewContext(`${exactSequenceCode()}\n;smallestUniqueSubarray`, {}, { timeout: 1000 });
  const length = 100000;
  const cases = [
    // Every block at a level shares ID 0; the entire array is the only unique window.
    [Array(length).fill(100000), length],
    [Array.from({ length }, (_, i) => i + 1), 1],
    // Two equal blocks repeat every value, but their joining pair occurs once.
    [Array.from({ length }, (_, i) => i % (length / 2) + 1), 2],
    // Three remaining windows have counts 2 and 1; four have counts 2 and 2.
    [Array.from({ length }, (_, i) => i % 2 + 1), length - 2],
  ];
  for (const [input, expected] of cases) {
    const before = [...input];
    assert.equal(solve(input), expected, `Expected ${expected} for a 100,000-element input`);
    equal(input, before, 'Exact sequence IDs must not modify the input');
  }
});

test('3934: exact comparisons separate a real production-modulus hash collision', () => {
  const input = [1, 9994, 100000, 10001, 1, 9994, 100000, 10001];
  const base = 100001n;
  const modulus = 1000000007n;
  const first = 1n * base + 9994n;
  const second = 10001n * base + 1n;
  assert.equal(second - first, modulus);
  assert.equal(first % modulus, 109995n);
  assert.equal(second % modulus, 109995n);
  assert.equal(bruteSmallestUniqueSubarray(input), 2);
  for (const { solve } of loadUniqueSubarrayVariants()) equal(solve(input), 2, input);

  // Without comparing actual elements, [1,9994] (twice) hides [10001,1] (once).
  const code = rollingHashCode();
  const comparison = 'if (sameWindow(group.start, start)) {';
  assert.ok(code.includes(comparison));
  const hashOnly = vm.runInNewContext(`${code.replace(comparison, 'if (true) {')}\n;smallestUniqueSubarray`, {}, { timeout: 1000 });
  equal(hashOnly(input), 3, input);
});

test('3934: exact grouping remains correct with deliberately frequent modulo-7 collisions', () => {
  const code = rollingHashCode();
  const declaration = 'const MOD = 1000000007;';
  assert.ok(code.includes(declaration));
  const solve = vm.runInNewContext(`${code.replace(declaration, 'const MOD = 7;')}\n;smallestUniqueSubarray`, {}, { timeout: 1000 });
  for (let length = 1; length <= 6; length++) for (const input of arrays(length, 3)) {
    equal(solve(input), bruteSmallestUniqueSubarray(input), input);
  }
  for (const input of [[1, 6, 1, 6], [100000, 99999, 100000, 99999], [1, 9994, 100000, 10001, 1, 9994, 100000, 10001]]) {
    equal(solve(input), bruteSmallestUniqueSubarray(input), input);
  }
});

test('3934: every rolling hash matches independent BigInt arithmetic through modulo wraparound', () => {
  const code = rollingHashCode();
  const record = 'function recordWindow(start) {';
  assert.ok(code.includes(record));
  const previous = new Map();
  let largeOutgoing = 0;
  let negativeDifference = 0;
  let checkedWindows = 0;
  const inspectWindow = (start, length, hash, highestPower, base, modulus, nums) => {
    const exactBase = BigInt(base);
    const exactModulus = BigInt(modulus);
    let expected = 0n;
    for (let offset = 0; offset < length; offset++) expected = expected * exactBase + BigInt(nums[start + offset]);
    assert.equal(hash, Number(expected % exactModulus));
    assert.equal(highestPower, Number(exactBase ** BigInt(length - 1) % exactModulus));
    assert.ok(Number.isSafeInteger(hash) && hash >= 0 && hash < modulus);
    if (start > 0) {
      const rawOutgoing = nums[start - 1] * highestPower;
      assert.ok(Number.isSafeInteger(rawOutgoing));
      if (rawOutgoing >= modulus) largeOutgoing++;
      if (previous.get(length) - rawOutgoing % modulus < 0) negativeDifference++;
    }
    previous.set(length, hash);
    checkedWindows++;
  };
  const instrumented = code.replace(record, `${record}\n            inspectWindow(start, k, hash, power, BASE, MOD, nums);`);
  const solve = vm.runInNewContext(`${instrumented}\n;smallestUniqueSubarray`, { inspectWindow }, { timeout: 1000 });
  const inputs = [
    [1, 9994, 100000, 10001, 1, 9994, 100000, 10001],
    Array.from({ length: 40 }, (_, i) => [100000, 99999, 1, 9994, 10001][i % 5]),
    Array(40).fill(100000),
  ];
  for (const input of inputs) {
    previous.clear();
    equal(solve(input), bruteSmallestUniqueSubarray(input), input);
  }
  assert.ok(checkedWindows > 100, 'Validate each window in multiple binary-search iterations');
  assert.ok(largeOutgoing > 0, 'Exercise outgoing products that need modulo reduction');
  assert.ok(negativeDifference > 0, 'Exercise negative subtraction before modular normalization');
});

test('2076: each accepted request preserves every restricted separation', () => {
  const solve = load(2076, 'friendRequests');
  equal(solve(3, [[0, 1]], [[0, 2], [2, 1]]), [true, false]);
  equal(solve(3, [[0, 1]], [[1, 2], [0, 2]]), [true, false]);
  equal(solve(5, [[0, 1], [1, 2], [2, 3]], [[0, 4], [1, 2], [3, 1], [3, 4]]), [true, false, true, false]);
  equal(solve(4, [[0, 3]], [[0, 1], [2, 3], [1, 0], [3, 1], [2, 3]]), [true, true, true, false, true]);
  equal(solve(4, [], [[0, 1], [2, 0], [3, 2], [3, 0]]), [true, true, true, true]);
});

test('3360: the winner changes at each legal move threshold', () => {
  const solve = load(3360, 'canAliceWin');
  const thresholds = [10, 19, 27, 34, 40, 45, 49];
  for (let n = 1; n <= 50; n++) {
    const moves = thresholds.filter(total => total <= n).length;
    assert.equal(solve(n), moves % 2 === 1, 'n = ' + n);
  }
});

test('1357: one cashier discounts every nth entire bill, including repeat cycles', () => {
  const Cashier = load(1357, 'Cashier');
  const cashier = new Cashier(3, 25, [7, 2], [10, 30]);
  for (const expected of [70, 70, 52.5, 70, 70, 52.5]) {
    assert.equal(cashier.getBill([2, 7], [2, 1]), expected);
  }
  assert.equal(new Cashier(1, 100, [5], [25]).getBill([5], [3]), 0);
});

test('1201: rank counts shared multiples once and reaches the inclusive upper bound', () => {
  const solve = load(1201, 'nthUglyNumber');
  for (let a = 1; a <= 6; a++) {
    for (let b = 1; b <= 6; b++) {
      for (let c = 1; c <= 6; c++) {
        const multiples = Array.from({ length: 72 }, (_, i) => i + 1)
          .filter(x => x % a === 0 || x % b === 0 || x % c === 0);
        for (const rank of [1, 7, 12]) {
          assert.equal(solve(rank, a, b, c), multiples[rank - 1]);
        }
      }
    }
  }
  assert.equal(solve(22, 2, 3, 5), 30);
  assert.equal(solve(2, 1000000000, 1000000000, 1), 2);
  assert.equal(solve(1000000000, 2, 2, 2), 2000000000);
  assert.equal(solve(1000000000, 2, 217983653, 336916467), 1999999984);
});

test('1202: characters can move through chains but stay within their component', () => {
  const solve = load(1202, 'smallestStringWithSwaps');
  assert.equal(solve('dcab', [[0, 3], [1, 2]]), 'bacd');
  assert.equal(solve('dcab', [[0, 3], [1, 2], [0, 2]]), 'abcd');
  assert.equal(solve('cba', []), 'cba');
});

test('1203: grouped topological order handles parallel group edges and both kinds of cycles', () => {
  const solve = load(1203, 'sortItems');
  const groups = [0, 0, 1, 1, -1];
  const deps = [[], [], [0], [1], []];
  const order = Array.from(solve(5, 2, [...groups], deps));
  assert.deepEqual([...order].sort((a, b) => a - b), [0, 1, 2, 3, 4]);
  const position = item => order.indexOf(item);
  assert.equal(Math.abs(position(0) - position(1)), 1);
  assert.equal(Math.abs(position(2) - position(3)), 1);
  assert.ok(position(0) < position(2) && position(1) < position(3));
  equal(solve(2, 1, [0, 0], [[1], [0]]), [], 'item cycle');
  equal(solve(4, 2, [0, 0, 1, 1], [[], [2], [], [0]]), [], 'group cycle only');
});

test('3884: return the earliest mirrored match, including the center for odd lengths', () => {
  const firstMatchingIndex = load(3884, 'firstMatchingIndex');
  for (const [input, expected] of [
    ['abcacbd', 1], ['abc', 1], ['abcdab', -1], ['q', 0],
    ['abba', 0], ['abbz', 1], ['az', -1],
  ]) {
    assert.equal(firstMatchingIndex(input), expected, input);
  }
});

test('3561: remove the leftmost eligible pair, including wraparound and newly adjacent letters', () => {
  const resultingString = load(3561, 'resultingString');
  for (const [input, expected] of [
    ['abc', 'c'], ['adcb', ''], ['zadb', 'db'], ['az', ''],
    ['za', ''], ['cba', 'a'], ['aa', 'aa'], ['m', 'm'],
  ]) {
    assert.equal(resultingString(input), expected, input);
  }
});

test('2097: the arrangement connects every directed pair exactly once', () => {
  const solve = load(2097, 'validArrangement');
  const longChain = Array.from({ length: 100000 }, (_, i) => [i, i + 1]).reverse();
  for (const pairs of [
    [[0, 1000000000]],
    [[5, 1], [4, 5], [11, 9], [9, 4]],
    [[1, 3], [3, 2], [2, 1]],
    [[1, 2], [1, 3], [2, 1]],
    longChain,
  ]) {
    // The problem guarantees distinct directed pairs.
    const remaining = new Set(pairs.map(pair => JSON.stringify(pair)));
    const route = solve(pairs);
    assert.equal(route.length, pairs.length);
    for (let i = 0; i < route.length; i++) {
      assert.ok(remaining.delete(JSON.stringify(route[i])), 'Each output pair must be an unused input pair');
      if (i > 0) assert.equal(route[i - 1][1], route[i][0]);
    }
    assert.equal(remaining.size, 0);
  }
});

test('2086: share a bucket on the right and fall back to the left at a boundary', () => {
  const minimumBuckets = load(2086, 'minimumBuckets');
  for (const [row, expected] of [
    ['H..H', 2], ['.H.H.', 1], ['.HHH.', -1], ['.H.H..H', 2],
    ['H', -1], ['.', 0], ['H.', 1], ['.H', 1], ['HH.', -1],
  ]) {
    assert.equal(minimumBuckets(row), expected, row);
  }
});

test('2256: floor each average, score the empty suffix, and keep the earliest minimum', () => {
  const solve = load(2256, 'minimumAverageDifference');
  for (const [nums, expected] of [
    [[2, 5, 3, 9, 5, 3], 3], [[0], 0], [[0, 2], 1],
    [[2, 1, 0], 1], [[0, 2, 1, 1], 1],
  ]) {
    assert.equal(solve(nums), expected, JSON.stringify(nums));
  }
  const large = Array(100000).fill(99999);
  large[0] = 100000;
  assert.equal(solve(large), 1);
});

test('2301: each pattern position can use one direct mapping independently', () => {
  const solve = load(2301, 'matchReplacement');
  for (const [s, sub, mappings, expected] of [
    ['fool3e7bar', 'leet', [['e', '3'], ['t', '7'], ['t', '8']], true],
    ['fooleetbar', 'f00l', [['o', '0']], false],
    ['Fool33tbaR', 'leetd', [['e', '3'], ['t', '7'], ['t', '8'], ['d', 'b'], ['p', 'b']], true],
    ['c', 'a', [['a', 'b'], ['b', 'c']], false],
    ['abc', 'aaa', [['a', 'b'], ['a', 'c']], true],
    ['aaab', 'aab', [], true],
    ['aXb', 'ab', [], false],
    ['ABC', 'abc', [], false],
  ]) {
    assert.equal(solve(s, sub, mappings), expected, JSON.stringify([s, sub, mappings]));
  }
});

test('2295: track the current position when a vacated value appears again', () => {
  const solve = load(2295, 'arrayChange');
  for (const [nums, operations, expected] of [
    [[1, 2, 4, 6], [[1, 3], [4, 7], [6, 1]], [3, 2, 7, 1]],
    [[1, 2], [[1, 3], [2, 1], [3, 2]], [2, 1]],
    [[95, 7, 13], [[7, 1000000], [13, 7], [7, 21], [1000000, 13]], [95, 13, 21]],
    [[1], [[1, 1000000], [1000000, 1]], [1]],
  ]) {
    equal(solve([...nums], operations), expected, [nums, operations]);
  }
});

test('3983: allow at most one substitution and match each character to a distinct position', () => {
  const solve = load(3983, 'canMakeSubsequence');
  for (const [s, t, expected] of [
    ['cat', 'chat', true], ['plane', 'apple', false],
    ['ace', 'abcde', true], ['q', 'z', true], ['ab', 'a', false],
    ['ab', 'cba', true], ['abz', 'xacbq', true],
    ['aba', 'aab', false], ['aaa', 'abb', false],
  ]) {
    assert.equal(solve(s, t), expected, JSON.stringify([s, t]));
  }
});

test('3732: keep the two largest magnitudes at distinct indices, including ties', () => {
  const solve = load(3732, 'maxProduct');
  for (const [nums, expected] of [
    [[-5, 7, 0], 3500000], [[-4, -2, -1, -3], 1200000], [[0, 10, 0], 0],
    [[-9, 9, 1], 8100000], [[-8, 1, -8], 6400000], [[0, 0, 0], 0],
    [[-100000, 100000, 0], 1000000000000000],
    [[0, 99999, -99999], 999980000100000],
  ]) {
    assert.equal(solve(nums), expected, JSON.stringify(nums));
  }
});

test('1844: shift each digit from its own preceding letter and preserve a trailing letter', () => {
  const solve = load(1844, 'replaceDigits');
  for (const [s, expected] of [
    ['a1c1e1', 'abcdef'], ['a1b2c3d4e', 'abbdcfdhe'],
    ['z', 'z'], ['z0q9x', 'zzqzx'], ['q9'.repeat(50), 'qz'.repeat(50)],
  ]) {
    assert.equal(solve(s), expected, s);
  }
});

test('2088: count every fertile height in both orientations and exclude holes', () => {
  const solve = load(2088, 'countPyramids');
  for (const [grid, expected] of [
    [[[0, 1, 1, 0], [1, 1, 1, 1]], 2],
    [[[1, 1, 1], [1, 1, 1]], 2],
    [[[1, 1, 1, 1, 0], [1, 1, 1, 1, 1], [1, 1, 1, 1, 1], [0, 1, 0, 0, 1]], 13],
    [[[0, 1, 0], [1, 0, 1]], 0],
    [[[1, 1, 1]], 0], [[[1], [1], [1]], 0],
    [Array.from({ length: 3 }, () => Array(5).fill(1)), 14],
  ]) {
    assert.equal(solve(grid), expected, JSON.stringify(grid));
  }
});

test('1992: find inclusive farmland bounds and keep diagonal groups separate', () => {
  const solve = load(1992, 'findFarmland');
  for (const [land, expected] of [
    [[[1, 0, 0], [0, 1, 1], [0, 1, 1]], [[0, 0, 0, 0], [1, 1, 2, 2]]],
    [[[1, 1], [1, 1]], [[0, 0, 1, 1]]],
    [[[0]], []],
    [
      [
        [1, 1, 1, 0, 0, 0, 1],
        [0, 0, 0, 1, 1, 0, 1],
        [0, 0, 0, 1, 1, 0, 1],
        [1, 1, 0, 1, 1, 0, 1],
      ],
      [[0, 0, 0, 2], [0, 6, 3, 6], [1, 3, 3, 4], [3, 0, 3, 1]],
    ],
  ]) {
    const groups = solve(land).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    equal(groups, expected, land);
  }
});

function bruteEditableSubarray(nums, replacements, isValid) {
  const candidate = [...nums];
  let best = 1;
  for (let edit = 0; edit < nums.length; edit++) {
    for (const value of replacements) {
      candidate[edit] = value;
      for (let left = 0; left + best < nums.length; left++) {
        for (let right = left + best + 1; right <= nums.length; right++) {
          if (isValid(candidate.slice(left, right))) best = right - left;
        }
      }
    }
    candidate[edit] = nums[edit];
  }
  return best;
}

function checkStoredSolutions(id, name, cases) {
  const solve = load(id, name);
  for (const [index, item] of cases.entries()) {
    const args = structuredClone(item.slice(0, -1));
    assert.equal(solve(...args), item.at(-1), `${name} JavaScript case ${index + 1}`);
  }
  const { pythonCode } = readEntry(id).solutions[0];
  const runner = `
import json, sys
from typing import List

code, method, cases = json.load(sys.stdin)
exec(code)
solve = getattr(Solution(), method)
for index, item in enumerate(cases, start=1):
    expected = item[-1]
    actual = solve(*item[:-1])
    assert actual == expected, (method, index, actual, expected)
`;
  const result = spawnSync('python3', ['-c', runner], {
    input: JSON.stringify([pythonCode, name, cases]), encoding: 'utf8', timeout: 20000,
  });
  if (result.error) throw result.error;
  assert.equal(result.status, 0, result.stderr);
}

test('3738: one integer replacement can connect non-decreasing runs across a drop', () => {
  const cases = [
    [[1, 2, 3, 1, 2], 4], [[2, 2, 2, 2, 2], 5], [[-1000000000], 1],
    [[1, 2, 9, 3, 3, 4], 6], [[3, 4, 1, 2], 3], [[4, 3, 2, 1], 2],
    [[1000000000, -1000000000, -1000000000], 3],
  ];
  const nonDecreasing = window => window.every((x, i) => i === 0 || window[i - 1] <= x);
  // A feasible replacement can always equal a neighbor, including at an endpoint.
  for (let length = 1; length <= 6; length++) {
    for (const values of arrays(length, 3)) {
      const nums = values.map(x => x - 2);
      cases.push([nums, bruteEditableSubarray(nums, [-1, 0, 1], nonDecreasing)]);
    }
  }
  const long = Array.from({ length: 100000 }, (_, i) => i);
  long[50000] = -1000000000;
  cases.push([long, long.length], [Array.from({ length: 100000 }, (_, i) => -i), 2]);
  checkStoredSolutions(3738, 'longestSubarray', cases);
});

test('3872: one change must yield a single integer common difference throughout the subarray', () => {
  const cases = [
    [[9, 7, 5, 10, 1], 5], [[1, 2, 6, 7], 3], [[1, 2, 99, 5, 6], 3],
    [[8, 6, 99, 2], 4], [[5, 5, 99, 5, 5], 5], [[99, 3, 6, 9], 4],
    [[1, 3, 5, 100000], 4], [[1, 3, 5, 7, 9], 5],
  ];
  const arithmetic = window => window.every((x, i) => i < 2 || x - window[i - 1] === window[1] - window[0]);
  // Interior repairs stay between neighbors. At an endpoint, extrapolating from
  // two untouched values in [1, 4] can require values from -2 through 7.
  const replacements = Array.from({ length: 10 }, (_, i) => i - 2);
  for (let length = 4; length <= 6; length++) {
    for (const nums of arrays(length, 4)) {
      cases.push([nums, bruteEditableSubarray(nums, replacements, arithmetic)]);
    }
  }
  const long = Array.from({ length: 100000 }, (_, i) => 100000 - i);
  long[50000] = 100000;
  cases.push([long, long.length], [Array.from({ length: 100000 }, (_, i) => i % 2 ? 100000 : 1), 3]);
  checkStoredSolutions(3872, 'longestArithmetic', cases);
});

test('3500: minimum cost matches every cut pattern under the original one-based block prices', () => {
  function minimumByEnumeration(nums, cost, k) {
    let best = Infinity;
    for (let mask = 0; mask < 2 ** (nums.length - 1); mask++) {
      let ordinal = 1;
      let prefix = 0;
      let blockCost = 0;
      let total = 0;
      for (let i = 0; i < nums.length; i++) {
        prefix += nums[i];
        blockCost += cost[i];
        if (i === nums.length - 1 || (mask & (1 << i)) !== 0) {
          total += (prefix + k * ordinal) * blockCost;
          blockCost = 0;
          ordinal++;
        }
      }
      best = Math.min(best, total);
    }
    return best;
  }
  const cases = [
    [[3, 1, 4], [4, 6, 6], 1, 110],
    [[4, 8, 5, 1, 14, 2, 2, 12, 1], [7, 2, 8, 4, 2, 2, 1, 1, 2], 7, 985],
    [[1000], [1000], 1000, 2000000],
  ];
  for (let n = 1; n <= 5; n++) {
    for (const nums of arrays(n, 2)) {
      for (const cost of arrays(n, 2)) {
        for (const k of [1, 3, 1000]) {
          cases.push([nums, cost, k, minimumByEnumeration(nums, cost, k)]);
        }
      }
    }
  }
  for (let trial = 0; trial < 100; trial++) {
    const n = 6 + random(5);
    const nums = Array.from({ length: n }, () => 1 + random(1000));
    const cost = Array.from({ length: n }, () => 1 + random(1000));
    const k = 1 + random(1000);
    cases.push([nums, cost, k, minimumByEnumeration(nums, cost, k)]);
  }
  // With k=1 and every input value 1000, adding a cut saves at least
  // 1,000,000 on the preceding part and adds at most 999,000 to later weights.
  // Singleton j therefore contributes (1000*j + j)*1000, for j = 1..1000.
  cases.push([Array(1000).fill(1000), Array(1000).fill(1000), 1, 501000500000]);
  checkStoredSolutions(3500, 'minimumCost', cases);
});

test('1961: accept exactly the strings formed by complete initial words', () => {
  const words = ['a', 'b', 'ab', 'ba', 'aa', 'bb'];
  const cases = [
    ['iloveleetcode', ['i', 'love', 'leetcode', 'apples'], true],
    ['iloveleetcode', ['apples', 'i', 'love', 'leetcode'], false],
    ['a'.repeat(1000), Array(100).fill('a'.repeat(20)), true],
    ['a'.repeat(999), Array(100).fill('a'.repeat(20)), false],
  ];
  for (const a of words) for (const b of words) for (const c of words) {
    const valid = new Set([a, a + b, a + b + c]);
    for (let length = 1; length <= 6; length++) {
      for (const bits of arrays(length, 2)) {
        const s = bits.map(bit => bit === 1 ? 'a' : 'b').join('');
        cases.push([s, [a, b, c], valid.has(s)]);
      }
    }
  }
  checkStoredSolutions(1961, 'isPrefixString', cases);
});

test('2104: maximum and minimum contributions agree with every short subarray, including ties', () => {
  const cases = [
    [[1, 3, 3], 4],
    [[4, -2, -3, 4, 1], 59],
    [Array.from({ length: 1000 }, (_, i) => i % 2 ? 1e9 : -1e9), 1000 * 999 * 1e9],
  ];
  for (let n = 1; n <= 7; n++) for (const values of arrays(n, 3)) {
    const nums = values.map(x => x - 2);
    let total = 0;
    for (let start = 0; start < n; start++) for (let end = start + 1; end <= n; end++) {
      const window = nums.slice(start, end);
      total += Math.max(...window) - Math.min(...window);
    }
    cases.push([nums, total]);
  }
  checkStoredSolutions(2104, 'subArrayRanges', cases);
});

test('2060: signed gaps agree with independently expanded strings and all digit splits', () => {
  // Expand short inputs literally. Each question mark can match any single letter.
  function expand(s) {
    if (!s) return [''];
    if (!/^[0-9]/.test(s)) return expand(s.slice(1)).map(tail => s[0] + tail);
    const options = [];
    for (let k = 1; k <= s.length && /^\d+$/.test(s.slice(0, k)); k++) {
      const prefix = '?'.repeat(Number(s.slice(0, k)));
      for (const tail of expand(s.slice(k))) options.push(prefix + tail);
    }
    return options;
  }
  const matches = (a, b) => a.length === b.length &&
    [...a].every((c, i) => c === '?' || b[i] === '?' || c === b[i]);
  const cases = [
    ['internationalization', 'i18n', true],
    ['l123e', '44', true],
    ['a5b', 'c5b', false],
    ['a12b', 'a9xyzb', true],
    ['111b', '12c', false],
    ['999', '99', false],
    ['999a'.repeat(10), '999a'.repeat(10), true],
    ['a'.repeat(40), '39a', true],
  ];
  const decoded = new Map();
  for (let n = 1; n <= 3; n++) for (const values of arrays(n, 4)) {
    const s = values.map(x => 'ab12'[x - 1]).join('');
    decoded.set(s, expand(s));
  }
  for (const [a, first] of decoded) for (const [b, second] of decoded) {
    cases.push([a, b, first.some(x => second.some(y => matches(x, y)))]);
  }
  checkStoredSolutions(2060, 'possiblyEquals', cases);
});
