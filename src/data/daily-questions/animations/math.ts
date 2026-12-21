import { lesson, range, row, story, type Board } from './story';

function multiples(n: number, a: number, b: number, c: number) {
  const { show, end } = story();
  // The example divisors are small, so even their product fits in a safe integer.
  const gcd = (x: number, y: number): number => (y === 0 ? x : gcd(y, x % y));
  const lcm = (x: number, y: number) => (x / gcd(x, y)) * y;
  const divisors = [a, b, c],
    pairs = [lcm(a, b), lcm(a, c), lcm(b, c)],
    all = lcm(pairs[0], c);
  const rows = [row('divisor', divisors), row('pairs', pairs), row('all', [all])];
  show(
    [22, 23, 24, 25],
    [13, 14, 15, 16],
    'Find the overlaps',
    `LCM(${divisors.join(', ')}) = ${all}`,
    'A multiple of two divisors appears in both lists. Their least common multiple tells us where they overlap.',
    rows,
  );
  let lo = 1,
    hi = 2_000_000_000,
    explained = false;
  show(
    [42, 43],
    [26, 27],
    'Search for the first valid number',
    `target count = ${n}`,
    `Find the smallest limit that includes at least ${n} numbers divisible by any of these divisors.`,
    [row('divisor', divisors), row('low', [lo]), row('high', [hi])],
  );
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    const count = (d: number) => Math.floor(mid / d);
    const singles = divisors.map(count),
      duplicates = pairs.map(count);
    const sum = singles.reduce((a, b) => a + b),
      overlap = duplicates.reduce((a, b) => a + b);
    const total = sum - overlap + count(all);
    const view = (label: string, values: number[]): Board => ({
      bounds: [lo, mid, hi],
      rows: [row(label, values), row('need', [n])],
    });
    if (!explained && mid <= 60) {
      explained = true;
      show(
        47,
        30,
        'Zoom in on one count',
        `mid = ${mid}`,
        `How many numbers from 1 to ${mid} are multiples of ${a}, ${b} or ${c}?`,
        view('divisor', divisors),
      );
      show(
        29,
        19,
        'Count each list',
        `${singles.join(' + ')} = ${sum}`,
        'Divide by each divisor and round down. A shared number was counted more than once.',
        view('counts', singles),
      );
      show(
        [32, 33, 34],
        [20, 21, 22],
        'Subtract the overlaps',
        `${sum} − ${overlap} = ${sum - overlap}`,
        `Subtract the counts for multiples of ${pairs.join(', ')}. A number in all three lists now counts zero times.`,
        view('shared', duplicates),
      );
      show(
        [37, 39],
        [23, 24],
        'Restore the triple overlap',
        `${sum - overlap} + ${count(all)} = ${total}`,
        `Add back the multiples of ${all} once. Now each number counts exactly once.`,
        view('count', [total]),
      );
    }
    const enough = total >= n;
    show(
      [47, 49, enough ? 50 : 52],
      [30, 31, enough ? 32 : 34],
      enough ? 'Keep the lower half' : 'Rule out the lower half',
      `${total} ${enough ? '≥' : '<'} ${n}`,
      enough
        ? `Enough numbers qualify. Keep ${mid} as the new high and look for a smaller limit.`
        : `Too few qualify. The answer must be at least ${mid + 1}.`,
      view('count', [total]),
    );
    if (enough) hi = mid;
    else lo = mid + 1;
  }
  return end(56, 36, lo, `The bounds meet at ${lo}. This is the first limit with ${n} qualifying numbers.`, {
    bounds: [lo, lo, hi],
    rows: [row('divisor', divisors, undefined, { good: range(3).filter((i) => lo % divisors[i] === 0) })],
  });
}

function products(nums: number[]) {
  const { show, end } = story();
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
    show(
      [18, 19, 20, 21],
      [5, 6],
      'Start a new range',
      `start = ${i}   ·   best = ${best}`,
      'Grow from this index. Look for a product equal to the GCD times the LCM.',
      [row('nums', nums, i), row('best', [best])],
    );
    for (let j = i; j < nums.length; j++) {
      const x = nums[j];
      prod *= x;
      g = gcd(g, x);
      l = (l / gcd(l, x)) * x;
      const target = g * l;
      show(
        [25, 26, 27, 29],
        [8, 9, 10, 11],
        `Include ${x}`,
        `${prod} ${prod === target ? '=' : prod > target ? '>' : '<'} ${g} × ${l}`,
        `The product is ${prod}. The GCD times the LCM is ${target}.`,
        view(j),
      );
      if (prod === target) {
        const longer = j - i + 1 > best;
        if (longer) {
          best = j - i + 1;
          start = i;
        }
        show(
          [31, 32],
          [12, 13],
          longer ? 'Save a longer match' : 'Keep the best length',
          `length = ${j - i + 1}   ·   best = ${best}`,
          'The two sides match. Try extending the range again.',
          view(j),
        );
      } else if (prod > target) {
        show(
          [33, 34],
          [14, 15],
          'Stop this range',
          `${prod} > ${target}`,
          'The LCM can only grow as fast as the product. The GCD cannot increase, so this range can never catch up.',
          view(j),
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
  const { show, end } = story();
  let prefix = [1];
  const result: number[] = [];
  const view = (i: number, k?: number) => [
    row('stream', nums, k ? undefined : i, {
      dim: range(nums.length - i - 1, i + 1),
      band: k ? [nums.length - k, nums.length - 1] : undefined,
    }),
    row('prefix', prefix, prefix.length - 1, { read: k ? prefix.length - 1 - k : -1 }),
    row('answers', result),
  ];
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
    show(
      zero ? 20 : [23, 24, 25],
      zero ? 14 : 15,
      zero ? 'The range crosses zero' : 'Divide out the earlier numbers',
      zero ? `${k} > ${count}   →   0` : `${prefix[count]} ÷ ${denom} = ${answer}`,
      zero
        ? 'The selected numbers include a zero. Their product is zero.'
        : `The prefix before this range is ${denom}. Dividing cancels those earlier factors.`,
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
