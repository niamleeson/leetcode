import { lesson, range, row, story, type Edge } from './story';

function subtrees(parent: number[], s: string) {
  const { show, idea, end } = story();
  const nodes = [...s].map((ch, i) => i + ch),
    kids = nodes.map(() => [] as number[]);
  const chosen = parent.slice(),
    size = nodes.map(() => 1);
  const visited: number[] = [];
  for (let i = 1; i < nodes.length; i++) kids[parent[i]].push(i);
  const view = (active?: number, focus?: Edge) => {
    const levels: number[][] = [];
    function place(i: number, level: number) {
      (levels[level] ??= []).push(i);
      chosen.forEach((p, j) => {
        if (p === i) place(j, level + 1);
      });
    }
    place(0, 0);
    const edges = chosen.slice(1).map((p, i): Edge => [p, i + 1]);
    return {
      graph: { nodes, edges, active, levels, focus, visited },
      rows: [row('size', size, active, { read: focus })],
    };
  };
  show(
    [6, 7],
    [3, 4, 5, 6],
    'Start with the original tree',
    'size = 1 per node',
    'Each circle shows a node number and its letter. Each node counts itself first.',
    view(),
  );
  let foundMove = false;
  function dfs(u: number, last: Map<string, number>) {
    const ch = s[u],
      match = last.get(ch),
      p = match ?? parent[u];
    const ancestors = [u];
    for (let a = parent[u]; a !== -1; a = parent[a]) ancestors.unshift(a);
    const highlight = !foundMove && (p !== parent[u] || u === nodes.length - 1);
    if (highlight) foundMove = true;
    (highlight ? idea : show)(
      [12, 13, 15],
      [9, 10],
      `Visit ${nodes[u]}`,
      match === undefined ? `no earlier ${ch} on this path` : `nearest ${ch} = node ${match}`,
      u === 0
        ? 'The root has no parent. Save its letter for the nodes below.'
        : match === undefined
          ? `No ancestor has this letter. Keep parent ${p}.`
          : p === parent[u]
            ? 'The current parent is already the nearest match.'
            : `Follow the original path upward. The first ${ch} is at node ${p}, above parent ${parent[u]}.`,
      {
        ...view(u),
        rows: [
          row(
            'old path',
            ancestors.map((i) => nodes[i]),
            ancestors.length - 1,
            { good: ancestors.indexOf(match ?? -1) },
          ),
          row('parent', [parent[u] === -1 ? '—' : parent[u], '→', p === -1 ? '—' : p], 2),
        ],
      },
    );
    if (p !== parent[u]) {
      chosen[u] = p;
      show(
        16,
        10,
        'Choose a new parent',
        `parent of ${u}   ·   ${parent[u]} → ${p}`,
        `Node ${p} will receive this subtree’s size. We still search children using the original tree.`,
        view(u, [p, u]),
      );
    }
    last.set(ch, u);
    for (const v of kids[u]) {
      show(
        [20, 22, 23],
        [11, 12, 13],
        'Follow an original edge',
        `${nodes[u]} → ${nodes[v]}`,
        'Give this child its own copy of the path. Its siblings will never count as ancestors.',
        view(v, [u, v]),
      );
      dfs(v, new Map(last));
    }
    visited.push(u);
    if (p !== -1) {
      const before = size[p];
      size[p] += size[u];
      show(
        [27, 28],
        [14, 15],
        `Add node ${u}’s subtree`,
        `size[${p}] = ${before} + ${size[u]} = ${size[p]}`,
        `All children of node ${u} are done. Send its size to node ${p} exactly once.`,
        view(p, [p, u]),
      );
    }
  }
  dfs(0, new Map());
  return end(33, 18, size, 'Read the final sizes in node-number order. The root counts every node.', view());
}
const treePython = `class Solution:
    def findSubtreeSizes(self, parent, s):
        kids = [[] for _ in parent]
        size = [1] * len(parent)
        for u in range(1, len(parent)):
            kids[parent[u]].append(u)

        def dfs(u, last):
            ch = s[u]
            p = last.get(ch, parent[u])
            last[ch] = u
            for v in kids[u]:
                dfs(v, last.copy())
            if p != -1:
                size[p] += size[u]

        dfs(0, {})
        return size`;

function chains(nums: number[]) {
  const { show, idea, end } = story();
  const freq = new Map<number, number[]>(),
    vals = new Set<number>(),
    dp = new Map<number, number>();
  for (const [i, x] of nums.entries()) {
    if (!freq.has(x)) freq.set(x, []);
    freq.get(x)!.push(i);
    vals.add(x);
    vals.add(x + 1);
  }
  const keys = [...vals].sort((a, b) => a - b);
  const first = keys[0],
    index = nums.indexOf(first);
  const other = nums.findIndex((v, i) => i !== index && (v === first || v === first + 2));
  show(
    [2, 3],
    [3, 4],
    'Choose what one copy becomes',
    `${first} or ${first + 1}`,
    `Keep this ${first} or increase it by one. One copy cannot fill both places in a chain.`,
    [
      row('nums', nums, index),
      row('keep', [first], 0, { slots: nums.length, offset: index }),
      row('raise', [first + 1], 0, { slots: nums.length, offset: index }),
    ],
  );
  if (other !== -1) {
    const start = nums[other] === first ? first : first + 1;
    idea(
      [2, 3],
      [3, 4],
      'Make two consecutive values',
      `[${start}, ${start + 1}]`,
      start === first
        ? `Use two different copies of ${first}. Keep one and raise the other to ${first + 1}.`
        : `Raise ${first} to ${first + 1} to close the gap before ${start + 1}.`,
      {
        rows: [
          row('input', [first, nums[other]], undefined, { columnLabels: [index, other].map((i) => 'i=' + i) }),
          row(
            'change',
            [start - first, start + 1 - nums[other]].map((d) => (d ? '+1' : 'keep')),
            start === first ? 1 : 0,
          ),
          row('chain', [start, start + 1], undefined, { good: [0, 1] }),
        ],
        note: 'Each column uses a different input',
      },
    );
  }
  let best = 0,
    tail = 0;
  // The code stores lengths. Keep the source indices too so we can show a witness for every choice.
  const sources = new Map<number, number[]>();
  const view = (x?: number, write = false) => {
    const i = x === undefined ? -1 : keys.indexOf(x);
    return [
      row('value', keys, i, { columnLabels: keys.map(String), read: i >= 0 ? i + 1 : undefined }),
      row(
        'copies',
        keys.map((k) => freq.get(k)?.length ?? 0),
        i,
      ),
      row(
        'dp',
        keys.map((k) => dp.get(k) ?? 0),
        write ? [i, i + 1] : undefined,
        { read: write || x === undefined ? [] : [keys.indexOf(x - 1), i] },
      ),
    ];
  };
  show(
    [7, 8, 9, 10],
    [5, 6, 7, 8],
    'Group equal numbers',
    'dp[v] = length ending at v',
    'A value with zero copies can still come from its neighbor. Keep just the longest chain for each ending.',
    { rows: view(), note: 'Each column is a possible ending value' },
  );
  for (const start of vals) {
    if (vals.has(start - 1)) continue;
    show(
      [29, 31],
      [10, 11, 12, 13],
      'Find a chain start',
      `${start - 1} is missing`,
      `No copy can become ${start - 1}. Start a fresh chain at ${start}.`,
      view(start),
    );
    for (let x = start; vals.has(x); x++) {
      const copies = freq.get(x) ?? [];
      for (const [j, idx] of copies.entries()) {
        const prev = dp.get(x - 1) ?? 0,
          curr = dp.get(x) ?? 0;
        const kept = [...(sources.get(x - 1) ?? []), idx],
          raised = [...(sources.get(x) ?? []), idx];
        const keep = prev + 1,
          inc = curr + 1;
        show(
          [16, 17],
          [16, 17],
          `Read ${x} · copy ${j + 1} of ${copies.length}`,
          `dp[${x - 1}] = ${prev}   ·   dp[${x}] = ${curr}`,
          'Save both old lengths first. Otherwise this copy could be used twice.',
          { rows: view(x), note: `Input index ${idx}   ·   Best so far ${best}` },
        );
        const slots = Math.max(keep, inc);
        show(
          [19, 20],
          [18, 19],
          'Try both chains',
          `Keep ${x} or raise it to ${x + 1}`,
          `Gold is the same input in two possible chains. ${keep === inc ? 'Both lengths tie.' : inc > keep ? 'Raising it makes the longer chain.' : 'Keeping it makes the longer chain.'}`,
          {
            rows: [
              row('keep', range(keep, x - keep + 1), keep - 1, { slots, result: `length ${keep}` }),
              row('raise', range(inc, x - inc + 2), inc - 1, { slots, result: `length ${inc}` }),
            ],
            note: `Both options use index ${idx} only once`,
          },
        );
        dp.set(x, keep);
        dp.set(x + 1, inc);
        sources.set(x, kept);
        sources.set(x + 1, raised);
        if (keep > best) {
          best = keep;
          tail = x;
        }
        if (inc > best) {
          best = inc;
          tail = x + 1;
        }
        show(
          [22, 23, 24],
          [20, 21, 22],
          'Save the two lengths',
          `best = ${best}`,
          `A later copy can build on either ending. Save ${keep} under ${x} and ${inc} under ${x + 1}.`,
          { rows: view(x, true), note: `Best chain   [${range(best, tail - best + 1).join(', ')}]` },
        );
      }
    }
  }
  const chosen = sources.get(tail)!;
  const chain = range(best, tail - best + 1);
  return end(41, 24, best, 'Read down each column. Every chosen input stays the same or goes up by one.', {
    rows: [
      row(
        'input',
        chosen.map((i) => nums[i]),
        undefined,
        { columnLabels: chosen.map((i) => 'i=' + i) },
      ),
      row(
        'change',
        chosen.map((i, j) => (chain[j] === nums[i] ? 'keep' : '+1')),
      ),
      row('chain', chain, undefined, { good: range(best) }),
    ],
    note: 'All chosen input indices are different',
  });
}

const chainPython = `class Solution:
    def maxSelectedElements(self, nums):
        freq, vals, dp = {}, {}, {}
        best = 0
        for x in nums:
            freq[x] = freq.get(x, 0) + 1
            vals[x] = True
            vals[x + 1] = True

        for start in vals:
            if start - 1 in vals:
                continue
            x = start
            while x in vals:
                for _ in range(freq.get(x, 0)):
                    prev = dp.get(x - 1, 0)
                    curr = dp.get(x, 0)
                    keep = prev + 1
                    inc = curr + 1
                    dp[x] = keep
                    dp[x + 1] = inc
                    best = max(best, keep, inc)
                x += 1
        return best`;

export const paths = {
  3331: {
    ...lesson(
      'Move subtrees to matching ancestors',
      subtrees,
      [[-1, 0, 0, 1, 1, 1], 'abaabc'],
      ['No moves', [-1, 0, 0, 2], 'abcd'],
      ['Move a whole branch', [-1, 0, 1, 2], 'abac'],
    ),
    python: treePython,
  },
  3041: {
    ...lesson(
      'Extend consecutive chains',
      chains,
      [[2, 1, 5, 1, 1]],
      ['Bridge a gap', [1, 3, 4]],
      ['Use two copies', [3, 3, 3]],
    ),
    python: chainPython,
  },
};
