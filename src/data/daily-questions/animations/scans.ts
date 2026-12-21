import { lesson, range, row, story } from './story';

function magnitudes(nums: number[]) {
  const { show, idea, end } = story();
  const kept: number[] = [];
  const view = (i = -1) => [
    row('nums', nums, i, { read: kept }),
    row(
      'largest',
      kept.map((k) => Math.abs(nums[k])),
      undefined,
      { slots: 2, good: range(kept.length) },
    ),
  ];
  show(
    [2, 3],
    [3, 4],
    'Which two numbers should we keep?',
    'largest = second = 0',
    'Keep the two values farthest from zero. We can pick the sign of the third number later.',
    view(),
  );
  for (const [i, v] of nums.entries()) {
    const x = Math.abs(v);
    const first = x >= Math.abs(nums[kept[0]] ?? 0);
    const second = x > Math.abs(nums[kept[1]] ?? 0);
    if (first) kept.unshift(i);
    else if (second) kept[1] = i;
    if (kept.length > 2) kept.pop();
    show(
      first ? [7, 8, 9] : second ? [10, 11] : [10],
      first ? [8, 9, 10] : second ? [11, 12] : [11],
      i === 0 ? 'What goes in the first box?' : `Does ${v} belong in the top two?`,
      `|${v}| = ${x}`,
      first
        ? i === 0
          ? `The distance from ${v} to zero is ${x}. Save ${x} in the first box of the lower row.`
          : x === Math.abs(nums[kept[1]])
            ? `Yes. Both values are ${x} away from zero. They come from different positions, so we can keep both.`
            : `Yes. Its distance from zero is ${x}. That takes first place, moving the old leader to second.`
        : second
          ? `Yes. The largest distance stays at ${Math.abs(nums[kept[0]])}. Put ${x} in the second box.`
          : `No. The second box already holds ${Math.abs(nums[kept[1]] ?? 0)}. A distance of ${x} cannot beat it.`,
      view(i),
    );
  }
  if (kept.length < 2) kept.push(nums.findIndex((_, i) => !kept.includes(i)));
  const [a, b] = kept.map((i) => nums[i] ?? 0);
  const factor = a * b < 0 ? -100000 : 100000;
  const index = nums.findIndex((_, i) => !kept.includes(i));
  const example = [
    row('before', nums, index, { read: kept }),
    row(
      'after',
      nums.map((v, i) => (i === index ? factor : v)),
      index,
      { good: kept },
    ),
    row('multiply', [a, b, factor]),
  ];
  idea(
    15,
    14,
    a * b === 0 ? 'Can we get rid of both zeros?' : 'Which sign should we choose?',
    `${a} × ${b} × ${factor}`,
    a * b === 0
      ? 'No. We can replace one zero, but the other stays in the bottom row. The product must be zero.'
      : a * b < 0
        ? `Negative. ${a} times ${b} is negative. Multiplying by negative 100,000 turns the product positive.`
        : `Positive. ${a} times ${b} is already positive. Use 100,000, the largest value allowed.`,
    example,
  );
  return end(
    15,
    14,
    Math.abs(a * b) * 100000,
    `Return ${(Math.abs(a * b) * 100000).toLocaleString('en-US')}. That is the product of the three numbers in the bottom row.`,
    example,
  );
}

function changes(nums: number[], ops: number[][]) {
  const { show, idea, end } = story();
  const values = [...nums],
    index = new Map<number, number>();
  const view = (i = -1) => {
    // Order the lookup by position, even when a deleted key comes back elsewhere.
    const entries = [...index.entries()].sort((a, b) => a[1] - b[1]);
    return [
      row('nums', values, i),
      row(
        'key',
        entries.map(([key]) => key),
        undefined,
        { read: i },
      ),
      row(
        'index',
        entries.map(([, at]) => at),
        i,
      ),
    ];
  };
  show(
    [1, 2],
    2,
    'How can we find a value quickly?',
    `${ops.length} replacements`,
    'Remember the index of each number. Then we can go straight to its box when we need to replace it.',
    view(),
  );
  nums.forEach((v, i) => index.set(v, i));
  show(
    [3, 4],
    3,
    'How do we read the bottom rows?',
    'value → index',
    `Find ${nums[0]} in the key row. Directly below it is zero, its index in the original array.`,
    view(),
  );
  const reused = ops.findIndex(([, v], step) => ops.slice(0, step).some(([old]) => old === v));
  for (const [step, [old, v]] of ops.entries()) {
    const i = index.get(old)!;
    show(
      [7, 8],
      [5, 6],
      `Where is ${old} now?`,
      `${old} → index ${i}`,
      `The index under ${old} is ${i}. That tells us exactly where to put ${v} in the top row.`,
      view(i),
    );
    index.delete(old);
    values[i] = v;
    index.set(v, i);
    (step === (reused < 0 ? 0 : reused) ? idea : show)(
      [9, 10, 11],
      [6, 7, 8],
      step === reused ? `Can ${v} come back?` : `What changes when we write ${v}?`,
      `${old} → ${v}`,
      step === reused
        ? `Yes. We removed the old entry for ${v} earlier. Now ${v} replaces ${old} and points to index ${i}.`
        : `At index ${i}, ${v} replaces ${old}. Remove the key for ${old} and give ${v} that same index.`,
      view(i),
    );
  }
  return end(
    14,
    10,
    values,
    `Return the updated array. Read the top row from left to right to get ${values.join(', ')}.`,
    view(),
  );
}

function averages(nums: number[]) {
  const { show, idea, end } = story();
  let left = 0,
    best = Infinity,
    answer = 0;
  const total = nums.reduce((a, b) => a + b, 0);
  const differences: number[] = [];
  const view = (i = -1) => [
    row('nums', nums, undefined, {
      cuts: i >= 0 && i + 1 < nums.length ? [i + 1] : undefined,
      read: i < 0 ? [] : range(i + 1),
      band: i < 0 || i === nums.length - 1 ? undefined : [i + 1, nums.length - 1],
    }),
    ...(i < 0
      ? []
      : [
          row('left', nums.slice(0, i + 1), undefined, {
            result: `avg ${Math.floor(left / (i + 1))}`,
            read: range(i + 1),
          }),
          row('right', i + 1 < nums.length ? nums.slice(i + 1) : ['—'], undefined, {
            result: `avg ${i + 1 === nums.length ? 0 : Math.floor((total - left) / (nums.length - i - 1))}`,
          }),
        ]),
    row('gap', differences, undefined, { slots: nums.length, good: answer }),
  ];
  show(
    [2, 3, 4, 5],
    [3, 4, 5, 6],
    'Why add up the whole row first?',
    `total = ${total}`,
    `The total is ${total}. At each split, subtract the sum on the left to get the sum on the right.`,
    view(),
  );
  for (const [i, v] of nums.entries()) {
    left += v;
    const count = nums.length - i - 1,
      a = Math.floor(left / (i + 1)),
      b = count ? Math.floor((total - left) / count) : 0;
    const gap = Math.abs(a - b);
    show(
      [10, 11, count ? 13 : 12],
      [11, 12],
      count ? `What if we split after index ${i}?` : 'What if the right side is empty?',
      `left = ${a}   ·   right = ${b}`,
      count
        ? `Divide ${left} by ${i + 1} on the left and ${total - left} by ${count} on the right. Rounding down gives ${a} and ${b}.`
        : `Use zero on the right. The left side has the whole array, so its average is ${a}.`,
      view(i),
    );
    differences.push(gap);
    const improves = gap < best,
      tie = gap === best;
    if (improves) {
      answer = i;
      best = gap;
    }
    (i === Math.min(1, nums.length - 1) ? idea : show)(
      improves ? [16, 17, 18] : [14, 16],
      improves ? [15, 16, 17] : [13, 15],
      i === 0 ? 'How far apart are the averages?' : 'Is this the smallest gap so far?',
      `|${a} − ${b}| = ${gap}`,
      improves
        ? i === 0
          ? `The gap between ${a} and ${b} is ${gap}. Record that in the first box of the gap row.`
          : `Yes. The gap fell to ${gap}. Move the highlight to index ${i} to remember the new best split.`
        : tie
          ? `It ties the gap of ${gap} at index ${answer}. The question asks for the first such index, so keep ${answer}.`
          : `No. This gap is ${gap}. The highlighted gap at index ${answer} is only ${best}, so we keep it.`,
      view(i),
    );
  }
  return end(
    22,
    19,
    answer,
    `Return index ${answer}. That is where the smallest gap, ${best}, first appears in the bottom row.`,
    view(),
  );
}

function buckets(hamsters: string) {
  const { show, idea, end } = story();
  const placed: number[] = [],
    fed: number[] = [];
  const view = (i = -1, k = -1) => ({
    rows: [
      row(
        'street',
        [...hamsters].map((ch, j) => (placed.includes(j) ? 'B' : ch)),
        i,
        {
          good: fed,
          read: placed,
          link: k < 0 ? undefined : [k, i],
          band: k === i + 1 && hamsters[i + 2] === 'H' ? [i, i + 2] : undefined,
        },
      ),
    ],
    note: 'H = hamster    B = bucket    . = empty',
  });
  show(
    [2, 3],
    [3, 4],
    'When can two hamsters share?',
    'buckets = 0',
    'Look for two hamsters with one dot between them. A bucket in that spot can feed both.',
    view(),
  );
  for (const [i, ch] of [...hamsters].entries()) {
    if (ch === '.') continue;
    (i === hamsters.indexOf('H') && hamsters[i + 1] !== '.' && hamsters[i - 1] !== '.' ? idea : show)(
      [5, 6, 7],
      [6, 7, 9],
      `Can the hamster at ${i} eat yet?`,
      `position ${i}`,
      hamsters[i + 1] !== '.' && hamsters[i - 1] !== '.'
        ? 'No. There is no empty spot next to this hamster. A bucket farther away would be out of reach.'
        : placed.includes(i - 1)
          ? `Yes. Look one spot to the left. The bucket at ${i - 1} already reaches this hamster.`
          : 'No. There is no bucket on the left, so we need to put one in a neighboring empty spot.',
      view(i),
    );
    if (placed.includes(i - 1)) {
      fed.push(i);
      show(
        7,
        [9, 10],
        'Does our bucket count change?',
        `buckets = ${placed.length}`,
        `No. The arrow shows how the same bucket feeds this hamster. Our count stays at ${placed.length}.`,
        view(i, i - 1),
      );
      continue;
    }
    const right = hamsters[i + 1] === '.';
    const k = right ? i + 1 : i - 1;
    if (hamsters[k] !== '.')
      return end(
        15,
        18,
        -1,
        `Return minus one. We cannot feed the hamster at position ${i}, so there is no solution.`,
        view(i),
      );
    placed.push(k);
    fed.push(i);
    (placed.length === 1 ? idea : show)(
      right ? [9, 11] : [12, 13],
      right ? [12, 14] : [15, 16],
      right ? 'Why put the bucket on the right?' : 'Where can we put a bucket?',
      `last bucket = ${k}`,
      right
        ? hamsters[i + 2] === 'H'
          ? `Position ${k} sits between the two hamsters at ${i} and ${i + 2}. One bucket there can feed both.`
          : 'Only the right side could help another hamster farther along the street. It costs the same either way.'
        : `The right side is blocked. The empty spot at ${k} on the left is the only place within reach.`,
      {
        ...view(i, k),
        note: `${placed.length} ${placed.length === 1 ? 'bucket' : 'buckets'}    ·    B feeds adjacent H`,
      },
    );
  }
  return end(
    21,
    22,
    placed.length,
    `Return ${placed.length}. Each hamster is next to a bucket, and we shared whenever we could.`,
    view(),
  );
}

function stones(n: number) {
  const { show, idea, end } = story();
  let need = 10,
    alice = true;
  const turns: number[] = [];
  const view = (check = false) => [
    row('left', [n], undefined, { columnLabels: [''], bad: check && n < need ? 0 : undefined }),
    row(alice ? 'Alice' : 'Bob', [need], 0),
    row('taken', turns, turns.length - 1),
  ];
  show(
    [2, 3],
    [3, 4],
    'How many stones must Alice take?',
    `${n} stones`,
    'Alice must take exactly 10. Each turn after that takes one fewer. Whoever falls short loses.',
    view(),
  );
  while (n >= need) {
    const player = alice ? 'Alice' : 'Bob',
      old = n;
    n -= need;
    turns.push(need);
    need--;
    alice = !alice;
    show(
      [6, 7, 8, 9],
      [7, 8, 9, 10],
      `What happens after ${player} takes ${need + 1}?`,
      `${old} − ${need + 1} = ${n}`,
      `That leaves ${n} of the ${old} stones. Now ${alice ? 'Alice' : 'Bob'} must take one fewer than ${player} did, which means ${need}.`,
      view(),
    );
  }
  idea(
    6,
    7,
    `Can ${alice ? 'Alice' : 'Bob'} take ${need} stones?`,
    `${n} < ${need}`,
    `No. ${n === 0 ? 'The pile is empty' : n === 1 ? 'Only one stone remains' : 'Only ' + n + ' stones remain'}. ${alice ? 'Alice' : 'Bob'} needs exactly ${need}, so ${alice ? 'Bob' : 'Alice'} wins.`,
    view(true),
  );
  return end(
    13,
    13,
    !alice,
    alice
      ? 'False. Alice cannot make her required move, so she loses.'
      : 'True. Bob cannot make his required move, so Alice wins.',
    {
      rows: view(true),
      note: alice ? 'Bob wins' : 'Alice wins',
    },
  );
}

type Bill = [number[], number[]];
function cashier(n: number, discount: number, products: number[], prices: number[], orders: Bill[]) {
  const { show, idea, end } = story();
  const bills: number[] = [];
  const receipt = (i: number, ids: number[], quantities: number[]) => {
    const unit = ids.map((id) => prices[products.indexOf(id)]);
    const line = unit.map((price, j) => price * quantities[j]);
    const total = line.reduce((sum, x) => sum + x, 0);
    const rows = [
      row('product', ids, undefined, { columnLabels: ids.map(() => '') }),
      row('price', unit),
      row('quantity', quantities),
      row('cost', line, undefined, { good: range(ids.length) }),
    ];
    return { total, rows, note: `Order ${i + 1}    ·    Subtotal ${total}` };
  };
  const payments = () =>
    row('bills', bills, bills.length - 1, {
      slots: orders.length,
      columnLabels: orders.map((_, i) => String(i + 1)),
    });
  show(
    [8, 9],
    [9, 10],
    'How do we work out a bill?',
    n === 1 ? `${discount}% off every order` : `${discount}% off every ${n} orders`,
    `Product ${products[0]} costs ${prices[0]} per unit. Apply ${discount} percent off ${n === 1 ? 'every order' : 'on orders ' + n + ', ' + 2 * n + ', and so on'}.`,
    [row('product', products, undefined, { columnLabels: products.map(() => '') }), row('price', prices)],
  );
  for (const [i, [ids, amounts]] of orders.entries()) {
    const { total, rows, note } = receipt(i, ids, amounts);
    show(
      [17, 18, 19],
      [16, 17, 18],
      `What is the total for order ${i + 1}?`,
      `${amounts[0]} × ${rows[1].cells[0]} = ${rows[3].cells[0]}`,
      ids.length === 1
        ? `Multiply ${rows[1].cells[0]} by ${amounts[0]}. The order costs ${total} before any discount.`
        : `For the first product, ${amounts[0]} times ${rows[1].cells[0]} gives ${rows[3].cells[0]}. Add ${ids.length === 2 ? 'both' : 'all ' + ids.length} costs to get ${total}.`,
      { rows, note },
    );
    const eligible = (i + 1) % n === 0;
    const due = eligible ? total * (1 - discount / 100) : total;
    bills.push(due);
    (i + 1 === n ? idea : show)(
      eligible ? [26, 27] : [26, 30],
      eligible ? [24, 25] : [24, 27],
      `Does customer ${i + 1} get a discount?`,
      `${total} − ${total - due} = ${due}`,
      eligible
        ? `Yes. ${n === 1 ? 'Every order qualifies' : i + 1 + ' is a multiple of ' + n}. Taking ${discount} percent off saves ${total - due}, so the bill is ${due}.`
        : `No. The next discount goes to customer ${(Math.floor((i + 1) / n) + 1) * n}. Add the full amount of ${due} to the bills row.`,
      {
        rows: [payments(), row('order', [total]), row('saved', [total - due]), row('pay', [due], 0)],
        note: `Customer ${i + 1}    ·    ${eligible ? discount : 0}% off`,
      },
    );
  }
  return end(
    30,
    27,
    bills,
    `The bills are ${bills.join(', ')}. The highlighted amounts include the discount.`,
    [
      row('bills', bills, undefined, {
        columnLabels: bills.map((_, i) => String(i + 1)),
        good: range(bills.length).filter((i) => (i + 1) % n === 0),
      }),
    ],
    `${bills.length} bills returned`,
  );
}

export const scans = {
  3732: lesson(
    'Keep the two largest magnitudes',
    magnitudes,
    [[-8, 2, 8, -3]],
    ['Both positive', [5, 1, 4]],
    ['A zero remains', [0, 0, -2]],
  ),
  2295: lesson(
    'Replace by index',
    changes,
    [
      [7, 4, 9],
      [
        [7, 2],
        [9, 7],
        [7, 5],
        [2, 8],
      ],
    ],
    [
      'Reuse a value',
      [1, 2],
      [
        [1, 3],
        [2, 1],
      ],
    ],
    [
      'One position',
      [5],
      [
        [5, 6],
        [6, 7],
      ],
    ],
  ),
  2256: lesson(
    'Compare the two averages',
    averages,
    [[1, 4, 3, 3]],
    ['Tied gaps', [2, 2, 2]],
    ['Empty right side', [4]],
  ),
  2086: lesson('Feed the hamsters', buckets, ['.H.H..H'], ['No free space', 'HHH'], ['Shared bucket', 'H.H']),
  3360: lesson('Take turns removing stones', stones, [12], ['Bob wins', 19], ['Too few stones', 1]),
  1357: lesson(
    'Apply every nth discount',
    cashier,
    [
      3,
      50,
      range(7, 1),
      [100, 200, 300, 400, 300, 200, 100],
      [
        [
          [1, 2],
          [1, 2],
        ],
        [
          [3, 7],
          [10, 10],
        ],
        [range(7, 1), range(7).map(() => 1)],
        [[4], [10]],
        [
          [7, 3],
          [10, 10],
        ],
        [
          [7, 5, 3, 1, 6, 4, 2],
          [10, 10, 10, 9, 9, 9, 7],
        ],
        [
          [2, 3, 5],
          [5, 3, 2],
        ],
      ],
    ],
    [
      'Every order',
      1,
      25,
      [5],
      [8],
      [
        [[5], [3]],
        [[5], [1]],
      ],
    ],
    [
      'Second order',
      2,
      10,
      [3, 5],
      [10, 20],
      [
        [[3], [1]],
        [
          [3, 5],
          [1, 2],
        ],
      ],
    ],
  ),
};
