import { lesson, range, row, story, type Edge, type Row } from './story';

function trail(pairs: Edge[]) {
  const { show, idea, end } = story();
  const nodes = [...new Set(pairs.flat())],
    id = (x: number) => nodes.indexOf(x);
  const balance = nodes.map(() => 0),
    outgoing = nodes.map(() => [] as number[]);
  const stack: number[] = [],
    path: number[] = [];
  const edges: Edge[] = [];
  const view = (rows: Row[], active?: number, focus?: Edge) => ({
    graph: { nodes, edges, directed: true, active, focus },
    rows,
  });
  const counts = () => [row('node', nodes), row('out − in', balance)];
  const working = () => [row('stack', stack, stack.length - 1), row('popped', path, path.length - 1)];
  show(
    [2, 3],
    [3, 4],
    'Turn pairs into arrows',
    'one pair = one edge',
    'Use each directed edge once. The end of one pair must start the next.',
    view(counts()),
  );
  for (const [u, v] of pairs) {
    const a = id(u),
      b = id(v);
    edges.push([a, b]);
    outgoing[a].push(v);
    balance[a]++;
    balance[b]--;
    show(
      [9, 10, 11],
      [9, 10, 11],
      'Update the balance',
      `${u} → ${v}`,
      `Add one outgoing edge to ${u} and one incoming edge to ${v}.`,
      view(counts(), a, [a, b]),
    );
  }
  const first = balance.indexOf(1);
  const start = first === -1 ? pairs[0][0] : nodes[first];
  idea(
    first < 0 ? [15, 16, 17] : [16, 17, 18],
    first < 0 ? [14, 15, 16] : [15, 16, 17],
    'Choose the start',
    `start = ${start}`,
    first < 0
      ? 'Every arrival has a matching exit. The path loops back, so any node can start.'
      : `Only ${start} has one extra exit. It must leave once before it can arrive.`,
    view(
      [row('node', nodes, id(start)), row('out − in', balance, id(start), { read: balance.indexOf(-1) })],
      id(start),
    ),
  );
  stack.push(start);
  show(
    [23, 24],
    [20, 21],
    'Push the start',
    'stack = [' + start + ']',
    'Follow unused arrows. Save a node only when it has no way out.',
    view(working(), id(start)),
  );
  while (stack.length) {
    const u = stack[stack.length - 1],
      a = id(u);
    if (outgoing[a].length) {
      const v = outgoing[a].pop()!,
        b = id(v);
      stack.push(v);
      edges.splice(
        edges.findIndex(([x, y]) => x === a && y === b),
        1,
      );
      show(
        [29, 30],
        [25, 26],
        'Use an arrow',
        `${u} → ${v}`,
        `Push ${v}. This highlighted edge disappears after this step.`,
        view(working(), b, [a, b]),
      );
    } else {
      path.push(stack.pop()!);
      show(
        33,
        29,
        'Backtrack',
        `pop ${u}`,
        'No unused arrow leaves this node. Add it to the reversed path.',
        view(working(), a),
      );
    }
  }
  const popped = [...path];
  path.reverse();
  const answer = path.slice(1).map((v, i): Edge => [path[i], v]);
  edges.push(...answer.map(([a, b]): Edge => [id(a), id(b)]));
  const final = view([row('path', path, undefined, { good: range(path.length) })]);
  show(
    37,
    31,
    'Reverse the popped nodes',
    path.join(' → '),
    `${popped[0]} ran out of arrows first. It belongs at the end. Reverse the saved order.`,
    view([row('popped', popped, 0), row('path', path, path.length - 1)]),
  );
  return end(
    [40, 42],
    [34, 35],
    answer,
    'Consecutive nodes give the pairs in their new order.',
    final,
    answer.map((p) => p.join('→')).join('   '),
  );
}

function components(n: number) {
  const parent = range(n),
    size = parent.map(() => 1);
  function root(i: number): number {
    return parent[i] === i ? i : (parent[i] = root(parent[i]));
  }
  function join(a: number, b: number) {
    let x = root(a),
      y = root(b);
    if (x === y) return;
    if (size[x] < size[y]) [x, y] = [y, x];
    parent[y] = x;
    size[x] += size[y];
  }
  return { root, join, groups: () => parent.map(root) };
}

function swaps(s: string, pairs: Edge[]) {
  const { show, idea, end } = story();
  const nodes = range(s.length),
    result = [...s],
    edges: Edge[] = [];
  const { root, join, groups } = components(s.length);
  const view = (focus?: Edge, extra?: Row) => ({
    graph: { nodes, edges, groups: groups(), focus },
    rows: [row('letters', result, focus), extra ?? row('root', groups(), focus)],
  });
  show(
    8,
    [3, 4, 5],
    'Give each index a group',
    'one index per node',
    'Edges connect positions that may swap letters. Letters can travel along a chain of swaps.',
    view(),
  );
  for (const [a, b] of pairs) {
    const same = root(a) === root(b);
    edges.push([a, b]);
    join(a, b);
    show(
      same ? [22, 23, 25] : [31, 32],
      same ? [13, 14, 15] : [22, 23],
      'Connect swap partners',
      `${a} ↔ ${b}`,
      same
        ? 'These positions already belong to one group.'
        : `Both indices now have root ${root(a)}. Each can reach all letters in the group.`,
      view([a, b]),
    );
  }
  const sets = new Map<number, number[]>();
  nodes.forEach((i) => sets.set(root(i), [...(sets.get(root(i)) ?? []), i]));
  show(
    51,
    [30, 31, 34],
    'Collect connected indices',
    `${sets.size} ${sets.size === 1 ? 'group' : 'groups'}`,
    'Read the positions in order. Equal roots form a group.',
    view(),
  );
  const largestGroup = [...sets].sort((a, b) => b[1].length - a[1].length)[0][0];
  for (const [r, indices] of sets) {
    const letters = indices.map((i) => s[i]).sort();
    const sorted = nodes.map((i) => (indices.includes(i) ? letters[indices.indexOf(i)] : '·'));
    (r === largestGroup ? idea : show)(
      [61, 64],
      [38, 39],
      `Sort group ${r}`,
      letters.join('  '),
      `The letters at ${indices.join(', ')} can trade places. Put “${letters[0]}” at index ${indices[0]} first.`,
      {
        ...view(),
        rows: [
          row('before', result, undefined, { read: indices }),
          row('sorted', sorted, undefined, { good: indices }),
        ],
      },
    );
    indices.forEach((i, k) => {
      result[i] = letters[k];
      show(
        [67, 68],
        [40, 41],
        'Write one letter',
        `index ${i} ← ${letters[k]}`,
        'Use the next position in this group. Leave other groups alone.',
        {
          ...view(),
          graph: { ...view().graph, active: i },
          rows: [row('letters', result, i), row('sorted', sorted, i)],
        },
      );
    });
  }
  return end(
    72,
    43,
    result.join(''),
    'The smallest reachable letters now occupy the earliest possible positions.',
    view(),
  );
}

function friends(n: number, restrictions: Edge[], requests: Edge[]) {
  const { show, idea, end } = story();
  const nodes = range(n),
    edges: Edge[] = [],
    answers: boolean[] = [];
  const { root, join, groups } = components(n);
  const view = (focus?: Edge, blocked = false) => ({
    graph: { nodes, edges, groups: groups(), focus, blocked },
    rows: [
      row('group', groups(), focus),
      row(
        'allowed',
        answers.map((x) => (x ? 'yes' : 'no')),
        answers.length - 1,
        { slots: requests.length },
      ),
    ],
  });
  show(
    [2, 3],
    [3, 4],
    'Start with separate groups',
    `blocked   ${restrictions.map((e) => e.join('–')).join(', ')}`,
    'A blocked pair cannot belong to the same friend group, even indirectly.',
    view(),
  );
  for (const [u, v] of requests) {
    const a = root(u),
      b = root(v);
    show(
      [32, 33, 34],
      [28, 29, 30],
      'Find both groups',
      `request   ${u} ↔ ${v}`,
      `The group representatives are ${a} and ${b}. Test the restrictions before merging.`,
      view([u, v]),
    );
    let ok = true;
    for (const [x, y] of restrictions) {
      const c = root(x),
        d = root(y);
      ok = !((a === c && b === d) || (a === d && b === c));
      (!ok && !answers.includes(false) ? idea : show)(
        ok ? [40, 41] : [44, 45, 47],
        ok ? [34, 35] : [37, 38, 39],
        ok ? 'These groups can pass this check' : 'The request would break a rule',
        `blocked   ${x} ↔ ${y}`,
        ok
          ? `${x} and ${y} would still be in separate groups. This rule allows the request.`
          : `Connecting ${u} and ${v} would put ${x} and ${y} in one group. Reject the request.`,
        {
          ...view([x, y], true),
          rows: [
            row('request', [u, '↔', v], [0, 2], { result: `groups ${a}, ${b}` }),
            row('blocked', [x, '↔', y], undefined, { bad: [0, 2], result: `groups ${c}, ${d}` }),
          ],
        },
      );
      if (!ok) break;
    }
    if (ok) {
      join(u, v);
      if (a !== b) edges.push([u, v]);
    }
    answers.push(ok);
    show(
      ok ? [53, 54, 57] : [53, 57],
      ok ? [42, 43, 45] : [42, 45],
      ok ? 'Accept the request' : 'Reject the request',
      `${u} ↔ ${v}   ·   ${ok ? 'yes' : 'no'}`,
      !ok
        ? 'Keep the groups separate.'
        : a === b
          ? 'These two were already connected.'
          : `Both now belong to group ${root(u)}.`,
      view([u, v], !ok),
    );
  }
  return end(
    60,
    47,
    answers,
    'Read the decisions in the original request order.',
    view(),
    answers.map((x) => (x ? 'yes' : 'no')).join(' · '),
  );
}

function order(n: number, m: number, group: number[], before: number[][]) {
  const { show, idea, end } = story();
  const groups = [...group];
  const itemNodes = range(n),
    itemEdges: Edge[] = [],
    groupEdges: Edge[] = [];
  const name = (g: number) => (g === -1 ? '–' : `G${g}`);
  const assigned = (i = -1) => [row('item', itemNodes, i), row('group', groups.map(name), i)];
  const firstGroup = groups.find((g) => g >= 0)!;
  const members = itemNodes.filter((i) => groups[i] === firstGroup);
  show(
    2,
    3,
    'Keep teammates together',
    `${name(firstGroup)} has items ${members.join(', ')}`,
    'Items from one group must stay together. An arrow also means the first item must come earlier.',
    {
      rows: [
        row('item', itemNodes, undefined, { good: members }),
        row('group', groups.map(name), undefined, { good: members }),
      ],
      note: 'A dash means the item has no group yet',
    },
  );
  for (const i of itemNodes) {
    if (groups[i] !== -1) continue;
    groups[i] = m++;
    show(
      [6, 7, 8],
      [5, 6, 7],
      'Give a loose item its own group',
      `Item ${i} → ${name(groups[i])}`,
      'This item can now move as a group of one.',
      assigned(i),
    );
  }
  const grouped = range(m).flatMap((g) => itemNodes.filter((i) => groups[i] === g));
  const dividers = (order: number[]) =>
    range(order.length).filter((i) => i > 0 && groups[order[i]] !== groups[order[i - 1]]);
  const blocked = grouped.find((i) => before[i].some((d) => grouped.indexOf(d) > grouped.indexOf(i)));
  if (blocked !== undefined) {
    const required = before[blocked].find((d) => grouped.indexOf(d) > grouped.indexOf(blocked))!;
    const bad = [grouped.indexOf(required), grouped.indexOf(blocked)];
    (m === 1 ? idea : show)(
      [26, 27],
      [14, 15],
      'Try grouping by hand',
      `${required} must come before ${blocked}`,
      'The blocks stay together, but the two red items are in the wrong order. We need the arrows too.',
      {
        rows: [
          row('items', grouped, undefined, { cuts: dividers(grouped), bad }),
          row(
            'groups',
            grouped.map((i) => name(groups[i])),
            undefined,
            { cuts: dividers(grouped) },
          ),
        ],
        note: 'A possible grouping, before sorting',
      },
    );
  }
  for (const [item, deps] of before.entries()) {
    for (const d of deps) {
      itemEdges.push([d, item]);
      const a = groups[d],
        b = groups[item];
      show(
        [29, 30],
        [16, 17],
        a === b ? 'Order two teammates' : 'Connect two items',
        `Item ${d} → item ${item}`,
        a === b
          ? `Both belong to ${name(a)}. Order them inside this block. No arrow between groups is needed.`
          : `Item ${d} in ${name(a)} must come before item ${item} in ${name(b)}. What does that imply for their groups?`,
        {
          graph: { nodes: [d, item], edges: [[0, 1]], focus: [0, 1], directed: true },
          rows: [row('item', [d, item]), row('group', [name(a), name(b)], undefined, { read: [0, 1] })],
        },
      );
      if (a === b) continue;
      groupEdges.push([a, b]);
      (groupEdges.length === 1 ? idea : show)(
        [37, 38],
        [21, 22, 23],
        'Connect the whole groups',
        `${name(a)} → ${name(b)}`,
        `The groups cannot interleave. Put all of ${name(a)} before ${name(b)} to respect the item arrow.`,
        {
          graph: { nodes: [name(a), name(b)], edges: [[0, 1]], focus: [0, 1], directed: true, square: true },
          rows: [
            row('items', [d, '→', item]),
            row('groups', [name(a), '→', name(b)], undefined, { read: [0, 2] }),
          ],
        },
      );
    }
  }
  function topo(count: number, source: Edge[], label: string) {
    const nodes = range(count),
      edges = [...source],
      sorted: number[] = [];
    const groupPass = label === 'group';
    const display = (i: number) => (groupPass ? name(i) : i);
    const degree = nodes.map((i) => edges.filter((e) => e[1] === i).length);
    const ready = nodes.filter((i) => degree[i] === 0);
    const view = (active?: number) => ({
      graph: { nodes: nodes.map(display), edges, directed: true, visited: sorted, active, square: groupPass },
      rows: [row('ready', ready.map(display)), row('order', sorted.map(display), sorted.length - 1)],
    });
    show(
      [49, 50, 51],
      26,
      `Sort the ${label}s`,
      `${ready.length} ready`,
      groupPass
        ? 'Squares are groups. Start with those that have no incoming arrows.'
        : 'Circles are items. Start with the items that have no prerequisites.',
      view(),
    );
    while (ready.length) {
      const i = ready.shift()!;
      sorted.push(i);
      const added: number[] = [];
      for (const [a, b] of source)
        if (a === i) {
          edges.splice(
            edges.findIndex(([x, y]) => x === a && y === b),
            1,
          );
          if (--degree[b] === 0) {
            ready.push(b);
            added.push(b);
          }
        }
      show(
        added.length ? [66, 67] : [58, 59, 60],
        added.length ? [35, 36, 37] : [30, 31, 32, 33],
        `Take ${label} ${display(i)}`,
        `${sorted.length} of ${count} placed`,
        added.length
          ? `Remove the outgoing arrows. ${added.map(display).join(', ')} can now enter the queue.`
          : 'Take the front of the queue. No new node becomes ready.',
        view(i),
      );
    }
    if (sorted.length !== count) {
      show(
        [73, 74],
        [39, 40],
        'Detect a cycle',
        'ready queue empty',
        groupPass
          ? 'Each remaining group waits for another group. There is no first block.'
          : 'The remaining items depend on each other. No item can go next.',
        view(),
      );
      return [];
    }
    return sorted;
  }
  const groupOrder = topo(m, groupEdges, 'group'),
    itemOrder = topo(n, itemEdges, 'item');
  if (groupOrder.length !== m || itemOrder.length !== n)
    return end(
      [85, 86],
      [45, 46],
      [],
      groupOrder.length !== m
        ? 'The group requirements form a cycle. Keeping each group together is impossible.'
        : 'The item requirements form a cycle. No item order can satisfy them all.',
      {
        graph:
          groupOrder.length !== m
            ? { nodes: range(m).map(name), edges: groupEdges, directed: true, square: true }
            : { nodes: itemNodes, edges: itemEdges, directed: true },
        rows: [row('groups', groupOrder.map(name)), row('items', itemOrder)],
      },
    );
  const result: number[] = [];
  const view = (k = -1) => [
    row('groups', groupOrder.map(name), k),
    row('items', itemOrder, undefined, { read: range(n).filter((j) => groups[itemOrder[j]] === groupOrder[k]) }),
    row('result', result, undefined, {
      slots: n,
      cuts: dividers(result),
      good: range(result.length).filter((i) => groups[result[i]] === groupOrder[k]),
    }),
  ];
  show(
    [96, 97],
    [49, 50],
    'Collect items by group',
    'keep the item order',
    'Read the item order from left to right. Keep that order inside each group.',
    view(),
  );
  for (const [k, g] of groupOrder.entries()) {
    const part = itemOrder.filter((i) => groups[i] === g);
    result.push(...part);
    show(
      [103, 104, 105],
      [53, 54, 55],
      `Append group ${name(g)}`,
      `add [${part.join(', ')}]`,
      `Take the marked items in order. Keep them together in the ${name(g)} block.`,
      view(k),
    );
  }
  return end(109, 56, result, 'Each block stays together. Read the top row for the final item order.', {
    rows: [
      row('items', result, undefined, { cuts: dividers(result), good: range(n) }),
      row(
        'groups',
        result.map((i) => name(groups[i])),
        undefined,
        { cuts: dividers(result) },
      ),
    ],
    note: 'All prerequisites come first',
  });
}

export const graphs = {
  2097: lesson(
    'Use every arrow once',
    trail,
    [
      [
        [2, 1],
        [1, 2],
        [1, 3],
      ],
    ],
    [
      'Closed cycle',
      [
        [1, 2],
        [2, 3],
        [3, 1],
      ],
    ],
    [
      'Shuffled path',
      [
        [3, 4],
        [1, 2],
        [2, 3],
      ],
    ],
  ),
  1202: lesson(
    'Sort connected letters',
    swaps,
    [
      'dcab',
      [
        [0, 3],
        [1, 2],
      ],
    ],
    [
      'All connected',
      'dcab',
      [
        [0, 3],
        [1, 2],
        [0, 2],
      ],
    ],
    ['One swap', 'cba', [[0, 2]]],
  ),
  2076: lesson(
    'Check friend groups',
    friends,
    [
      4,
      [[0, 3]],
      [
        [0, 1],
        [2, 3],
        [1, 0],
        [3, 1],
      ],
    ],
    [
      'Direct conflict',
      3,
      [[0, 1]],
      [
        [0, 1],
        [1, 2],
      ],
    ],
    [
      'Two rules',
      4,
      [
        [0, 2],
        [1, 3],
      ],
      [
        [0, 1],
        [1, 2],
        [2, 3],
      ],
    ],
  ),
  1203: lesson(
    'Order groups, then items',
    order,
    [8, 2, [-1, -1, 1, 0, 0, 1, 0, -1], [[], [6], [5], [6], [3, 6], [], [], []]],
    ['Group cycle', 4, 2, [0, 0, 1, 1], [[], [2], [], [0]]],
    ['Item cycle', 3, 1, [0, 0, 0], [[1], [0], []]],
  ),
};
