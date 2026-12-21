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
    'How do we link the pairs?',
    'one pair = one edge',
    'Each pair is an arrow. Follow every arrow once, starting each one where the last one ended.',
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
      `What changes at ${u} and ${v}?`,
      `${u} → ${v}`,
      `The arrow leaves ${u}, so add one there. It enters ${v}, so subtract one there.`,
      view(counts(), a, [a, b]),
    );
  }
  const first = balance.indexOf(1);
  const start = first === -1 ? pairs[0][0] : nodes[first];
  idea(
    first < 0 ? [15, 16, 17] : [16, 17, 18],
    first < 0 ? [14, 15, 16] : [15, 16, 17],
    'Where should the path start?',
    `start = ${start}`,
    first < 0
      ? `Every entry has a matching exit. We can start anywhere and loop back, so pick ${start}.`
      : `Start at ${start}. It has one more exit than entry, so we need to leave it before we ever arrive.`,
    view(
      [row('node', nodes, id(start)), row('out − in', balance, id(start), { read: balance.indexOf(-1) })],
      id(start),
    ),
  );
  stack.push(start);
  show(
    [23, 24],
    [20, 21],
    'What does the stack track?',
    'stack = [' + start + ']',
    `The stack holds our route so far. Put ${start} there first so we can come back to it.`,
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
        `Where can we go from ${u}?`,
        `${u} → ${v}`,
        `Follow the arrow to ${v} and add ${v} to the stack. That arrow disappears so we can’t use it twice.`,
        view(working(), b, [a, b]),
      );
    } else {
      path.push(stack.pop()!);
      show(
        33,
        29,
        `Why take ${u} off the stack?`,
        `pop ${u}`,
        stack.length
          ? `There’s no unused exit from ${u}. Save it below and go back to ${stack[stack.length - 1]} on the stack.`
          : `We’ve used every arrow. Save ${u} last because it’s the start of our path.`,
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
    'Why reverse the saved order?',
    path.join(' → '),
    `We saved ${popped[0]} first because we ran out of exits there. It belongs at the end of the path.`,
    view([row('popped', popped, 0), row('path', path, path.length - 1)]),
  );
  return end(
    [40, 42],
    [34, 35],
    answer,
    `Return the pairs in path order. Read them left to right, ${answer.map(([a, b]) => `${a} to ${b}`).join(', ')}.`,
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
    'Which letters can trade places?',
    'one index per node',
    'Each circle starts alone. Once we connect the allowed swaps, a letter can travel along any chain.',
    view(),
  );
  for (const [a, b] of pairs) {
    const same = root(a) === root(b);
    edges.push([a, b]);
    join(a, b);
    show(
      same ? [22, 23, 25] : [31, 32],
      same ? [13, 14, 15] : [22, 23],
      `Can we join positions ${a} and ${b}?`,
      `${a} ↔ ${b}`,
      same
        ? 'They already share a group. Another swap between them leaves the groups unchanged.'
        : `Yes. Link them and mark both with group number ${root(a)}. Any letter in that group can now reach either spot.`,
      view([a, b]),
    );
  }
  const sets = new Map<number, number[]>();
  nodes.forEach((i) => sets.set(root(i), [...(sets.get(root(i)) ?? []), i]));
  show(
    51,
    [30, 31, 34],
    'How do we spot a group?',
    `${sets.size} ${sets.size === 1 ? 'group' : 'groups'}`,
    'Look at the bottom row. Positions with the same number can exchange letters through a series of swaps.',
    view(),
  );
  const largestGroup = [...sets].sort((a, b) => b[1].length - a[1].length)[0][0];
  for (const [r, indices] of sets) {
    const letters = indices.map((i) => s[i]).sort();
    const sorted = nodes.map((i) => (indices.includes(i) ? letters[indices.indexOf(i)] : '·'));
    (r === largestGroup ? idea : show)(
      [61, 64],
      [38, 39],
      `What goes first in group ${r}?`,
      letters.join('  '),
      indices.length === 1
        ? `Only index ${indices[0]} belongs to this group, so “${letters[0]}” stays put.`
        : `The smallest letter is “${letters[0]}”. Put it at index ${indices[0]}, the earliest spot this group can reach.`,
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
        `Which letter goes at index ${i}?`,
        `index ${i} ← ${letters[k]}`,
        `Copy “${letters[k]}” from the sorted row into position ${i}. Leave the other positions alone for now.`,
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
    `Return “${result.join('')}”. Each group puts its smallest letters in the earliest positions it can reach.`,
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
    'Who has to stay apart?',
    `blocked   ${restrictions.map((e) => e.join('–')).join(', ')}`,
    'The blocked pairs must stay in separate groups. Even a chain of friends would connect them.',
    view(),
  );
  for (const [u, v] of requests) {
    const a = root(u),
      b = root(v);
    show(
      [32, 33, 34],
      [28, 29, 30],
      `Which groups are ${u} and ${v} in?`,
      `request   ${u} ↔ ${v}`,
      a === b
        ? `Both already belong to group ${a}. Connecting them won’t change who can reach whom.`
        : `Read the numbers below their circles. Person ${u} is in group ${a}, and person ${v} is in group ${b}.`,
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
        `Would ${x} and ${y} end up together?`,
        `blocked   ${x} ↔ ${y}`,
        ok
          ? `No. The two rows show different pairs of groups, so ${x} and ${y} would stay apart.`
          : `Yes. Both rows list the same two groups. Connecting ${u} to ${v} would also connect ${x} to ${y}.`,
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
      `Can ${u} and ${v} be friends?`,
      `${u} ↔ ${v}   ·   ${ok ? 'yes' : 'no'}`,
      !ok
        ? 'No. A blocked pair would be connected, so leave the groups separate and record no.'
        : a === b
          ? 'Yes. They were already connected, so the group numbers stay the same.'
          : `Yes. No rule blocks the request, so both people now belong to group ${root(u)}.`,
      view([u, v], !ok),
    );
  }
  return end(
    60,
    47,
    answers,
    `Read the bottom row in request order. The answers are ${answers.map((x) => (x ? 'yes' : 'no')).join(', ')}.`,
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
    'Which items must stay together?',
    `${name(firstGroup)} has items ${members.join(', ')}`,
    `Items ${members.join(' and ')} share group ${firstGroup}. Keep them side by side as the other items move.`,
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
      `Where does item ${i} belong?`,
      `Item ${i} → ${name(groups[i])}`,
      `It has no group yet. Give it group ${groups[i]} so we can move it like any other block.`,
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
      'Is grouping alone enough?',
      `${required} must come before ${blocked}`,
      `No. Look at the red pair. Item ${required} must come before ${blocked}, but they’re in the opposite order.`,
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
        `What must come before item ${item}?`,
        `Item ${d} → item ${item}`,
        a === b
          ? `Item ${d} must come first. Both are in group ${a}, so we can satisfy this arrow inside the group.`
          : `Item ${d} must come first. Since the items belong to different groups, this arrow affects both blocks.`,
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
        'Which group must come first?',
        `${name(a)} → ${name(b)}`,
        `Group ${a} must come before group ${b}. That keeps item ${d} ahead of ${item} without splitting either group.`,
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
      `Which ${label}s can go first?`,
      `${ready.length} ready`,
      !ready.length
        ? `None. Every ${label} has an arrow pointing into it, so the ready row is empty.`
        : groupPass
          ? 'Look for squares with no arrows pointing into them. Those groups can go in the ready row.'
          : 'Circles with no incoming arrows can go in the ready row. They’re waiting for nothing else.',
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
        `What happens after ${label} ${i}?`,
        `${sorted.length} of ${count} placed`,
        added.length
          ? `Remove its outgoing arrows. ${added.length === 1 ? `The last arrow into ${label} ${added[0]} is gone, so it’s ready.` : `Now these ${label}s are ready, ${added.join(', ')}.`}`
          : sorted.length === count
            ? `That fills the last spot. The bottom row now shows the complete ${label} order.`
            : `Move ${label} ${i} to the bottom row. No other ${label} becomes ready this time.`,
        view(i),
      );
    }
    if (sorted.length !== count) {
      show(
        [73, 74],
        [39, 40],
        'Why can’t we place the rest?',
        'ready queue empty',
        groupPass
          ? 'The arrows form a loop. Each remaining group is waiting on another, so none can go first.'
          : 'Follow the arrows and you come back to the same item. No item in that loop can go first.',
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
        ? 'Return an empty list. The groups form a loop, so no order can keep every group together.'
        : 'Return an empty list. The items form a loop, so no order satisfies every arrow.',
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
    'How do we combine the two orders?',
    'keep the item order',
    'Follow the groups in the top row. For each one, pick its items from the middle row, left to right.',
    view(),
  );
  for (const [k, g] of groupOrder.entries()) {
    const part = itemOrder.filter((i) => groups[i] === g);
    result.push(...part);
    show(
      [103, 104, 105],
      [53, 54, 55],
      `What goes in group ${g}’s block?`,
      `add [${part.join(', ')}]`,
      part.length === 1
        ? `Only item ${part[0]} belongs here. Copy it to the result row as a block of one.`
        : `Copy the highlighted items, ${part.join(', ')}, into the result row in the order you see them.`,
      view(k),
    );
  }
  return end(
    109,
    56,
    result,
    `Return the top row, ${result.join(', ')}. Each group stays together, and all the arrows point forward.`,
    {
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
    },
  );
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
