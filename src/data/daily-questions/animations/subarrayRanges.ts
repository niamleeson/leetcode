import { lesson, range, row, story, type Board } from './story';

function ranges(nums: number[]) {
  const { show, end } = story();
  const n = nums.length;
  const sums = [0, 0];
  const totals = () => `max sum = ${sums[0]}     min sum = ${sums[1]}`;
  show(
    27,
    25,
    'Split the range into two sums',
    'sum of max − sum of min',
    'Find the maximum of every subarray, then do the same for minima. A later copy wins a tie.',
    { rows: [row('nums', nums)], note: totals() },
  );

  for (const pass of [0, 1]) {
    const maximum = pass === 0;
    const kind = maximum ? 'maximum' : 'minimum';
    const stack: number[] = [];
    const view = (right = -1, mid = -1, left?: number): Board => {
      const live = right >= 0 && right < n;
      const rows = [
        row('nums', nums, mid, {
          read: live ? right : [],
          band: left === undefined ? undefined : [left + 1, right - 1],
        }),
        row('stack', stack, stack.indexOf(mid), { slots: n, read: stack.indexOf(right) }),
      ];
      if (left !== undefined) {
        rows.push(
          row('starts', range(mid - left, left + 1), undefined, {
            offset: left + 1,
            slots: n,
            good: range(mid - left),
          }),
        );
        rows.push(
          row('ends', range(right - mid, mid), undefined, { offset: mid, slots: n, good: range(right - mid) }),
        );
      }
      return { rows, note: totals() };
    };
    show(
      [4, 5, 6],
      [5, 6, 7],
      maximum ? 'Sum the maxima' : 'Sum the minima',
      maximum ? 'larger or equal wins' : 'smaller or equal wins',
      maximum
        ? 'Store indices on the stack. Each waits for the first value to its right that wins against it.'
        : 'Start a fresh stack. Reverse the comparison and keep the same tie rule.',
      view(),
    );
    for (let right = 0; right <= n; right++) {
      if (right === n)
        show(
          [7, 8, 10],
          [8, 9, 11],
          'Close the remaining intervals',
          `right = ${n}   ·   end of array`,
          'No more values can arrive. Use the array length as the right boundary for every index still waiting.',
          view(right),
        );
      while (stack.length) {
        const mid = stack[stack.length - 1];
        if (right < n) {
          const a = nums[mid],
            b = nums[right],
            keep = maximum ? a > b : a < b;
          show(
            [11, maximum ? 12 : 13, 14],
            [maximum ? 12 : 13, 14],
            keep ? 'Keep the stack top' : a === b ? 'The later copy wins' : 'Found the right boundary',
            `${a} ${a === b ? '=' : a > b ? '>' : '<'} ${b}`,
            keep
              ? `Index ${mid} can still be the ${kind}. Leave it on the stack.`
              : `Index ${mid} can be the ${kind} only through index ${right - 1}. Pop it now.`,
            view(right, mid),
          );
          if (keep) break;
        }
        stack.pop();
        const left = stack[stack.length - 1] ?? -1;
        const starts = mid - left,
          ends = right - mid,
          ways = starts * ends;
        show(
          [17, 18, 19],
          [17, 18, 19],
          `Count choices for index ${mid}`,
          `${starts} × ${ends} = ${ways} ${ways === 1 ? 'subarray' : 'subarrays'}`,
          `The boundaries are ${left} and ${right}. Pair each green start with every green end.`,
          view(right, mid, left),
        );
        const old = sums[pass],
          amount = nums[mid] * ways;
        sums[pass] += amount;
        show(
          20,
          20,
          `Add this ${kind}`,
          `${old} + (${nums[mid]} × ${ways}) = ${sums[pass]}`,
          `Index ${mid} contributes ${amount} to the ${kind} sum. Each subarray counts once.`,
          view(right, mid, left),
        );
      }
      if (right < n) {
        stack.push(right);
        show(
          22,
          [21, 22],
          `Push index ${right}`,
          `nums[${right}] = ${nums[right]}`,
          `The stack now holds indices in ${maximum ? 'decreasing' : 'increasing'} order of value.`,
          view(right),
        );
      }
    }
    show(
      24,
      23,
      `Finish the ${kind} pass`,
      `${kind} sum = ${sums[pass]}`,
      `The stack is empty. Every subarray has contributed its ${kind}.`,
      view(),
    );
  }
  const answer = sums[0] - sums[1];
  return end(
    27,
    25,
    answer,
    'Subtract the sum of the minima from the sum of the maxima.',
    [
      row('nums', nums),
      row('max sum', [sums[0]]),
      row('min sum', [sums[1]]),
      row('ranges', [answer], undefined, { good: 0 }),
    ],
    `${sums[0]} − ${sums[1] < 0 ? '(' + sums[1] + ')' : sums[1]} = ${answer}`,
  );
}

export const subarrayRanges = {
  2104: lesson(
    'Count ranges with a monotonic stack',
    ranges,
    [[1, 3, 3]],
    ['Negative value', [4, -2, 1]],
    ['Single value', [5]],
  ),
};
