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
    'Keep two magnitudes',
    'largest = second = 0',
    'One other number can become 100,000 or −100,000. Which two values should stay?',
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
      'Compare absolute values',
      `|${v}| = ${x}`,
      first
        ? i === 0
          ? 'Start with this value in first place.'
          : 'Move the old leader to second place. This value takes first.'
        : second
          ? 'This value beats the runner-up. Replace only the second slot.'
          : 'Keep the current two largest magnitudes.',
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
    a * b === 0 ? 'A zero must remain' : 'Choose the sign last',
    `${a} × ${b} × ${factor}`,
    a * b === 0
      ? 'Only one original value is nonzero. Every triple still contains a zero.'
      : a * b < 0
        ? 'The two kept numbers have opposite signs. A negative third number makes the product positive.'
        : 'The two kept numbers give a positive product. Use the largest allowed positive factor.',
    example,
  );
  return end(
    15,
    14,
    Math.abs(a * b) * 100000,
    `Change index ${index} to ${factor}. Multiply it by ${a} and ${b}.`,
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
    'Find a value quickly',
    `${ops.length} replacements`,
    'Build a lookup from each value to its current position.',
    view(),
  );
  nums.forEach((v, i) => index.set(v, i));
  show(
    [3, 4],
    3,
    'Index the original array',
    'value → index',
    'Each key now points to the position directly below it.',
    view(),
  );
  const reused = ops.findIndex(([, v], step) => ops.slice(0, step).some(([old]) => old === v));
  for (const [step, [old, v]] of ops.entries()) {
    const i = index.get(old)!;
    show(
      [7, 8],
      [5, 6],
      'Look up the old value',
      `${old} → index ${i}`,
      `The map locates ${old} without scanning the array.`,
      view(i),
    );
    index.delete(old);
    values[i] = v;
    index.set(v, i);
    (step === (reused < 0 ? 0 : reused) ? idea : show)(
      [9, 10, 11],
      [6, 7, 8],
      'Update both places',
      `${old} → ${v}`,
      step === reused
        ? `${v} is back at index ${i}. Its old entry was removed, so lookups now find this position.`
        : `Replace ${old} with ${v} at index ${i}. Now ${v} points here and the key ${old} is gone.`,
      view(i),
    );
  }
  return end(14, 10, values, 'All replacements are complete. Read the top row.', view());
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
    'Find the total',
    `total = ${total}`,
    'Split the array after each index. Compare the two averages rounded down.',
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
      `Split after index ${i}`,
      `left = ${a}   ·   right = ${b}`,
      count
        ? `Round down ${left} ÷ ${i + 1} and ${total - left} ÷ ${count}.`
        : 'The right side is empty. Use 0 for its average.',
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
      'Compare the gap',
      `|${a} − ${b}| = ${gap}`,
      improves
        ? `This is the smallest gap so far. Save index ${i}.`
        : tie
          ? `Index ${answer} has the same gap. Keep the earlier index.`
          : `Index ${answer} still has the smaller gap.`,
      view(i),
    );
  }
  return end(22, 19, answer, `The smallest gap is ${best}. Its first position is ${answer}.`, view());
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
    'Share a bucket',
    'buckets = 0',
    'A bucket can feed the hamsters immediately to its left and right.',
    view(),
  );
  for (const [i, ch] of [...hamsters].entries()) {
    if (ch === '.') continue;
    (i === hamsters.indexOf('H') && hamsters[i + 1] !== '.' && hamsters[i - 1] !== '.' ? idea : show)(
      [5, 6, 7],
      [6, 7, 9],
      'Check this hamster',
      `position ${i}`,
      hamsters[i + 1] !== '.' && hamsters[i - 1] !== '.'
        ? 'Both sides are blocked or out of bounds. There is nowhere to put a bucket.'
        : 'Is there already a bucket on the left?',
      view(i),
    );
    if (placed.includes(i - 1)) {
      fed.push(i);
      show(
        7,
        [9, 10],
        'Reuse the previous bucket',
        `buckets = ${placed.length}`,
        'The bucket on the left reaches this hamster too. Skip a new placement.',
        view(i, i - 1),
      );
      continue;
    }
    const right = hamsters[i + 1] === '.';
    const k = right ? i + 1 : i - 1;
    if (hamsters[k] !== '.')
      return end(15, 18, -1, 'Neither neighbor is free. This hamster cannot be fed.', view(i));
    placed.push(k);
    fed.push(i);
    (placed.length === 1 ? idea : show)(
      right ? [9, 11] : [12, 13],
      right ? [12, 14] : [15, 16],
      right ? 'Place on the right' : 'Use the left space',
      `last bucket = ${k}`,
      right
        ? hamsters[i + 2] === 'H'
          ? `Put the bucket at ${k}. It can feed both ${i} and ${i + 2}. A bucket on the left cannot.`
          : 'Prefer the right side. Only that side could also feed a later hamster.'
        : 'There is no space on the right. Put the bucket on the left.',
      {
        ...view(i, k),
        note: `${placed.length} ${placed.length === 1 ? 'bucket' : 'buckets'}    ·    B feeds adjacent H`,
      },
    );
  }
  return end(21, 22, placed.length, 'Every hamster has a bucket within reach.', view());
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
    'Alice goes first',
    `${n} stones`,
    'Alice needs 10 stones. Each later turn needs one fewer. You lose if you cannot take enough.',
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
      `${player} takes ${need + 1}`,
      `${old} − ${need + 1} = ${n}`,
      `${alice ? 'Alice' : 'Bob'} must take exactly ${need} next.`,
      view(),
    );
  }
  idea(
    6,
    7,
    `${alice ? 'Alice' : 'Bob'} cannot move`,
    `${n} < ${need}`,
    `Only ${n} stones remain. ${alice ? 'Alice' : 'Bob'} needs exactly ${need}, so the other player wins.`,
    view(true),
  );
  return end(13, 13, !alice, alice ? 'Alice loses because she cannot move.' : 'Bob cannot move, so Alice wins.', {
    rows: view(true),
    note: alice ? 'Bob wins' : 'Alice wins',
  });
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
    'Build the price lookup',
    n === 1 ? `${discount}% off every order` : `${discount}% off every ${n} orders`,
    'Pair each product ID with its price. Count customers only when a full order is ready.',
    [row('product', products, undefined, { columnLabels: products.map(() => '') }), row('price', prices)],
  );
  for (const [i, [ids, amounts]] of orders.entries()) {
    const { total, rows, note } = receipt(i, ids, amounts);
    show(
      [17, 18, 19],
      [16, 17, 18],
      `Customer ${i + 1} · add the costs`,
      `${amounts[0]} × ${rows[1].cells[0]} = ${rows[3].cells[0]}`,
      `Multiply price by quantity for each product. The costs add up to ${total} for this order.`,
      { rows, note },
    );
    const eligible = (i + 1) % n === 0;
    const due = eligible ? total * (1 - discount / 100) : total;
    bills.push(due);
    (i + 1 === n ? idea : show)(
      eligible ? [26, 27] : [26, 30],
      eligible ? [24, 25] : [24, 27],
      eligible ? 'Apply the discount' : 'Charge full price',
      `${total} − ${total - due} = ${due}`,
      eligible
        ? `${i + 1} is a multiple of ${n}. Subtract ${discount}% of ${total}.`
        : `Customer ${i + 1} has no discount. Start the next order at zero.`,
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
    'Read the bills in order. The highlighted customers received the discount.',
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
