import { lesson, range, row, story } from './story';

function partition(nums: number[], cost: number[], k: number) {
  const { show, end } = story();
  const n = nums.length;
  const prefix = [0],
    weight = [0],
    dp = Array<number>(n + 1).fill(Infinity),
    cut = Array<number>(n);
  const input = (i = -1) => [row('nums', nums, i), row('cost', cost, i)];
  const totals = (i = -1) => [
    row('prefix', prefix, i, { slots: n + 1 }),
    row('weight', weight, i, { slots: n + 1 }),
  ];
  const states = (i: number, j?: number) =>
    row(
      'dp',
      dp.map((x) => (isFinite(x) ? x : '∞')),
      i,
      { read: j, link: j !== undefined ? [j, i] : undefined },
    );
  show(
    [1, 2],
    [2, 3],
    'Choose the block boundaries',
    `k = ${k}`,
    'Each new block charges the remaining costs again. Find the cheapest set of cuts.',
    input(),
  );
  for (let i = 0; i < n; i++) {
    prefix.push(prefix[i] + nums[i]);
    weight.push(weight[i] + cost[i]);
    show(
      [5, 6, 7],
      [6, 7, 8],
      'Save the two running sums',
      `${prefix[i]} + ${nums[i]} = ${prefix[i + 1]}`,
      'Add the current number to prefix and its cost to weight. Both sums start at zero.',
      [...input(i), ...totals(i + 1)],
    );
  }
  dp[n] = 0;
  show(
    [10, 11],
    10,
    'Start at the empty suffix',
    `dp[${n}] = 0`,
    'Each dp cell is the cheapest way to finish from that index. Nothing remains at the end.',
    [...totals(), states(n)],
  );
  for (let i = n - 1; i >= 0; i--) {
    const charge = k * (weight[n] - weight[i]);
    show(
      [12, 14],
      [11, 13],
      `Start a block at ${i}`,
      `${k} × (${weight[n]} − ${weight[i]}) = ${charge}`,
      'This charge applies to every remaining cost, wherever the block ends.',
      [row('cost', cost, undefined, { band: [i, n - 1] }), row('weight', weight, [i, n]), states(i)],
    );
    for (let j = i + 1; j <= n; j++) {
      const w = weight[j] - weight[i],
        base = prefix[j] * w,
        total = base + charge + dp[j];
      const view = () => [row('prefix', prefix, j), row('weight', weight, [i, j], { band: [i, j] }), states(i, j)];
      show(
        [15, 16],
        [14, 15],
        j === i + 1 ? `Try index ${i} alone` : `Try indices ${i} to ${j - 1}`,
        `${prefix[j]} × ${w} = ${base}`,
        `Block weight is ${weight[j]} − ${weight[i]}. Multiply it by the prefix sum through index ${j - 1}.`,
        view(),
      );
      const cheaper = total < dp[i];
      if (cheaper) {
        dp[i] = total;
        cut[i] = j;
      }
      show(
        17,
        16,
        cheaper ? 'Save the lower cost' : 'Keep the earlier cut',
        `${base} + ${charge} + ${dp[j]} = ${total}`,
        `Add the block cost, charge and dp[${j}]. The best cost from index ${i} is ${dp[i]}.`,
        view(),
      );
    }
  }
  const parts: string[] = [];
  for (let i = 0; i < n; i = cut[i]) parts.push('[' + nums.slice(i, cut[i]).join(', ') + ']');
  return end(20, 17, dp[0], 'The cheapest plan starts at index 0. Each bracket below the rows marks one block.', {
    rows: [row('nums', nums), states(0)],
    note: parts.join('  '),
  });
}

function sale(items: number[][], budget: number, second: boolean) {
  const { show, end } = story();
  const dp = Array<number>(budget + 1).fill(0);
  const factors = items.map((v) => v[0]),
    prices = items.map((v) => v[1]);
  const list = (i = -1, reward: number[] = []) => [
    row('factor', factors, i, { good: reward }),
    row('price', prices, i),
  ];
  const table = (c = -1, src = -1) => [
    row('budget', range(budget + 1), c),
    row('dp', dp, c, { read: src, link: src >= 0 ? [src, c] : undefined }),
  ];
  show(
    2,
    3,
    'Start with an empty basket',
    `budget = ${budget}`,
    'Each dp cell stores the most items we can get for that much money.',
    [...list(), ...table()],
  );
  for (const [i, [factor, price]] of items.entries()) {
    const reward = range(items.length).filter((j) => i !== j && factors[j] % factor === 0);
    show(
      [4, 5, 8],
      [5, 6, 9],
      `Check factor ${factor}`,
      `price = ${price}`,
      'Choose this item. Which other factors are divisible by its factor?',
      list(i),
    );
    show(
      reward.length ? [10, 13, 14] : [10, 13],
      reward.length ? [11, 14, 15] : [11, 14],
      'Count rewards',
      `${reward.length} other ${reward.length === 1 ? 'multiple' : 'multiples'}`,
      reward.length
        ? `Each highlighted multiple of ${factor} earns a reward. Skip the item itself.`
        : 'No other factor is a multiple. Each purchase gives one item.',
      list(i, reward),
    );
    const passes = second ? reward.length : 1;
    for (let pass = 0; pass <= passes; pass++) {
      const bonus = pass < passes;
      const gain = bonus ? (second ? 2 : reward.length + 1) : 1;
      const js = bonus ? (second ? [21, 22] : [19, 21]) : [second ? 32 : 29];
      const py = bonus ? (second ? [20, 21] : [18, 20]) : [second ? 29 : 27];
      show(
        js,
        py,
        bonus ? 'Scan budgets downward' : 'Scan budgets upward',
        `pay ${price} → get ${gain}`,
        price > budget
          ? `The price exceeds the budget of ${budget}. This pass skips every cell.`
          : bonus
            ? second
              ? `Reward ${pass + 1} of ${passes}. Going backward lets this reward count once.`
              : 'Only the first purchase earns these extras. Going backward prevents reuse.'
            : 'Extra copies give one item each. Going forward lets a later budget reuse a purchase.',
        table(),
      );
      for (let c = bonus ? budget : price; c >= price && c <= budget; c += bonus ? -1 : 1) {
        const src = c - price,
          candidate = dp[src] + gain,
          old = dp[c];
        dp[c] = Math.max(old, candidate);
        const line = js[js.length - 1] + 1,
          p = py[py.length - 1] + 1;
        show(
          [line, line + 1, line + 2],
          [p, p + 1, p + 2],
          `Spend up to ${c}`,
          `max(${old}, ${dp[src]} + ${gain}) = ${dp[c]}`,
          `Pay ${price}. Read the count for ${src} and add ${gain}. ${candidate > old ? 'This improves the count.' : 'Keep the old count.'}`,
          {
            rows: table(c, src),
            note: `${bonus ? '← Single reward' : 'Repeat purchases →'}   ·   factor ${factor}`,
          },
        );
      }
    }
  }
  return end(
    second ? 40 : 37,
    second ? 35 : 33,
    dp[budget],
    'Read the last cell. It includes both paid items and rewards.',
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
