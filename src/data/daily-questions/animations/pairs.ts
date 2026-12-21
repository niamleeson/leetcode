import { lesson, range, row, story } from './story';

function ordered(s: string) {
  const { show, idea, end } = story();
  let first = -1;
  const view = (i?: number, fail = false) => [
    row('letters', s, i, {
      read: first,
      bad: fail ? [first, i!] : undefined,
      link: fail ? [first, i!] : undefined,
      cuts: first > 0 ? [first] : undefined,
      good: i === undefined && first >= 0 ? range(first) : undefined,
    }),
    row('seen b', [first >= 0 ? 'true' : 'false']),
  ];
  show(
    2,
    3,
    'What would break the order?',
    'seenB = false',
    'A letter “a” anywhere after a “b” would break it. Scan from the left and remember the first “b”.',
    view(),
  );
  for (const [i, ch] of [...s].entries()) {
    if (ch === 'b') {
      const newB = first < 0;
      if (newB) first = i;
      (newB ? idea : show)(
        [5, 6],
        [5, 6],
        newB ? 'What changes at the first “b”?' : 'Is another “b” allowed?',
        'seenB = true',
        newB
          ? `We found it at index ${i}. The bottom row switches to true. From here on we can only accept “b”.`
          : `Yes. The “b” at index ${i} keeps the order intact. We still remember the first one at index ${first}.`,
        view(i),
      );
    } else if (first >= 0) {
      return end(
        [8, 9],
        [7, 8],
        false,
        `False. Follow the arrow. The “b” at index ${first} comes before the “a” at index ${i}.`,
        view(i, true),
      );
    } else {
      show(
        [4, 5, 8],
        [4, 5, 7],
        `Is the “a” at index ${i} allowed?`,
        `s[${i}] = a`,
        i === 0
          ? 'Yes. We started with “a”, so there is no earlier “b” to worry about.'
          : `Yes. All ${i + 1} letters so far are “a”. The bottom row still says false.`,
        view(i),
      );
    }
  }
  return end(13, 9, true, 'True. All the letters “a” came before the first “b”, so the order holds.', view());
}
const orderedPython = `class Solution:
    def checkString(self, s):
        seenB = False
        for char in s:
            if char == 'b':
                seenB = True
            if char == 'a' and seenB:
                return False
        return True`;

function changes(s: string) {
  const { show, idea, end } = story();
  const cuts = range(s.length / 2 - 1, 1).map((i) => i * 2);
  const fixed = [...s],
    flips: number[] = [];
  const view = (i?: number) => [
    row('bits', s, i === undefined ? undefined : [i, i + 1], { cuts }),
    row('one fix', fixed, undefined, { good: flips, cuts }),
    row('changes', [flips.length]),
  ];
  show(
    2,
    3,
    'Why split the bits into pairs?',
    'changes = 0',
    'Each block needs an even number of identical bits. It can only end between pairs.',
    view(),
  );
  for (let i = 0; i < s.length; i += 2) {
    const different = s[i] !== s[i + 1];
    (i === 0 ? idea : show)(
      [4, 5],
      [4, 5],
      `Do we need a flip at ${i} or ${i + 1}?`,
      `${s[i]} ${different ? '≠' : '='} ${s[i + 1]}`,
      different
        ? 'Yes. One bit is zero and the other is one. Flip either bit and the pair will match.'
        : `No. Both bits are ${s[i]}. This pair already works as an even block on its own.`,
      view(i),
    );
    if (different) {
      flips.push(i + 1);
      fixed[i + 1] = s[i];
      show(
        6,
        6,
        'What if we flip the second bit?',
        `changes = ${flips.length}`,
        `At index ${i + 1}, change ${s[i + 1]} to ${s[i]}. Now both bits match. Add one to our total.`,
        view(i),
      );
    }
  }
  return end(
    10,
    7,
    flips.length,
    flips.length
      ? `Return ${flips.length}. Each mismatched pair needed one flip, and the second row shows those fixes.`
      : 'Return zero. Every pair matched from the start.',
    view(),
  );
}
const changesPython = `class Solution:
    def minChanges(self, s):
        changes = 0
        for i in range(0, len(s), 2):
            if s[i] != s[i + 1]:
                changes += 1
        return changes`;

function extremes(nums: number[]) {
  const { show, idea, end } = story();
  const small: number[] = [],
    large: number[] = [];
  const view = (i?: number) => [
    row('nums', nums, i, { dim: i === undefined ? [] : range(nums.length - 1 - i, i + 1) }),
    row('small', small),
    row('large', large),
  ];
  show(
    [2, 3],
    [3, 4],
    'Why focus on the two ends?',
    '2 edits   ·   3 choices',
    'Copy a value to make the smallest gap zero. Then bring the lowest and highest values closer.',
    view(),
  );
  for (const [i, x] of nums.entries()) {
    small.push(x);
    small.sort((a, b) => a - b);
    if (small.length > 3) small.pop();
    large.push(x);
    large.sort((a, b) => b - a);
    if (large.length > 3) large.pop();
    show(
      [10, 11, 12],
      [8, 9],
      i === 0
        ? 'Which row gets the first number?'
        : i === 1
          ? 'Why keep three at each end?'
          : nums[i - 1] === x
            ? `Do we keep the second ${x}?`
            : `Where does ${x} fit?`,
      `smallest = ${small[0]}   ·   largest = ${large[0]}`,
      i === 0
        ? `Both. So far ${x} is the smallest value and the largest value.`
        : i === 1
          ? 'Change both low values and the third becomes the new minimum. The same goes for the top end.'
          : nums[i - 1] === x
            ? `Yes. The two copies of ${x} are separate numbers. We could change one and keep the other.`
            : small.includes(x) && large.includes(x)
              ? `${x} fits in both rows. It is among the three smallest values and the three largest so far.`
              : small.includes(x)
                ? `${x} goes in the small row. The three largest values are all bigger than ${x}.`
                : `${x} goes in the large row. The three smallest values are all less than ${x}.`,
      view(i),
    );
  }
  const gaps: number[] = [];
  // Display a concrete edit. The solution only tracks the three values at each end.
  const sorted = [...nums].sort((a, b) => a - b);
  const trial = (i: number, done = false) => {
    const indices = [...range(2 - i), ...range(i, nums.length - i)];
    const changed = sorted.map((x, j) => (j < 2 - i ? small[2 - i] : j >= nums.length - i ? large[i] : x));
    return [
      row('sorted', sorted, indices),
      row('edited', changed, undefined, { good: indices }),
      row('gaps', gaps, done ? undefined : i, { good: done ? i : undefined, slots: 3 }),
    ];
  };
  const choices = ['Change the two smallest', 'Change one at each end', 'Change the two largest'];
  for (let i = 0; i < 3; i++) {
    const a = small[2 - i],
      b = large[i];
    gaps.push(b - a);
    (i === 1 ? idea : show)(
      16 + i,
      11 + i,
      [
        'What if we raise both low values?',
        'What if we change one at each end?',
        'What if we lower both high values?',
      ][i],
      `${b} − ${a} = ${b - a}`,
      i === 1
        ? `Raise the lowest to ${a} and lower the highest to ${b}. We now have equal neighbors and a range of ${b - a}.`
        : i === 0
          ? `Copy ${a} into the first two slots. Our smallest value is now ${a}, and the largest stays at ${b}.`
          : `Copy ${b} into the last two slots. The largest is now ${b}, leaving a range of ${b - a}.`,
      trial(i),
    );
  }
  const best = Math.min(...gaps),
    k = gaps.indexOf(best);
  return end(
    [15, 16 + k],
    [10, 11 + k],
    best,
    `Return ${best}. ${choices[k]}. ${gaps.filter((v) => v === best).length > 1 ? 'The next choice ties this score.' : 'That gives the smallest of the three gaps.'}`,
    trial(k, true),
  );
}
const extremesPython = `class Solution:
    def minimizeSum(self, nums):
        small = []
        large = []
        for num in nums:
            small.append(num)
            small = sorted(small)[:3]
            large.append(num)
            large = sorted(large, reverse=True)[:3]
        return min(
            large[0] - small[2],
            large[1] - small[1],
            large[2] - small[0],
        )`;

export const pairs = {
  2124: {
    ...lesson(
      'Watch for an a after a b',
      ordered,
      ['abab'],
      ['Already ordered', 'aaabb'],
      ['Starts with b', 'bba'],
    ),
    python: orderedPython,
  },
  2914: {
    ...lesson('Make every pair match', changes, ['1001'], ['No changes', '0011'], ['One mismatch', '111000']),
    python: changesPython,
  },
  2567: {
    ...lesson(
      'Shrink the range with two edits',
      extremes,
      [[1, 4, 7, 8, 5]],
      ['Two low outliers', [1, 2, 8, 8, 9]],
      ['One at each end', [1, 6, 7, 8, 20]],
    ),
    python: extremesPython,
  },
};
