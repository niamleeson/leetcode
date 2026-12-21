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
    'What makes a window unique?',
    'Start with single numbers',
    'It appears just once. Slide a window along neighboring numbers and find the shortest one with no copy.',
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
      k === 1 ? 'Does any number appear just once?' : `Is any window of length ${k} unique?`,
      hit ? `[${hit.cells.join(', ')}] occurs once` : 'Every window repeats',
      hit
        ? `Yes. The green row starts at index ${hit.offset} and has no copy. ${k === 1 ? 'One number is enough.' : 'Every shorter window repeats.'}`
        : k === 1
          ? 'No. Every number appears at least twice. Try looking at pairs.'
          : `No. Even overlapping copies count. Each row has a match, so try length ${k + 1}.`,
      board,
    );
    if (hit) break;
  }
  show(
    [2, 3],
    [3, 4],
    'How can we compare windows faster?',
    'Length 1 · ID = value',
    'Give equal pieces the same ID. For a single number, use the number itself. Then join pieces in pairs.',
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
        `How do we label the block at ${i}?`,
        `(${key}) → ID ${id}`,
        seen
          ? `Use ID ${id} again. The two highlighted halves match the pair we saw at index ${ids.indexOf(id)}.`
          : `The two highlighted halves form a new pair. Give this block of ${len} numbers ID ${id}.`,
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
    'Can we skip some lengths?',
    `1 ≤ length ≤ ${n}`,
    'Yes. Extending a unique slice keeps it unique. A copy of the longer slice would repeat the shorter one.',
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
      `How can we test length ${k}?`,
      `use two length-${len} IDs`,
      len === k
        ? 'One saved block covers the entire window. Use its ID twice, once for each end.'
        : `Take ${len} numbers from each end. The two blocks overlap and leave no gaps.`,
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
        'Does the overlap cause a problem?',
        `[${nums.slice(0, k).join(', ')}] → (${ids[0]}, ${ids[start]})`,
        'No. The gold cells belong to both pieces. Together the two IDs tell us every number in the window.',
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
        `Is the pair at index ${i} new?`,
        `(${key})   ·   count = ${counts.get(key)}`,
        counts.get(key) === 1
          ? `Yes. Read the IDs ${ids[i]} and ${ids[j]} in order. This is the first copy of that pair.`
          : `No. The pair matches the one at index ${pairs.indexOf(key)}. The count for every copy rises to ${counts.get(key)}.`,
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
      `Does length ${k} work?`,
      `length ${k}   ·   ${match ? 'yes' : 'no'}`,
      match
        ? `Yes. The count at index ${uniqueAt} is one. Only the highlighted window has that pair of IDs.`
        : 'No. Every count in the bottom row is at least two. Each window has a copy.',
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
      lo === hi
        ? 'Which length is left?'
        : match
          ? 'Can we try a shorter window?'
          : 'Which lengths can we rule out?',
      `${lo} ≤ length ≤ ${hi}`,
      lo === hi
        ? match
          ? `Length ${lo} works and nothing shorter is left to try.`
          : `Length ${k} failed. Only ${lo} remains, and we already know it works.`
        : match
          ? `Yes. Keep ${k} as our longest candidate and look for a shorter one in the highlighted range.`
          : `Length ${k} fails, so anything shorter fails too. Move the left edge up to ${lo}.`,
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
    `Return ${lo}. The window at index ${first} occurs once. ${lo === 1 ? 'One number is enough.' : 'Every shorter window repeats.'}`,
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
