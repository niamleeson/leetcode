import { lesson, range, row, story, type Board } from './story';

const term = (n: number) => (n < 0 ? `(${n})` : String(n));
const count = (n: number, noun: string) => `${n} ${noun}${n === 1 ? '' : 's'}`;

function ranges(nums: number[]) {
  const { show, idea, end } = story();
  const n = nums.length;
  const sums = [0, 0];
  const totals = () => `max sum = ${sums[0]}     min sum = ${sums[1]}`;
  // Keep every slice under its original indices, including equal values.
  function slice(start: number, stop: number, mid?: number) {
    const values = nums.slice(start, stop + 1);
    const high = Math.max(...values),
      low = Math.min(...values);
    return row(
      start === stop ? `at ${start}` : `${start} to ${stop}`,
      values,
      mid === undefined ? undefined : mid - start,
      {
        offset: start,
        slots: n,
        result: mid === undefined ? `${high} − ${term(low)} = ${high - low}` : `→ ${nums[mid]}`,
      },
    );
  }

  const header = row('nums', nums, undefined, { result: 'range' });
  const first = slice(0, Math.min(1, n - 1));
  show(
    27,
    25,
    'Find the range of one subarray',
    'range = largest − smallest',
    `A subarray is a continuous slice. In [${first.cells.join(', ')}], subtract the smallest value from the largest.`,
    [header, first],
  );
  const slices = n === 1 ? [first] : nums.flatMap((_, i) => range(n - i - 1, i + 1).map((j) => slice(i, j)));
  if (n > 1) {
    const highs = slices.map((s) => Math.max(...s.cells.map(Number)));
    const lows = slices.map((s) => Math.min(...s.cells.map(Number)));
    const sum = (values: number[]) => values.reduce((a, b) => a + b, 0);
    const differences = highs.map((high, i) => high - lows[i]);
    show(
      27,
      25,
      'Add up the ranges',
      `${differences.join(' + ')} = ${sum(differences)}`,
      'These are all the slices with at least two numbers. A single number has range zero.',
      { rows: [header, ...slices], note: 'Each row is one subarray' },
    );
    show(
      27,
      25,
      'Group the largest values first',
      `${sum(highs)} − ${term(sum(lows))} = ${sum(differences)}`,
      'Add the largest values, then subtract the smallest. A single number adds equally to both sums.',
      {
        rows: [
          row('largest', highs, undefined, {
            columnLabels: slices.map((s) => s.label.replace(' to ', '–')),
            result: `sum = ${sum(highs)}`,
            good: range(highs.length),
          }),
          row('smallest', lows, undefined, { result: `sum = ${sum(lows)}`, read: range(lows.length) }),
        ],
        note: 'Each column is one slice',
      },
    );
    // Show one complete group before introducing the stack.
    const winner = nums.lastIndexOf(Math.max(...nums));
    const examples = range(winner + 1).flatMap((i) => range(n - winner, winner).map((j) => slice(i, j, winner)));
    const value = nums[winner];
    idea(
      27,
      25,
      'How often does one index win?',
      `${examples.map(() => term(value)).join(' + ')} = ${value} × ${examples.length}`,
      `Index ${winner} wins ${examples.length} times. Add ${value} once for each slice. The later index wins ties.`,
      {
        rows: [row('nums', nums, winner, { result: 'maximum' }), ...examples],
        note: 'Include single numbers in both passes',
      },
    );
  }

  for (const pass of [0, 1]) {
    const maximum = pass === 0;
    const kind = maximum ? 'maximum' : 'minimum';
    const short = maximum ? 'max' : 'min';
    const stronger = maximum ? 'larger' : 'smaller';
    const stack: number[] = [];
    const view = (incoming?: number, mid?: number): Board => ({
      rows: [
        row('nums', nums, mid, { read: incoming }),
        row('stack', stack, mid === undefined ? undefined : stack.indexOf(mid), {
          slots: n,
          read: incoming === undefined ? undefined : stack.indexOf(incoming),
        }),
      ],
      note: mid === undefined ? totals() : `Stack top = index ${mid}    New = index ${incoming}`,
    });
    (maximum && n === 1 ? idea : show)(
      [4, 5, 6],
      [5, 6, 7],
      `Count each ${kind}`,
      `A ${stronger} or equal value wins`,
      n === 1
        ? 'A single number is both largest and smallest. Its two contributions cancel.'
        : maximum
          ? 'The stack holds indices. Each waits to see how far its value can stay the largest.'
          : 'Start over for the smallest values. A tie still goes to the later index.',
      view(),
    );
    for (let right = 0; right <= n; right++) {
      if (right === n) {
        show(
          [7, 8, 10],
          [8, 9, 11],
          'Reach the end of the array',
          `Last possible end = ${n - 1}`,
          'Nothing else can arrive. Count the slices for each index still on the stack.',
          view(),
        );
      }
      while (stack.length) {
        const mid = stack[stack.length - 1];
        const value = nums[mid];
        if (right < n) {
          const other = nums[right],
            keep = maximum ? value > other : value < other;
          const tie = value === other;
          show(
            [maximum ? 12 : 13, 14],
            [maximum ? 12 : 13, 14],
            keep
              ? `${value} can still be the ${kind}`
              : tie
                ? 'The later copy wins the tie'
                : `${other} takes over as ${kind}`,
            `${short}(${value}, ${other}) = ${keep ? value : other}`,
            keep
              ? `A slice can include ${other} and still have ${value} as its ${kind}. Keep index ${mid}.`
              : tie
                ? `Pop index ${mid}. If a slice includes both copies of ${value}, count it only at index ${right}.`
                : `Once a slice includes ${other}, ${value} can’t be its ${kind}. Stop before index ${right}.`,
            view(right, mid),
          );
          if (keep) break;
        }
        stack.pop();
        const left = stack[stack.length - 1] ?? -1;
        const starts = mid - left,
          ends = right - mid,
          ways = starts * ends;
        // Enumerate the small worked examples to illustrate the product used by the actual solution.
        const matches = range(starts, left + 1).flatMap((i) => range(ends, mid).map((j) => slice(i, j, mid)));
        const outside = range(n).filter((i) => i <= left || i >= right);
        const rows = [row('nums', nums, mid, { result: kind, dim: outside }), ...matches];
        if (left >= 0 && starts > 1) {
          show(
            [17, 18],
            [17, 18],
            'How far left can we go?',
            `First start = ${left} + 1 = ${left + 1}`,
            `After popping ${mid}, index ${left} is on top. Its ${nums[left]} is ${stronger} than ${value}, so start after it.`,
            {
              rows: [row('nums', nums, mid, { bad: left }), row('stack', stack, stack.length - 1, { slots: n })],
              note: `Index ${left} blocks the slice on the left`,
            },
          );
        }
        const positions = (start: number, length: number) =>
          length === 2 ? `${start} or ${start + 1}` : `${start}, ${start + 1} or ${start + 2}`;
        const why =
          ways === 1
            ? `Only [${value}] counts here. A longer slice would give the ${kind} to another index.`
            : starts === 1
              ? `Start at index ${mid}. The slice can end at index ${positions(mid, ends)}.`
              : ends === 1
                ? `Each slice ends at index ${mid}. It can start at index ${positions(left + 1, starts)}.`
                : `Start at ${positions(left + 1, starts)}. For either start, end at ${positions(mid, ends)}. That gives four slices.`;
        show(
          [17, 18, 19],
          [17, 18, 19],
          `Where does index ${mid} win?`,
          `${count(starts, 'start')} × ${count(ends, 'end')} = ${ways}`,
          n === 1 ? 'There is just one place to start and end.' : why,
          { rows, note: `Gold marks the ${kind} in each slice` },
        );
        const old = sums[pass],
          amount = value * ways;
        sums[pass] += amount;
        show(
          20,
          20,
          `Add to the ${kind} sum`,
          `${old} + (${value} × ${ways}) = ${sums[pass]}`,
          ways === 1
            ? `Add ${value} once for this single slice.`
            : `Each slice adds ${value}. Together they add ${amount} to the ${kind} sum.`,
          { rows, note: totals() },
        );
      }
      if (right < n) {
        stack.push(right);
        show(
          22,
          [21, 22],
          `Push index ${right}`,
          `nums[${right}] = ${nums[right]}`,
          `Keep index ${right} on the stack until a ${stronger} or equal value arrives or the array ends.`,
          view(right),
        );
      }
    }
    show(
      24,
      23,
      `Finish the ${kind} pass`,
      `${kind} sum = ${sums[pass]}`,
      n === 1
        ? `Our only slice has ${nums[0]} as its ${kind}.`
        : `All ${(n * (n + 1)) / 2} slices have now contributed their ${kind}.`,
      view(),
    );
  }
  const answer = sums[0] - sums[1];
  return end(
    27,
    25,
    answer,
    n === 1
      ? 'The largest and smallest values are equal. The only slice has range zero.'
      : `The single numbers added ${nums.reduce((a, b) => a + b, 0)} to both sums. They cancel, giving the same answer as before.`,
    { rows: [header, ...slices], note: totals() },
    `${sums[0]} − ${term(sums[1])} = ${answer}`,
  );
}

export const subarrayRanges = {
  2104: lesson(
    'Subarray ranges with a stack',
    ranges,
    [[1, 3, 3]],
    ['Negative value', [4, -2, 1]],
    ['Single value', [5]],
  ),
};
