import { lesson, range, row, story, type Board } from './story';

function multiples(n: number, a: number, b: number, c: number) {
  const { show, idea, end } = story();
  const gcd = (x: number, y: number): number => (y === 0 ? x : gcd(y, x % y));
  const lcm = (x: number, y: number) => (x / gcd(x, y)) * y;
  const divisors = [a, b, c],
    pairs = [lcm(a, b), lcm(a, c), lcm(b, c)],
    all = lcm(pairs[0], c);
  const total = (ns: number[]) => ns.reduce((x, y) => x + y, 0);
  const small = range(6, 1);
  const hits = small.map((x) => divisors.filter((d) => x % d === 0).length);
  const match = range(small.length).filter((i) => hits[i] > 0);
  const lists = divisors.map((d) =>
    row(
      `× ${d}`,
      small.map((x) => (x % d === 0 ? x : '·')),
      undefined,
      { read: range(6).filter((i) => small[i] % d === 0), dim: range(6).filter((i) => small[i] % d !== 0) },
    ),
  );
  const repeats = range(6).filter((i) => hits[i] > 1);
  show(
    1,
    2,
    'List the first few numbers',
    `Find qualifying number ${n}`,
    `Check 1 through 6. Keep each number divisible by ${a}, ${b} or ${c}.`,
    {
      rows: [row('number', small, undefined, { columnLabels: small.map(String), good: match }), ...lists],
      note: 'Each row marks multiples of one divisor',
    },
  );
  idea(
    29,
    19,
    'Count each number once',
    `${total(hits)} hits → ${match.length} numbers`,
    `Look down the columns. ${small[repeats[0]]} appears ${hits[repeats[0]] === 2 ? 'twice' : 'three times'} but takes just one place in the answer.`,
    {
      rows: [
        ...lists.map((r) => ({
          ...r,
          columnLabels: small.map(String),
          hot: repeats.filter((i) => r.cells[i] !== '·'),
        })),
        row(
          'keep',
          small.map((x, i) => (hits[i] ? x : '·')),
          undefined,
          { good: match },
        ),
      ],
      note: 'Gold marks repeated hits',
    },
  );
  show(
    [22, 23, 24, 25],
    [13, 14, 15, 16],
    'Where do two lists meet?',
    `LCM(${a}, ${b}) = ${pairs[0]}`,
    `${pairs[0]} is the first positive multiple shared by ${a} and ${b}. Every multiple of ${pairs[0]} appears in both lists.`,
    {
      rows: [row('pair', [`${a},${b}`, `${a},${c}`, `${b},${c}`], 0), row('first', pairs, 0)],
      note: 'LCM = least common multiple',
    },
  );
  show(
    [32, 33, 34],
    [20, 21, 22],
    'What if all three lists match?',
    '3 hits − 3 pairs = 0',
    `${all} belongs to all three lists. Removing one copy for each pair removes all three copies.`,
    {
      rows: [
        row('divisor', divisors),
        row('hits', [all, all, all], undefined, { good: [0, 1, 2] }),
        row(
          'remove',
          pairs.map(() => all),
          undefined,
          { bad: [0, 1, 2] },
        ),
      ],
      note: `First shared by all three = ${all}`,
    },
  );
  const singles = divisors.map((d) => all / d),
    shared = pairs.map((d) => all / d);
  show(
    [37, 39],
    [23, 24],
    'Put one copy back',
    `${total(singles)} − ${total(shared)} + 1 = ${total(singles) - total(shared) + 1}`,
    `Up to ${all}, add the three counts, subtract pair overlaps and restore the one triple match.`,
    {
      rows: [
        row('counts', singles, undefined, { result: `+ ${total(singles)}` }),
        row('pairs', shared, undefined, { result: `− ${total(shared)}` }),
        row('all 3', [all], 0, { result: '+ 1' }),
      ],
      note: `Count through ${all}   ·   divide and round down`,
    },
  );
  let lo = 1,
    hi = 2_000_000_000;
  show(
    [42, 43],
    [26, 27],
    'Find the first useful limit',
    `Target = ${n} distinct numbers`,
    `Raising the limit can only add matches. Search for the first limit with at least ${n}.`,
    [row('low', [lo]), row('high', [hi])],
  );
  // Carry out every probe, summarizing the long run of identical early reductions.
  let skipped = 0;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    const count = (d: number) => Math.floor(mid / d);
    const perList = divisors.map(count),
      perPair = pairs.map(count);
    const matches = total(perList) - total(perPair) + count(all);
    const view: Board = { bounds: [lo, mid, hi], rows: [row('count', [matches]), row('need', [n])] };
    if (mid > 60 && hi < 2_000_000_000 && matches >= n) {
      skipped++;
      hi = mid;
      continue;
    }
    if (skipped) {
      show(
        [46, 47, 49, 50],
        [29, 30, 31, 32],
        'Skip repeated halvings',
        `${skipped} more cuts → high = ${hi}`,
        `Every midpoint still had at least ${n} matches. The code kept halving. Now try ${mid}.`,
        { bounds: [lo, mid, hi], rows: [row('need', [n])] },
      );
      show(
        29,
        19,
        'Count through the midpoint',
        `${perList.join(' + ')} = ${total(perList)}`,
        `Divide ${mid} by each divisor and round down. Shared multiples still appear more than once.`,
        { bounds: [lo, mid, hi], rows: [row('divisor', divisors), row('hits', perList)] },
      );
      show(
        [32, 33, 34],
        [20, 21, 22],
        'Subtract the pair overlaps',
        `${total(perList)} − ${total(perPair)} = ${total(perList) - total(perPair)}`,
        'Each pair shares every multiple of its LCM. Subtract the three counts below.',
        { bounds: [lo, mid, hi], rows: [row('LCM', pairs), row('shared', perPair)] },
      );
      show(
        [37, 39],
        [23, 24],
        'Restore triple matches',
        `${total(perList) - total(perPair)} + ${count(all)} = ${matches}`,
        `Add back the multiples of ${all}. This gives the distinct count through ${mid}.`,
        view,
      );
      skipped = 0;
    }
    const enough = matches >= n;
    show(
      [47, 49, enough ? 50 : 52],
      [30, 31, enough ? 32 : 34],
      enough ? 'Keep the midpoint and below' : 'Go above the midpoint',
      `${matches} ${enough ? '≥' : '<'} ${n}`,
      enough
        ? `${mid} is big enough. Keep it and try a smaller limit.`
        : `Only ${matches} qualify. The answer must be at least ${mid + 1}.`,
      view,
    );
    if (enough) hi = mid;
    else lo = mid + 1;
  }
  return end(56, 36, lo, `${lo - 1} includes just ${n - 1} matches. ${lo} adds the one we need.`, {
    bounds: [lo, lo, hi],
    rows: [row('divisor', divisors, undefined, { good: range(3).filter((i) => lo % divisors[i] === 0) })],
  });
}

function products(nums: number[]) {
  const { show, idea, end } = story();
  const gcd = (x: number, y: number): number => (y ? gcd(y, x % y) : x);
  let best = 0,
    start = 0;
  for (let i = 0; i < nums.length; i++) {
    let prod = 1,
      g = 0,
      l = 1;
    const view = (j: number) => [
      row('nums', nums, j, { band: [i, j] }),
      row('product', [prod]),
      row('GCD', [g]),
      row('LCM', [l]),
    ];
    if (i === 0)
      show(
        [18, 19, 20, 21],
        [5, 6],
        'Start a new range',
        `start = ${i}   ·   best = ${best}`,
        'GCD is the largest shared divisor. LCM is the smallest shared multiple. Multiply them.',
        [row('nums', nums, i), row('best', [best])],
      );
    for (let j = i; j < nums.length; j++) {
      const x = nums[j];
      prod *= x;
      g = gcd(g, x);
      l = (l / gcd(l, x)) * x;
      const target = g * l;
      const equal = prod === target;
      (i === 0 && j === 1 ? idea : show)(
        [25, 26, 27, 29],
        [8, 9, 10, 11],
        j === i && i > 0 ? `Start again at index ${i}` : `Include ${x}`,
        `${prod} ${equal ? '=' : prod > target ? '>' : '<'} ${g} × ${l}`,
        i === 0 && j === 1
          ? `${nums[0]} × ${nums[1]} = ${prod}. For two values, the GCD and LCM always multiply to that same number.`
          : equal
            ? `Both sides equal ${prod}. The highlighted range qualifies.`
            : `Compare the product ${prod} with GCD × LCM, which is ${target}.`,
        view(j),
      );
      if (prod === target) {
        const longer = j - i + 1 > best;
        if (longer) {
          best = j - i + 1;
          start = i;
          show(
            [31, 32],
            [12, 13],
            'Save a longer match',
            `length = ${j - i + 1}   ·   best = ${best}`,
            'The two sides match. Try extending the range again.',
            {
              rows: [row('nums', nums, undefined, { good: range(best, start) }), row('best', [best], 0)],
              note: `${prod} = ${g} × ${l}`,
            },
          );
        }
      } else if (prod > target) {
        show(
          [33, 34],
          [14, 15],
          'Stop this range',
          `${prod} > ${target}`,
          'Adding x multiplies the product by x. The LCM grows by at most x, and the GCD cannot grow.',
          [
            row('nums', nums, undefined, { bad: range(j - i + 1, i) }),
            row('product', [prod], undefined, { bad: 0 }),
            row('GCD×LCM', [target]),
          ],
        );
        break;
      }
    }
  }
  return end(39, 16, best, `A longest match starts at index ${start} and uses ${best} values.`, [
    row('nums', nums, undefined, { good: range(best, start), band: [start, start + best - 1] }),
  ]);
}

const productPython = `from math import gcd, lcm
class Solution:
    def maxLength(self, nums):
        best = 0
        for i in range(len(nums)):
            prod, g, l = 1, 0, 1
            for j in range(i, len(nums)):
                prod *= nums[j]
                g = gcd(g, nums[j])
                l = lcm(l, nums[j])
                target = g * l
                if prod == target:
                    best = max(best, j - i + 1)
                elif prod > target:
                    break
        return best`;

function stream(nums: number[], queries: number[]) {
  const { show, idea, end } = story();
  let prefix = [1];
  const result: number[] = [];
  const view = (i: number, k?: number) => {
    const base = i + 1 - (prefix.length - 1);
    const boundary = k ? nums.length - k : -1;
    const slots = nums.length + 1;
    return [
      row('stream', nums, k ? undefined : i, {
        slots,
        offset: 1,
        columnLabels: ['', ...range(nums.length).map(String)],
        dim: range(nums.length - i - 1, i + 1),
        bad: k && boundary < base ? base - 1 : undefined,
        read: k && boundary >= base ? range(boundary - base, base) : undefined,
        band: k ? [boundary, nums.length - 1] : undefined,
      }),
      row('prefix', prefix, prefix.length - 1, { slots, offset: base, read: k ? boundary - base : -1 }),
      row('answers', result),
    ];
  };
  show(
    3,
    3,
    'Start with an empty product',
    'prefix = [1]',
    'Store the product so far after each addition. A zero starts a fresh list.',
    view(-1),
  );
  for (const [i, x] of nums.entries()) {
    if (!x) {
      prefix = [1];
      show(
        [7, 8, 9],
        [6, 7],
        'Reset at zero',
        'prefix = [1]',
        'Any range crossing this zero has product zero. Only keep products after it.',
        view(i),
      );
    } else {
      const prev = prefix[prefix.length - 1];
      prefix.push(prev * x);
      show(
        [12, 13],
        [8, 9],
        `Add ${x}`,
        `${prev} × ${x} = ${prev * x}`,
        'Multiply the last prefix by the new number. Append the result.',
        view(i),
      );
    }
  }
  const count = prefix.length - 1;
  for (const k of queries) {
    const last = nums.length - 1;
    show(
      [17, 19],
      [12, 13],
      `Ask for the last ${k}`,
      `k = ${k}   ·   count = ${count}`,
      `We have ${count} numbers since the last reset. Does the range cross a zero?`,
      view(last, k),
    );
    const zero = k > count,
      denom = prefix[count - k],
      answer = zero ? 0 : prefix[count] / denom;
    result.push(answer);
    (result.length === 1 ? idea : show)(
      zero ? 20 : [23, 24, 25],
      zero ? 14 : 15,
      zero ? 'The range crosses zero' : 'Divide out the earlier numbers',
      zero ? `${k} > ${count}   →   0` : `${prefix[count]} ÷ ${denom} = ${answer}`,
      zero
        ? 'The selected numbers include a zero. Their product is zero.'
        : k === count
          ? 'The range starts at the reset. Divide by the starting product of 1.'
          : `Divide out ${nums.slice(last + 1 - count, last + 1 - k).join(' × ')}. Only the selected factors ${nums.slice(-k).join(' × ')} remain.`,
      view(last, k),
    );
  }
  const k = queries[queries.length - 1];
  return end(
    k > count ? 20 : 25,
    k > count ? 14 : 15,
    result,
    'Each answer is the product of the last k numbers for that query.',
    view(nums.length - 1, k),
    `answers = [${result.join(', ')}]`,
  );
}

const streamPython = `class ProductOfNumbers:
    def __init__(self):
        self.prefix = [1]

    def add(self, num):
        if num == 0:
            self.prefix = [1]
        else:
            self.prefix.append(self.prefix[-1] * num)

    def getProduct(self, k):
        count = len(self.prefix) - 1
        if k > count:
            return 0
        return self.prefix[count] // self.prefix[count - k]`;

export const math = {
  1201: lesson(
    'Count multiples with binary search',
    multiples,
    [22, 2, 3, 5],
    ['Shared factors', 5, 2, 4, 6],
    ['Equal divisors', 4, 3, 3, 3],
  ),
  3411: {
    ...lesson(
      'Compare the product with GCD × LCM',
      products,
      [[2, 3, 4, 5, 6]],
      ['All ones', [1, 1, 1]],
      ['Repeated factors', [2, 2, 2]],
    ),
    python: productPython,
  },
  1352: {
    ...lesson(
      'Keep products since the last zero',
      stream,
      [
        [3, 0, 2, 5, 4],
        [2, 4],
      ],
      ['No zeros', [2, 3, 4], [1, 3]],
      ['Ends in zero', [4, 5, 0], [1, 2]],
    ),
    python: streamPython,
  },
};
