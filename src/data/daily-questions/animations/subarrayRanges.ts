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
    'What is the range of this slice?',
    'range = largest − smallest',
    n === 1
      ? `Its only number is ${nums[0]}, so the largest and smallest values are equal. The range is zero.`
      : `Subtract the smallest value, ${Math.min(nums[0], nums[1])}, from the largest, ${Math.max(nums[0], nums[1])}. The range is ${Math.abs(nums[0] - nums[1])}.`,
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
      'What do all the ranges add up to?',
      `${differences.join(' + ')} = ${sum(differences)}`,
      `Add the ranges on the right to get ${sum(differences)}. We can skip single numbers because their range is zero.`,
      { rows: [header, ...slices], note: 'Each row is one subarray' },
    );
    show(
      27,
      25,
      'Can we add each row separately?',
      `${sum(highs)} − ${term(sum(lows))} = ${sum(differences)}`,
      `Yes. The largest values total ${sum(highs)} and the smallest total ${sum(lows)}. Subtract the second total to get ${sum(differences)}.`,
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
      `How often does index ${winner} win?`,
      `${examples.map(() => term(value)).join(' + ')} = ${value} × ${examples.length}`,
      `The highlighted ${value} is the maximum in ${examples.length} slices. ${nums.indexOf(value) !== winner ? 'The later copy wins ties.' : 'Add it once per slice.'}`,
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
      maximum ? 'Why save indices on a stack?' : 'What changes for the minimum?',
      `A ${stronger} or equal value wins`,
      n === 1
        ? maximum
          ? 'Save the position until we know how far the slice can go. With one number it stops right here.'
          : 'Nothing changes. The only number is also the smallest, so the two sums will cancel.'
        : maximum
          ? 'Each index waits on the stack until we see how far its value can stay the largest.'
          : 'Start with an empty stack. This time, smaller values win. Ties still go to the later index.',
      view(),
    );
    for (let right = 0; right <= n; right++) {
      if (right === n) {
        show(
          [7, 8, 10],
          [8, 9, 11],
          'What happens at the end?',
          `Last possible end = ${n - 1}`,
          `No slice can go past index ${n - 1}. We can now count the slices for each index still on the stack.`,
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
            tie ? `Which ${value} wins the tie?` : `Can ${value} stay the ${kind}?`,
            `${short}(${value}, ${other}) = ${keep ? value : other}`,
            keep
              ? `Yes. Adding ${other} leaves ${value} as the ${kind}, so keep index ${mid} on the stack.`
              : tie
                ? `The later copy at index ${right} wins. Remove index ${mid} so we count a slice with both copies only once.`
                : `No. The new value, ${other}, is ${stronger} than ${value}. Only slices ending before index ${right} can still count here.`,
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
            `We can start at index ${left + 1}. The new stack top points to ${nums[left]}, which is ${stronger} than ${value}, so stop there.`,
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
            ? `Only the slice containing ${value} alone counts here. In a longer slice another index wins.`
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
          `How much does index ${mid} add?`,
          `${old} + (${value} × ${ways}) = ${sums[pass]}`,
          ways === 1
            ? `Just ${value}. It wins one slice, so the ${kind} sum is now ${sums[pass]}.`
            : `Count ${value} once for each of the ${ways} slices. That adds ${amount}, bringing the ${kind} sum to ${sums[pass]}.`,
          { rows, note: totals() },
        );
      }
      if (right < n) {
        stack.push(right);
        show(
          22,
          [21, 22],
          `Why save index ${right}?`,
          `nums[${right}] = ${nums[right]}`,
          n === 1
            ? `This is our only value. Save its index so we can count it as the ${kind}.`
            : `The value ${nums[right]} can win new slices. Save its index until a ${stronger} or equal number arrives or we run out.`,
          view(right),
        );
      }
    }
    show(
      24,
      23,
      `What is the ${kind} total?`,
      `${kind} sum = ${sums[pass]}`,
      n === 1
        ? `Our only slice has ${nums[0]} as its ${kind}.`
        : `The total is ${sums[pass]}. Each of the ${(n * (n + 1)) / 2} slices has contributed its ${kind} exactly once.`,
      view(),
    );
  }
  const answer = sums[0] - sums[1];
  return end(
    27,
    25,
    answer,
    n === 1
      ? 'Return zero. The largest and smallest values are equal, so their difference is zero.'
      : `Return ${answer}. Subtract ${sums[1]} from ${sums[0]}. Single numbers added the same amount to both totals, so they cancel.`,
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
