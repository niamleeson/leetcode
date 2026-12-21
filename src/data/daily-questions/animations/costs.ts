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
    'What if we make no cuts?',
    `(${one.p} + ${k}) × ${one.w} = ${one.amount}`,
    `The top row adds up to ${one.p}. Add ${k} for the first block, then multiply by ${one.w} from the cost row. We pay ${one.amount}.`,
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
        i === 0 ? 'How much is the first block?' : 'What changes for block two?',
        `(${p} + ${k * (i + 1)}) × ${w} = ${amount}`,
        i === 0
          ? `Look left of the cut. Add ${k} to the highlighted sum of ${p}, then multiply by ${w}. The first block costs ${amount}.`
          : `Use the whole top row, add ${2 * k} for block two, then multiply by just the last cost. This block costs ${amount}.`,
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
      'Why pay twice for the last cost?',
      `k = ${k}   ·   ${pair.length} starts`,
      `Each block start adds a fee to every column from there on. The last column pays ${k * cost[n - 1]} for each start.`,
      {
        rows: [row('cost', cost, undefined, { cuts, result: 'original' }), ...chargeRows],
        note: 'Only the extra charges are shown below cost',
      },
    );
    show(
      17,
      16,
      'What can we reuse after a cut?',
      'dp[i] = cheapest finish from i',
      `The cheapest way to finish from index ${n - 1} stays the same. Save it for every plan that cuts here.`,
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
      i === 0 ? 'Why do both totals start at zero?' : `What do we add at index ${i}?`,
      `${i + 1} numbers   ·   ${prefix[i + 1]} and ${weight[i + 1]}`,
      i === 0
        ? `We start with no numbers. Add the first column and the totals become ${prefix[i + 1]} and ${weight[i + 1]}.`
        : `Add ${nums[i]} to the top total and ${cost[i]} to the cost total. The new totals are ${prefix[i + 1]} and ${weight[i + 1]}.`,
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
    'Why start on the right?',
    `dp[${n}] = 0`,
    'Past the last number, we owe zero. Moving left lets us use the cost we already know on the right.',
    [row('nums', nums, undefined, { slots: n + 1 }), states(n)],
  );
  for (let i = n - 1; i >= 0; i--) {
    const charge = k * (weight[n] - weight[i]);
    show(
      14,
      [11, 13],
      `What does starting at ${i} add?`,
      `${k} × (${weight[n]} − ${weight[i]}) = ${charge}`,
      `Multiply the highlighted total of ${weight[n] - weight[i]} by ${k}. The fee for starting this block is ${charge}.`,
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
        j === n ? 'What if we take the rest?' : `What if we cut before index ${j}?`,
        `${base} + ${charge} + ${dp[j]} = ${total}`,
        `The block costs ${base}, the fee is ${charge}, and the rest costs ${dp[j]}. ${!isFinite(old) ? `Save ${total} as our first total.` : cheaper ? `${total} beats ${old}, so save it.` : `Keep ${old}. This option costs ${total}.`}`,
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
    'Which plan costs the least?',
    `Lowest cost = ${dp[0]}`,
    n === 1
      ? `With just one number there is no place for a cut. Our only plan costs ${dp[0]}.`
      : `Each dashed line shows a cut. Compare the totals on the right. The green plan wins at ${dp[0]}.`,
    { rows: options, note: 'Check the result by pricing each plan' },
  );
  const blocks = price(bestCuts);
  return end(
    20,
    17,
    dp[0],
    bestCuts.length
      ? `Return ${dp[0]}. The winning blocks cost ${blocks.map((b) => b.amount).join(' and ')}. Adding them gives the lowest total.`
      : `Return ${dp[0]}. Keeping the whole array in one block gives the lowest cost.`,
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
    `What can factor ${factors[0]} unlock?`,
    `Budget ${budget}   ·   price ${price}`,
    !gifts.length
      ? `No gifts here. None of the other factors is a multiple of ${factors[0]}.`
      : second
        ? `Other multiples of ${factors[0]} are possible gifts. Each paid copy can claim one new gift.`
        : `The first purchase unlocks every other multiple of ${factors[0]}. Each green cell marks a possible gift.`,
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
      'Can we afford a single item?',
      `${Math.min(...prices)} > ${budget}`,
      `No. The lowest price is ${Math.min(...prices)} coins, and we have ${budget}. Without a purchase, there are no gifts.`,
      { rows: list(), note: 'No purchase fits the budget' },
    );
  }
  for (let paid = 1; paid <= copies; paid++) {
    const earned = free(paid) - free(paid - 1);
    const purchases = range(paid, 1);
    (paid === 1 && (!gifts.length || copies < 2) ? idea : show)(
      1,
      2,
      paid === 1 ? 'What comes with the first copy?' : `Does copy ${paid} earn a gift?`,
      `${paid} paid + ${free(paid)} free = ${paid + free(paid)}`,
      !gifts.length
        ? `No gift. Each purchase adds just the paid item. The total is now ${paid}.`
        : earned
          ? second
            ? `${paid === 1 ? 'One gift.' : 'Yes, a different gift.'} We now have ${paid} paid and ${free(paid)} free, for ${paid + free(paid)} in all.`
            : `We get ${earned} free ${earned === 1 ? 'item' : 'items'} on the first purchase. With the paid copy, that makes ${1 + earned} items.`
          : `No. We already claimed every gift for this factor. The paid copy brings our total to ${paid + free(paid)}.`,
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
      'Why start with the larger budget?',
      'Use reward 1 only once',
      `Filling the ${price} coin column first would count the gift twice at ${2 * price} coins. Start on the right to avoid it.`,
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
    'What does each column track?',
    'dp[c] = most items for c coins',
    'The top row is our budget. The bottom row saves the most items we can get. We start with empty baskets.',
    { rows: table(), note: 'Before shopping, every basket is empty' },
  );
  for (const [i, [factor, price]] of items.entries()) {
    const rewards = multiples(i);
    show(
      13,
      14,
      `Which gifts go with factor ${factor}?`,
      `${price} coins   ·   ${rewards.length} free ${rewards.length === 1 ? 'item' : 'items'}`,
      !rewards.length
        ? `None. Skip the item itself. No other factor is a multiple of ${factor}.`
        : second
          ? `The green factors are multiples of ${factor}. Each paid copy can claim one unused gift.`
          : `The green factors are multiples of ${factor}. The first paid copy claims them all.`,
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
        ? `Work down from ${budget} coins to ${price}. The smaller budgets still have their old counts, so we cannot buy twice.`
        : `Start at ${price} coins and move right. A larger budget can use a smaller basket that already has this item.`;
      const note = `${tag}   ·   factor ${factor}`;
      show(
        js,
        py,
        !moves.length
          ? `Can we spend ${price} coins?`
          : bonus
            ? second
              ? `How do we claim gift ${pass + 1} once?`
              : 'How do we count one purchase?'
            : 'How can we buy more copies?',
        !moves.length ? `${price} > ${budget}` : `Pay ${price} → get ${gain}`,
        !moves.length ? `No. Even our largest budget is only ${budget} coins, so we skip this item.` : explain,
        { rows: table(), note },
      );
      if (!moves.length) break;
      if (!improves) {
        show(
          [line, line + 1, line + 2],
          [p, p + 1, p + 2],
          'Does any basket improve?',
          `No improvement from ${price} to ${budget}`,
          `No. For example, with ${budget} coins this option gives ${dp[budget - price] + gain} items. We already have ${dp[budget]}.`,
          { rows: table(budget, budget - price), note },
        );
        continue;
      }
      for (const { c, src, old, base } of moves) {
        dp[c] = Math.max(old, base + gain);
        const option =
          src === 0
            ? `Spending it all here gives us ${gain} ${gain === 1 ? 'item' : 'items'}.`
            : base === 0
              ? `The arrow starts at an empty basket. This purchase gives us ${gain} ${gain === 1 ? 'item' : 'items'}.`
              : `Follow the arrow from column ${src}. Add ${gain} to the saved count of ${base} to get ${base + gain}.`;
        show(
          [line, line + 1, line + 2],
          [p, p + 1, p + 2],
          bonus ? `Does the offer help at ${c} coins?` : `Can ${c} coins buy more items now?`,
          `max(${old}, ${base} + ${gain}) = ${dp[c]}`,
          dp[c] > old
            ? `Yes. ${option} Save ${dp[c]} instead of ${old}.`
            : `No. ${option} ${base + gain === old ? `That ties our best of ${old}.` : `Keep ${old}, which beats ${base + gain}.`}`,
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
      ? copies
        ? `Return ${dp[budget]}. With ${budget} coins we can get ${copies} paid and ${free(copies)} free. No other basket beats that.`
        : 'Return zero. Our budget cannot cover even the cheapest item.'
      : `Return ${dp[budget]}. The last column counts both the paid items and their gifts.`,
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
