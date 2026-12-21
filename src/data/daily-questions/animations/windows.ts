import { lesson, range, row, story } from './story';

function unique(nums: number[]) {
  const { show, end } = story();
  const n = nums.length,
    levels = [nums];
  show(
    [2, 3],
    [3, 4],
    'Name each block',
    'length 1   ·   ID = value',
    'Equal blocks get the same ID. Start with single numbers, then double the block length.',
    [row('nums', nums), row('IDs', nums)],
  );
  for (let len = 2; len <= n; len *= 2) {
    const prev = levels[levels.length - 1],
      half = len / 2;
    const ids: number[] = [],
      map = new Map<string, number>();
    for (let i = 0; i + len <= n; i++) {
      const j = i + half,
        key = prev[i] + ',' + prev[j];
      const seen = map.has(key);
      if (!seen) map.set(key, map.size);
      const id = map.get(key)!;
      ids.push(id);
      show(
        seen ? [10, 11, 12, 13, 16] : [12, 13, 14, 16],
        seen ? [11, 12, 14] : [11, 12, 13, 14],
        `Join two halves · length ${len}`,
        `(${key}) → ID ${id}`,
        seen
          ? 'We already saw this pair of IDs. Reuse its name.'
          : `This pair is new at length ${len}. Give it the next ID.`,
        [
          row('nums', nums, undefined, { band: [i, i + len - 1] }),
          row('len ' + half, prev, [i, j], { slots: n }),
          row('len ' + len, ids, i, { slots: n }),
        ],
      );
    }
    levels.push(ids);
  }
  let lo = 1,
    hi = n,
    first = 0;
  show(
    [36, 37],
    [29, 30],
    'Search for the shortest length',
    `1 ≤ length ≤ ${n}`,
    'A unique block stays unique if we extend it. That lets us use binary search.',
    [row('nums', nums), row('length', range(n, 1))],
  );
  while (lo < hi) {
    const k = Math.floor((lo + hi) / 2),
      level = Math.floor(Math.log2(k)),
      len = 2 ** level,
      ids = levels[level];
    const counts = new Map<string, number>(),
      pairs: string[] = [];
    show(
      [21, 22, 23],
      [19, 20, 21],
      `Try length ${k}`,
      `use two length-${len} IDs`,
      len === k
        ? 'The first and last blocks coincide. Use the same ID twice.'
        : 'Take a block from each end. They overlap, so together they cover the entire window.',
      {
        bounds: [lo, k, hi],
        rows: [row('nums', nums, undefined, { band: [0, k - 1] }), row('IDs', ids, [0, k - len], { slots: n })],
      },
    );
    for (let i = 0; i + k <= n; i++) {
      const j = i + k - len,
        key = ids[i] + ',' + ids[j];
      counts.set(key, (counts.get(key) ?? 0) + 1);
      pairs.push(key);
      show(
        [26, 27, 28, 29],
        [23, 24, 25],
        `Count the window at ${i}`,
        `(${key})   ·   count = ${counts.get(key)}`,
        `Read the IDs at ${i} and ${j}. Every copy of [${nums.slice(i, i + k).join(', ')}] has this same pair.`,
        [
          row('nums', nums, undefined, { band: [i, i + k - 1] }),
          row('IDs', ids, [i, j], { slots: n }),
          row('pairs', pairs, i, { slots: n }),
          row(
            'counts',
            pairs.map((p) => counts.get(p)!),
            i,
            { slots: n },
          ),
        ],
      );
    }
    const uniqueAt = pairs.findIndex((key) => counts.get(key) === 1);
    const match = uniqueAt >= 0;
    show(
      match ? 32 : 34,
      match ? 27 : 28,
      match ? 'A window occurs once' : 'Every window repeats',
      `length ${k}   ·   ${match ? 'yes' : 'no'}`,
      match
        ? `Only the window starting at ${uniqueAt} has this pair. Length ${k} works.`
        : 'Each pair occurs at least twice. No window of this length is unique.',
      [
        row('nums', nums, undefined, { band: match ? [uniqueAt, uniqueAt + k - 1] : undefined }),
        row('pairs', pairs, uniqueAt, { slots: n }),
        row(
          'counts',
          pairs.map((p) => counts.get(p)!),
          uniqueAt,
          { slots: n },
        ),
      ],
    );
    if (match) {
      first = uniqueAt;
      hi = k;
    } else lo = k + 1;
    show(
      match ? 41 : 43,
      match ? 34 : 36,
      match ? 'Try a shorter window' : 'Try a longer window',
      `${lo} ≤ length ≤ ${hi}`,
      match
        ? 'Keep this length as the upper bound. Smaller lengths may work too.'
        : 'All shorter lengths also fail. Move the lower bound up.',
      [
        row('length', range(n, 1), undefined, {
          band: [lo - 1, hi - 1],
          dim: range(n).filter((i) => i < lo - 1 || i >= hi),
        }),
      ],
    );
  }
  return end(
    46,
    37,
    lo,
    `[${nums.slice(first, first + lo).join(', ')}] occurs once. Every shorter window repeats.`,
    [row('nums', nums, undefined, { band: [first, first + lo - 1], good: range(lo, first) })],
  );
}

const python = `class Solution:
    def smallestUniqueSubarray(self, nums):
        n = len(nums)
        levels = [nums]
        length = 2
        while length <= n:
            half = length // 2
            prev = levels[-1]
            ids, names = [], {}
            for i in range(n - length + 1):
                key = (prev[i], prev[i + half])
                if key not in names:
                    names[key] = len(names)
                ids.append(names[key])
            levels.append(ids)
            length *= 2

        def hasUnique(k):
            level = k.bit_length() - 1
            length = 2 ** level
            ids = levels[level]
            counts = {}
            for i in range(n - k + 1):
                key = (ids[i], ids[i + k - length])
                counts[key] = counts.get(key, 0) + 1
            if 1 in counts.values():
                return True
            return False
        lo = 1
        hi = n
        while lo < hi:
            mid = (lo + hi) // 2
            if hasUnique(mid):
                hi = mid
            else:
                lo = mid + 1
        return lo`;

export const windows = {
  3934: {
    ...lesson(
      'Find the shortest unique window',
      unique,
      [[1, 2, 1, 2, 1]],
      ['Only the whole array', [4, 4, 4, 4]],
      ['One unique number', [3, 5, 3]],
    ),
    python,
  },
};
