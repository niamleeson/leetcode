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
    'Read from left to right',
    'seenB = false',
    'Watch for the first b. Once it appears, every remaining letter must be b.',
    view(),
  );
  for (const [i, ch] of [...s].entries()) {
    if (ch === 'b') {
      const newB = first < 0;
      if (newB) first = i;
      (newB ? idea : show)(
        [5, 6],
        [5, 6],
        newB ? 'Remember the first b' : 'Another b is fine',
        'seenB = true',
        newB
          ? `The first b is at index ${i}. A single a anywhere after this point would break the rule.`
          : 'Only b is allowed from here on.',
        view(i),
      );
    } else if (first >= 0) {
      return end(
        [8, 9],
        [7, 8],
        false,
        `This a at index ${i} comes after the b at index ${first}. We can stop here.`,
        view(i, true),
      );
    } else {
      show(
        [4, 5, 8],
        [4, 5, 7],
        'An a is allowed',
        `s[${i}] = a`,
        'We have not seen a b yet. Keep going.',
        view(i),
      );
    }
  }
  return end(13, 9, true, 'We reached the end without finding an a after a b.', view());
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
    'Look at pairs',
    'changes = 0',
    'Every even-length block starts on a pair boundary. The two bits in each pair must match.',
    view(),
  );
  for (let i = 0; i < s.length; i += 2) {
    const different = s[i] !== s[i + 1];
    (i === 0 ? idea : show)(
      [4, 5],
      [4, 5],
      `Compare positions ${i} and ${i + 1}`,
      `${s[i]} ${different ? '≠' : '='} ${s[i + 1]}`,
      different
        ? 'An even block cannot end inside this pair. Flip either bit to make them match.'
        : 'Both bits match, so this pair can stand alone as an even block. No flip needed.',
      view(i),
    );
    if (different) {
      flips.push(i + 1);
      fixed[i + 1] = s[i];
      show(
        6,
        6,
        'Count one flip',
        `changes = ${flips.length}`,
        'For example, flip the second bit. The code only needs the count.',
        view(i),
      );
    }
  }
  return end(
    10,
    7,
    flips.length,
    'Each mismatched pair needs exactly one change. All the pairs now match.',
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
    'Track both ends',
    '2 edits   ·   3 choices',
    'We can make two numbers equal, so the smallest gap becomes zero. Now shrink the full range.',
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
      `Read ${x}`,
      `smallest = ${small[0]}   ·   largest = ${large[0]}`,
      'Keep the three smallest in rising order and the three largest in falling order.',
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
      choices[i],
      `${b} − ${a} = ${b - a}`,
      `Copy the nearest kept values. A repeated number makes the smallest gap 0. The range is ${b - a}.`,
      trial(i),
    );
  }
  const best = Math.min(...gaps),
    k = gaps.indexOf(best);
  return end([15, 16 + k], [10, 11 + k], best, choices[k] + '. This gives the narrowest range.', trial(k, true));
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
