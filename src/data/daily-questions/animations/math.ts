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
    'Which numbers qualify?',
    `Find qualifying number ${n}`,
    a === c
      ? `All three rows use ${a}. Keep each multiple of ${a} just once, starting with ${a} and ${2 * a}.`
      : `Look at 1 through 6. Keep a number if ${a}, ${b}, or ${c} divides it evenly.`,
    {
      rows: [row('number', small, undefined, { columnLabels: small.map(String), good: match }), ...lists],
      note: 'Each row marks multiples of one divisor',
    },
  );
  idea(
    29,
    19,
    `How often should we count ${small[repeats[0]]}?`,
    `${total(hits)} hits → ${match.length} numbers`,
    `Just once. Look down its column. ${small[repeats[0]]} shows up ${hits[repeats[0]] === 2 ? 'twice' : 'three times'} but gets one spot in the bottom row.`,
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
    `Why add ${all} back once?`,
    `${total(singles)} − ${total(shared)} + 1 = ${total(singles) - total(shared) + 1}`,
    `We took out all three copies of ${all}. Putting one back brings our count to ${total(singles) - total(shared) + 1}.`,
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
    'Why can we search by halves?',
    `Target = ${n} distinct numbers`,
    `Raising the limit can’t remove a match. We want the smallest limit that gives us ${n} matches.`,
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
        'Why did the high end shrink?',
        `${skipped} more cuts → high = ${hi}`,
        `We kept finding at least ${n} matches. After ${skipped} more cuts, the high end is ${hi}. Now try ${mid}.`,
        { bounds: [lo, mid, hi], rows: [row('need', [n])] },
      );
      show(
        29,
        19,
        `How many hits through ${mid}?`,
        `${perList.join(' + ')} = ${total(perList)}`,
        `Divide ${mid} by each divisor and round down. We get ${total(perList)} hits, including repeats.`,
        { bounds: [lo, mid, hi], rows: [row('divisor', divisors), row('hits', perList)] },
      );
      show(
        [32, 33, 34],
        [20, 21, 22],
        'How many overlaps do we remove?',
        `${total(perList)} − ${total(perPair)} = ${total(perList) - total(perPair)}`,
        `The bottom row counts the multiples each pair shares. Subtract all ${total(perPair)} overlaps.`,
        { bounds: [lo, mid, hi], rows: [row('LCM', pairs), row('shared', perPair)] },
      );
      show(
        [37, 39],
        [23, 24],
        'What’s the count without repeats?',
        `${total(perList) - total(perPair)} + ${count(all)} = ${matches}`,
        `Put back one copy of each multiple of ${all}. Now we have ${matches} distinct numbers through ${mid}.`,
        view,
      );
      skipped = 0;
    }
    const enough = matches >= n;
    show(
      [47, 49, enough ? 50 : 52],
      [30, 31, enough ? 32 : 34],
      mid > 60 ? 'Can we lower the upper limit?' : `Does ${mid} give us enough matches?`,
      `${matches} ${enough ? '≥' : '<'} ${n}`,
      enough
        ? mid > 60
          ? `Yes. Even halfway up, we have far more than ${n} matches. Cut away the upper half.`
          : `Yes. We need ${n} and have ${matches}. Keep ${mid} as the upper limit in case it’s the first one that works.`
        : `No. Only ${matches} qualify, and we need ${n}. Raise the lower limit to ${mid + 1}.`,
      view,
    );
    if (enough) hi = mid;
    else lo = mid + 1;
  }
  return end(
    56,
    36,
    lo,
    `Return ${lo}. Through ${lo - 1} we have only ${n - 1} matches, and ${lo} brings the count to ${n}.`,
    {
      bounds: [lo, lo, hi],
      rows: [row('divisor', divisors, undefined, { good: range(3).filter((i) => lo % divisors[i] === 0) })],
    },
  );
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
        'What makes a range count?',
        `start = ${i}   ·   best = ${best}`,
        'Its product must equal the largest shared divisor times the smallest shared multiple. Start with one number.',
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
        j === i ? `Does ${x} alone count?` : `Does including ${x} work?`,
        `${prod} ${equal ? '=' : prod > target ? '>' : '<'} ${g} × ${l}`,
        i === 0 && j === 1
          ? `Yes. ${nums[0]} times ${nums[1]} gives ${prod}. For any pair, the bottom two numbers always give the same product.`
          : equal
            ? `Yes. The bottom two numbers, ${g} and ${l}, multiply to ${prod}. That matches the highlighted product.`
            : `No. The product is ${prod}, while the bottom two numbers multiply to ${target}.`,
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
            'What’s the best length now?',
            `length = ${j - i + 1}   ·   best = ${best}`,
            `The highlighted stretch has length ${best}. Both products match, so we can save this new best.`,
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
          'Why can we stop here?',
          `${prod} > ${target}`,
          `${prod} already exceeds ${target}. Each new factor multiplies the product in full. The other side can’t catch up.`,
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
  return end(
    39,
    16,
    best,
    `Return ${best}. The highlighted range starts at index ${start}, and no longer range passed the test.`,
    [row('nums', nums, undefined, { good: range(best, start), band: [start, start + best - 1] })],
  );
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
    'Why start the product at 1?',
    'prefix = [1]',
    'Multiplying by 1 leaves the first number unchanged. The middle row will store each running product.',
    view(-1),
  );
  for (const [i, x] of nums.entries()) {
    if (!x) {
      prefix = [1];
      show(
        [7, 8, 9],
        [6, 7],
        'Why start over at zero?',
        'prefix = [1]',
        'Any range that includes this zero has product zero. Restart at 1 to track just the numbers after it.',
        view(i),
      );
    } else {
      const prev = prefix[prefix.length - 1];
      prefix.push(prev * x);
      show(
        [12, 13],
        [8, 9],
        `How does ${x} change the product?`,
        `${prev} × ${x} = ${prev * x}`,
        `Multiply the last product, ${prev}, by ${x}. Write ${prev * x} below the new number.`,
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
      k === 1 ? 'Is the last number zero?' : `Do the last ${k} include a zero?`,
      `k = ${k}   ·   count = ${count}`,
      k > count
        ? count === 0
          ? `Yes. The very last number is zero, so the bracket includes it.`
          : `Yes. Only ${count} numbers follow the last zero, and we need ${k}. The bracket reaches that zero.`
        : `No. The last ${count} numbers are all nonzero, so the bracket stays within the current row of products.`,
      view(last, k),
    );
    const zero = k > count,
      denom = prefix[count - k],
      answer = zero ? 0 : prefix[count] / denom;
    result.push(answer);
    (result.length === 1 ? idea : show)(
      zero ? 20 : [23, 24, 25],
      zero ? 14 : 15,
      zero ? 'What does that zero do?' : 'How do we isolate the bracket?',
      zero ? `${k} > ${count}   →   0` : `${prefix[count]} ÷ ${denom} = ${answer}`,
      zero
        ? 'It makes the whole product zero. Record 0 in the answers row without dividing.'
        : k === count
          ? `We want the whole run. Divide ${prefix[count]} by the starting value, 1, and we keep ${answer}.`
          : `Divide ${prefix[count]} by ${denom}, the product just before the bracket. That leaves ${nums.slice(-k).join(' times ')}${k === 1 ? '' : `, or ${answer}`}.`,
      view(last, k),
    );
  }
  const k = queries[queries.length - 1];
  return end(
    k > count ? 20 : 25,
    k > count ? 14 : 15,
    result,
    `Read the bottom row in order. The two requested products are ${result.join(' and ')}.`,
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
