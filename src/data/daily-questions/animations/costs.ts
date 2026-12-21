import { lesson, range, row, story } from './story';

function partition(nums: number[], cost: number[], k: number) {
  const { show, idea, end } = story();
  const n = nums.length;
  const sum = (values: number[]) => values.reduce((s, v) => s + v, 0);
  const prefix = [0],
    weight = [0],
    dp = Array<number>(n + 1).fill(Infinity),
    cut = Array<number>(n);

  // Price a short example directly from the problem statement, before using the suffix recurrence.
  function price(cuts: number[]) {
    return [...cuts, n].map((stop, i) => {
      const start = i === 0 ? 0 : cuts[i - 1];
      const p = sum(nums.slice(0, stop)),
        w = sum(cost.slice(start, stop));
      return { start, stop, p, w, amount: (p + k * (i + 1)) * w };
    });
  }
  const one = price([])[0];
  show(
    1,
    2,
    'Price one block',
    `(${one.p} + ${k}) × ${one.w} = ${one.amount}`,
    `Add ${k} for block 1 to the running sum. Multiply by the total cost inside the block.`,
    {
      rows: [
        row('nums', nums, undefined, { result: `sum = ${one.p}` }),
        row('cost', cost, undefined, { result: `sum = ${one.w}` }),
      ],
      note: `k = ${k}   ·   One block, no cuts`,
    },
  );
  if (n > 1) {
    const cuts = [n - 1],
      pair = price(cuts);
    pair.forEach(({ start, stop, p, w, amount }, i) => {
      const hot = range(stop - start, start);
      show(
        1,
        2,
        i === 0 ? 'Cut before the last number' : 'Price the second block',
        `(${p} + ${k * (i + 1)}) × ${w} = ${amount}`,
        i === 0
          ? `The first block ends at index ${stop - 1}. Use only the highlighted numbers and costs.`
          : `The running sum includes both blocks. Use only the last cost and add 2 × ${k} for block 2.`,
        {
          rows: [
            row('nums', nums, range(stop), { cuts, result: `sum = ${p}` }),
            row('cost', cost, hot, { cuts, result: `sum = ${w}` }),
          ],
          note:
            i === 0
              ? 'Gold marks the numbers being added'
              : `Both blocks cost ${pair[0].amount} + ${amount} = ${pair[0].amount + amount}`,
        },
      );
    });
    const chargeRows = pair.map(({ start }, i) =>
      row(
        `start ${i + 1}`,
        cost.map((x, j) => (j < start ? '–' : x * k)),
        undefined,
        { cuts, read: range(n - start, start), result: `+ ${k * sum(cost.slice(start))}` },
      ),
    );
    idea(
      14,
      13,
      'Why charge the rest?',
      `k = ${k}   ·   ${pair.length} starts`,
      'Each block start adds k times every cost from there onward. The last cost gets charged twice.',
      {
        rows: [row('cost', cost, undefined, { cuts, result: 'original' }), ...chargeRows],
        note: 'Only the extra charges are shown below cost',
      },
    );
    show(
      17,
      16,
      'Reuse the work after a cut',
      'dp[i] = cheapest finish from i',
      'Try each cut once. If two plans reach the same next index, reuse its saved cost.',
      {
        rows: [row('nums', nums, undefined, { cuts }), row('cost', cost, undefined, { cuts })],
        note: 'The suffix starts just after the cut',
      },
    );
  }
  const states = (i: number, j?: number) =>
    row(
      'dp',
      dp.map((x) => (isFinite(x) ? x : '∞')),
      i,
      { read: j, link: j === undefined ? undefined : [j, i] },
    );
  for (let i = 0; i < n; i++) {
    prefix.push(prefix[i] + nums[i]);
    weight.push(weight[i] + cost[i]);
    show(
      [5, 6, 7],
      [6, 7, 8],
      'Save running sums',
      `${i + 1} numbers   ·   ${prefix[i + 1]} and ${weight[i + 1]}`,
      'Start both rows at zero. Subtract two running totals to get the cost between them.',
      {
        rows: [
          row('nums', nums, i, { slots: n + 1 }),
          row('cost', cost, i, { slots: n + 1 }),
          row('prefix', prefix, i + 1, { slots: n + 1 }),
          row('weight', weight, i + 1, { slots: n + 1 }),
        ],
      },
    );
  }
  dp[n] = 0;
  (n === 1 ? idea : show)(
    [10, 11],
    10,
    'Start at the right edge',
    `dp[${n}] = 0`,
    'Past the last number there is nothing to pay. Work left so each later cost is ready.',
    [row('nums', nums, undefined, { slots: n + 1 }), states(n)],
  );
  for (let i = n - 1; i >= 0; i--) {
    const charge = k * (weight[n] - weight[i]);
    show(
      14,
      [11, 13],
      `Start a block at ${i}`,
      `${k} × (${weight[n]} − ${weight[i]}) = ${charge}`,
      `Every cut from here pays this same extra ${charge}. The highlighted costs all come after this start.`,
      [row('cost', cost, range(n - i, i), { slots: n + 1 }), row('weight', weight, [i, n]), states(i)],
    );
    for (let j = i + 1; j <= n; j++) {
      const w = weight[j] - weight[i],
        base = prefix[j] * w,
        total = base + charge + dp[j];
      const cuts = [i, j].filter((x) => x > 0 && x < n);
      const view = () => ({
        rows: [
          row('nums', nums, range(j), { slots: n + 1, cuts }),
          row('cost', cost, range(j - i, i), { slots: n + 1, cuts }),
          states(i, j),
        ],
        note: `block ${base}   +   fee ${charge}   +   rest ${dp[j]}`,
      });
      const cheaper = total < dp[i],
        old = dp[i];
      if (cheaper) {
        dp[i] = total;
        cut[i] = j;
      }
      show(
        [16, 17],
        [15, 16],
        `Try [${nums.slice(i, j).join(', ')}]`,
        `${base} + ${charge} + ${dp[j]} = ${total}`,
        `Gold gives ${prefix[j]} × ${w} = ${base}. ${!isFinite(old) ? `Save this first option at index ${i}.` : cheaper ? `This beats ${old}. Move the cut to ${j}.` : `Keep the cheaper option at ${old}.`}`,
        view(),
      );
    }
  }
  const bestCuts: number[] = [];
  for (let j = cut[0]; j < n; j = cut[j]) bestCuts.push(j);
  // Only the tiny teaching arrays are enumerated. The solution finds the cuts from dp.
  const options = range(2 ** (n - 1)).map((mask) => {
    const cuts = range(n - 1, 1).filter((j) => (mask & (1 << (j - 1))) !== 0);
    const total = sum(price(cuts).map((b) => b.amount));
    return row(total === dp[0] ? 'best' : cuts.length ? 'split' : 'whole', nums, undefined, {
      cuts,
      result: `cost ${total}`,
      good: total === dp[0] ? range(n) : [],
    });
  });
  show(
    20,
    17,
    'Compare the possible cuts',
    `Lowest cost = ${dp[0]}`,
    n === 1
      ? 'A single number leaves no place for a cut.'
      : 'Each line between numbers starts another block. The green plan has the lowest total.',
    { rows: options, note: 'Check the result by pricing each plan' },
  );
  const blocks = price(bestCuts);
  return end(
    20,
    17,
    dp[0],
    bestCuts.length
      ? `The winning blocks cost ${blocks.map((b) => b.amount).join(' + ')} = ${dp[0]}.`
      : 'Keep the whole array together. One block gives the lowest cost.',
    {
      rows: [
        row('nums', nums, undefined, { cuts: bestCuts, good: range(n) }),
        row('cost', cost, undefined, { cuts: bestCuts }),
        states(0),
      ],
      note: blocks.map((b) => '[' + nums.slice(b.start, b.stop).join(', ') + ']').join('  '),
    },
  );
}

function sale(items: number[][], budget: number, second: boolean) {
  const { show, idea, end } = story();
  const dp = Array<number>(budget + 1).fill(0);
  const factors = items.map((item) => item[0]),
    prices = items.map((item) => item[1]);
  const multiples = (i: number) => range(items.length).filter((j) => j !== i && factors[j] % factors[i] === 0);
  const list = (i?: number, gifts: number[] = []) => [
    row('factor', factors, i, { good: gifts }),
    row('price', prices, i),
  ];
  const table = (c?: number, src?: number) => [
    row('budget', range(budget + 1), c),
    row('dp', dp, c, { read: src, link: src === undefined || c === undefined ? undefined : [src, c] }),
  ];
  const gifts = multiples(0),
    price = prices[0],
    copies = Math.floor(budget / price);
  show(
    1,
    2,
    'Pick an item to buy',
    `Budget ${budget}   ·   price ${price}`,
    `Try the item with factor ${factors[0]}. Each other multiple of ${factors[0]} unlocks one free item.`,
    {
      rows: list(0, gifts),
      note: gifts.length
        ? `Other multiples: ${gifts.map((i) => factors[i]).join(', ')}`
        : 'There are no other multiples',
    },
  );
  const free = (paid: number) => (second ? Math.min(paid, gifts.length) : paid > 0 ? gifts.length : 0);
  if (!copies) {
    idea(
      2,
      3,
      'Check the prices first',
      `${Math.min(...prices)} > ${budget}`,
      'Even the cheapest item is out of reach. A reward needs a paid purchase first.',
      { rows: list(), note: 'No purchase fits the budget' },
    );
  }
  for (let paid = 1; paid <= copies; paid++) {
    const earned = free(paid) - free(paid - 1);
    const purchases = range(paid, 1);
    (paid === 1 && (!gifts.length || copies < 2) ? idea : show)(
      1,
      2,
      `Buy copy ${paid}`,
      `${paid} paid + ${free(paid)} free = ${paid + free(paid)}`,
      !gifts.length
        ? 'No other factor is a multiple. Each purchase adds one paid item.'
        : earned
          ? second
            ? `One paid copy earns one gift. Rewards left = ${gifts.length - free(paid)}.`
            : 'The first purchase gets all the rewards for this factor at once.'
          : 'The rewards are used up. This copy adds just the paid item.',
      {
        rows: [
          row('copy', purchases, paid - 1, { slots: copies, columnLabels: range(copies, 1).map((i) => '#' + i) }),
          row(
            'price',
            purchases.map(() => price),
            paid - 1,
            { slots: copies },
          ),
          row(
            'free',
            purchases.map((i) => free(i) - free(i - 1)),
            undefined,
            { slots: copies, good: range(paid).filter((i) => free(i + 1) > free(i)) },
          ),
          row(
            'total',
            purchases.map((i) => i + free(i)),
            paid - 1,
            { slots: copies },
          ),
        ],
        note: `Spent ${paid * price} of ${budget}   ·   ${budget - paid * price} left`,
      },
    );
  }
  if (gifts.length && copies >= 2) {
    idea(
      second ? 22 : 21,
      second ? 21 : 20,
      'Why go backward?',
      'Use reward 1 only once',
      `If budget ${price} updates first, budget ${2 * price} can reuse the same reward. Start from the right.`,
      {
        rows: [
          row('budget', [0, price, price * 2], undefined, { columnLabels: ['start', 'price', '2×price'] }),
          row('before', [0, 0, 0], 1),
          row('forward', [0, 1 + free(1), 2 * (1 + free(1))], undefined, { bad: 2 }),
          row('backward', [0, 1 + free(1), 1 + free(1)], undefined, { good: 2 }),
        ],
        note: second ? 'Reward 2 comes in the next pass' : 'Repeat purchases come in the next pass',
      },
    );
  }
  show(
    2,
    3,
    'Compare all the budgets',
    'dp[c] = most items for c coins',
    'Buying just one type gave us a starting plan. Now let each budget choose among all types.',
    { rows: table(), note: 'Before shopping, every basket is empty' },
  );
  for (const [i, [factor, price]] of items.entries()) {
    const rewards = multiples(i);
    show(
      13,
      14,
      `Check factor ${factor}`,
      `${price} coins   ·   ${rewards.length} free ${rewards.length === 1 ? 'item' : 'items'}`,
      !rewards.length
        ? 'Skip the item itself. No other factor is a multiple, so there are no free items.'
        : second
          ? 'Green marks the multiples. Each paid copy can claim at most one reward.'
          : 'Green marks the multiples. The first paid copy claims all of them.',
      { rows: list(i, rewards), note: `Budget = ${budget}` },
    );
    const passes = second ? rewards.length : 1;
    for (let pass = 0; pass <= passes; pass++) {
      const bonus = pass < passes,
        gain = bonus ? (second ? 2 : rewards.length + 1) : 1;
      const js = bonus ? (second ? [21, 22] : [19, 21]) : [second ? 32 : 29];
      const py = bonus ? (second ? [20, 21] : [18, 20]) : [second ? 29 : 27];
      const line = js[js.length - 1] + 1,
        p = py[py.length - 1] + 1;
      const next = dp.slice();
      const first = bonus ? budget : price;
      const moves = [];
      for (let c = first; c >= price && c <= budget; c += bonus ? -1 : 1) {
        const src = c - price,
          old = next[c],
          base = next[src];
        next[c] = Math.max(old, base + gain);
        moves.push({ c, src, old, base });
      }
      const tag = bonus ? (second ? `Reward ${pass + 1} of ${passes}` : 'First purchase') : 'Repeat purchases';
      const improves = next.some((v, c) => v > dp[c]);
      const explain = bonus
        ? 'Go from high to low. Each smaller budget still holds its old basket, so this offer is used once.'
        : 'Go from low to high. Now a bigger budget can reuse a purchase from a smaller budget.';
      const note = `${tag}   ·   factor ${factor}`;
      show(
        js,
        py,
        !moves.length ? 'Skip an unaffordable item' : bonus ? 'Use this offer once' : 'Allow repeat purchases',
        !moves.length ? `${price} > ${budget}` : `Pay ${price} → get ${gain}`,
        !moves.length ? 'Even the largest budget is too small. The loop skips this purchase.' : explain,
        { rows: table(), note },
      );
      if (!moves.length) break;
      if (!improves) {
        show(
          [line, line + 1, line + 2],
          [p, p + 1, p + 2],
          'Keep the existing baskets',
          `No improvement from ${price} to ${budget}`,
          `Even with ${budget} coins, buying earns ${dp[budget - price] + gain} items. We already have ${dp[budget]}.`,
          { rows: table(budget, budget - price), note },
        );
        continue;
      }
      for (const { c, src, old, base } of moves) {
        dp[c] = Math.max(old, base + gain);
        show(
          [line, line + 1, line + 2],
          [p, p + 1, p + 2],
          `Shop with ${c} coins`,
          `max(${old}, ${base} + ${gain}) = ${dp[c]}`,
          `Pay ${price}. The ${src} coins left can buy ${base} more. ${dp[c] > old ? `Save ${dp[c]} items here.` : 'Keep the old count.'}`,
          { rows: table(c, src), note },
        );
      }
    }
  }
  return end(
    second ? 40 : 37,
    second ? 35 : 33,
    dp[budget],
    copies + free(copies) === dp[budget]
      ? `With ${budget} coins, ${copies} paid and ${free(copies)} free give the best total.`
      : 'The final budget includes paid items and all earned rewards.',
    table(budget),
  );
}

function storeLesson(second: boolean) {
  return {
    ...lesson(
      second ? 'Spend limited rewards' : 'Count the first purchase once',
      (items: number[][], budget: number) => sale(items, budget, second),
      [
        second
          ? [
              [1, 2],
              [2, 3],
              [3, 3],
            ]
          : [
              [2, 2],
              [4, 2],
            ],
        6,
      ],
      [
        'No rewards',
        [
          [2, 2],
          [3, 3],
        ],
        5,
      ],
      [
        'Too expensive',
        [
          [1, 4],
          [2, 5],
        ],
        3,
      ],
    ),
    solutionIndex: 1,
  };
}
export const costs = {
  3500: lesson(
    'Choose the cheapest cuts',
    partition,
    [[3, 1, 4], [4, 6, 6], 1],
    ['One number', [5], [3], 2],
    ['High block charge', [1, 2, 3], [1, 1, 2], 9],
  ),
  3946: storeLesson(false),
  3947: storeLesson(true),
};
