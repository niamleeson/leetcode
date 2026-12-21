import { lesson, range, row, story, type Edge } from './story';

function subtrees(parent: number[], s: string) {
  const { show, end } = story();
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
    [3, 4, 6, 7],
    [3, 4, 5, 6],
    'Start with the original tree',
    'size = 1 per node',
    'Each circle shows a node number and its letter. Each node counts itself first.',
    view(),
  );
  function dfs(u: number, last: Map<string, number>) {
    const ch = s[u],
      match = last.get(ch),
      p = match ?? parent[u];
    show(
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
      view(u),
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
  const { show, end } = story();
  const freq = new Map<number, number>(),
    vals = new Set<number>(),
    dp = new Map<number, number>();
  let best = 0,
    tail = 0;
  show(
    [2, 3, 4, 5],
    [3, 4],
    'Keep a number or add one',
    'best = 0',
    'Build a chain of consecutive values. Each copy can fill just one place.',
    [row('nums', nums)],
  );
  for (const x of nums) {
    freq.set(x, (freq.get(x) ?? 0) + 1);
    vals.add(x);
    vals.add(x + 1);
  }
  // Arrange columns by value for display. Traverse runs in the solution's insertion order.
  const keys = [...vals].sort((a, b) => a - b);
  const view = (x?: number, write = false) => {
    const i = x === undefined ? -1 : keys.indexOf(x);
    return [
      row('value', keys, i, { read: i >= 0 ? i + 1 : undefined }),
      row(
        'copies',
        keys.map((k) => freq.get(k) ?? 0),
        i,
      ),
      row(
        'dp',
        keys.map((k) => dp.get(k) ?? 0),
        write ? [i, i + 1] : undefined,
        { read: write || x === undefined ? [] : [keys.indexOf(x - 1), i] },
      ),
      row('best', [best]),
    ];
  };
  show(
    [7, 8, 9, 10],
    [5, 6, 7, 8],
    'Count copies and possible values',
    'dp[v] = length ending at v',
    'A value with zero copies can still come from increasing its neighbor by one.',
    view(),
  );
  for (const start of vals) {
    if (vals.has(start - 1)) continue;
    show(
      [27, 29, 31],
      [10, 11, 12, 13],
      'Find a chain start',
      `${start - 1} is missing`,
      `Begin at ${start}. Process values in order until the next gap.`,
      view(start),
    );
    for (let x = start; vals.has(x); x++) {
      const count = freq.get(x) ?? 0;
      for (let j = 1; j <= count; j++) {
        const prev = dp.get(x - 1) ?? 0,
          curr = dp.get(x) ?? 0;
        show(
          [16, 17],
          [16, 17],
          `Read ${x} · copy ${j} of ${count}`,
          `dp[${x - 1}] = ${prev}   ·   dp[${x}] = ${curr}`,
          'Read both lengths before writing. Otherwise this copy could extend its own chain.',
          view(x),
        );
        const keep = prev + 1,
          inc = curr + 1;
        dp.set(x, keep);
        dp.set(x + 1, inc);
        if (keep > best) {
          best = keep;
          tail = x;
        }
        if (inc > best) {
          best = inc;
          tail = x + 1;
        }
        show(
          [19, 20, 22, 23, 24],
          [18, 19, 20, 21, 22],
          'Compare the two choices',
          `keep ${x} → ${keep}   ·   use ${x + 1} → ${inc}`,
          `Keeping ${x} extends a chain ending at ${x - 1}. Raising it extends one ending at ${x}.`,
          view(x, true),
        );
      }
    }
  }
  const chain = range(best, tail - best + 1);
  return end(41, 24, best, 'The longest chain uses each of these consecutive values once.', [
    row('nums', nums),
    row('chain', chain, undefined, { good: range(best) }),
  ]);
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
