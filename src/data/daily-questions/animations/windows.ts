import { lesson, range, row, story } from './story';

function unique(nums: number[]) {
  const { show, idea, end } = story();
  const n = nums.length,
    levels = [nums];
  // Display the raw windows before introducing the compact names used by the solution.
  const windows = (k: number) => range(n - k + 1).map((i) => nums.slice(i, i + k));
  const byHand = (k: number) => {
    const values = windows(k);
    const copies = values.map((v) => values.filter((t) => t.every((x, j) => x === v[j])).length);
    return {
      rows: values.map((v, i) =>
        row(`at ${i}`, v, undefined, {
          offset: i,
          slots: n,
          result: copies[i] === 1 ? 'once' : `${copies[i]} copies`,
          good: copies[i] === 1 ? range(k) : [],
          read: copies[i] > 1 && v.every((x, j) => x === values[0][j]) ? range(k) : [],
          columnLabels: range(n).map(String),
        }),
      ),
      note: `Each row is a window of length ${k}`,
    };
  };
  show(
    1,
    2,
    'Find a slice that occurs once',
    'Start with single numbers',
    'Slide one place at a time. A window is a contiguous slice. Even overlapping copies count.',
    [
      row('nums', nums),
      row('first', [nums[0]], 0, { slots: n }),
      row('next', [nums[1]], 0, { slots: n, offset: 1 }),
    ],
  );
  for (let k = 1; k <= n; k++) {
    const board = byHand(k),
      hit = board.rows.find((r) => r.result === 'once');
    (hit ? idea : show)(
      1,
      2,
      `Compare length ${k} by hand`,
      hit ? `[${hit.cells.join(', ')}] occurs once` : 'Every window repeats',
      hit
        ? `The window at index ${hit.offset} occurs only once. No shorter window works.`
        : `The first row appears again. Every window repeats, so try length ${k + 1}.`,
      board,
    );
    if (hit) break;
  }
  show(
    [2, 3],
    [3, 4],
    'Give equal pieces the same ID',
    'Length 1 · ID = value',
    'Repeated comparisons are slow. Name each piece once, then use two names for a longer window.',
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
        seen ? [13, 16] : [13, 14, 16],
        seen ? [12, 14] : [12, 13, 14],
        `Join two halves · length ${len}`,
        `(${key}) → ID ${id}`,
        seen
          ? 'We already saw this pair of IDs. Reuse its name.'
          : `The highlighted halves make a new block. Its name at length ${len} is ID ${id}.`,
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
    'A longer slice containing a unique one is also unique. Binary search can skip lengths.',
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
    if (len < k) {
      const start = k - len;
      show(
        [21, 22, 23],
        [19, 20, 21],
        'Cover the window from both ends',
        `[${nums.slice(0, k).join(', ')}] → (${ids[0]}, ${ids[start]})`,
        'The gold cells overlap. The two pieces cover every position, so their IDs identify the full window.',
        {
          rows: [
            row('window', nums.slice(0, k), undefined, { slots: k, result: `length ${k}` }),
            row('left', nums.slice(0, len), range(len - start, start), { slots: k, result: `ID ${ids[0]}` }),
            row('right', nums.slice(start, k), range(len - start), {
              slots: k,
              offset: start,
              result: `ID ${ids[start]}`,
            }),
          ],
          note: 'Compare the pair of IDs in this order',
        },
      );
    }
    for (let i = 0; i + k <= n; i++) {
      const j = i + k - len,
        key = ids[i] + ',' + ids[j];
      counts.set(key, (counts.get(key) ?? 0) + 1);
      pairs.push(key);
      show(
        [28, 29],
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
    byHand(lo),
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
