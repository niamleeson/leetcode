import { lesson, range, row, story, type Board } from './story';

function encoded(s1: string, s2: string) {
  const { show, end } = story();
  const n = s1.length,
    m = s2.length,
    slots = Math.max(n, m) + 1;
  const digit = (c: string) => c >= '1' && c <= '9';
  const seen = new Set<string>();
  const signed = (n: number) => (n > 0 ? '+' + n : String(n));
  // Gold marks the next character. A green band shows what this move consumed.
  function view(i: number, j: number, gap: number, fromI = i, fromJ = j, failed = false): Board {
    const tape = (name: string, s: string, pos: number, from: number) =>
      row(name, [...s, 'end'], pos, {
        slots,
        dim: range(from),
        good: range(pos - from, from),
        band: pos > from ? [from, pos - 1] : undefined,
        bad: failed ? pos : undefined,
      });
    const count = Math.abs(gap);
    const blanks = count > 12 ? ['?', '×', count] : Array<string>(count).fill('?');
    return {
      rows: [
        tape('s1', s1, i, fromI),
        tape('s2', s2, j, fromJ),
        row(gap > 0 ? 'from s1' : gap < 0 ? 'from s2' : 'blanks', blanks, undefined, {
          read: range(blanks.length),
        }),
      ],
      note: `i = ${i}     j = ${j}     gap = ${signed(gap)}`,
    };
  }
  const balance = (gap: number) =>
    gap === 0
      ? 'The two sides are level.'
      : `${gap > 0 ? 's1' : 's2'} has ${Math.abs(gap)} ${Math.abs(gap) === 1 ? 'blank' : 'blanks'} left to fill.`;
  show(
    34,
    38,
    'Start with both strings aligned',
    'gap = 0 − 0 = 0',
    'Count decoded letters read so far in s1 minus those in s2. Gold marks the next characters. Each ? is a blank.',
    view(0, 0, 0),
  );
  function match(i: number, j: number, gap: number): boolean {
    if (i === n && j === m) {
      show(
        6,
        [8, 9],
        'Check both ends',
        `gap = ${signed(gap)}`,
        gap === 0
          ? 'Both strings end here and every blank is filled.'
          : 'Both strings ended with blanks still open. This choice fails.',
        view(i, j, gap, i, j, gap !== 0),
      );
      return gap === 0;
    }
    const key = `${i},${j},${gap}`;
    if (seen.has(key)) {
      show(
        [7, 8],
        [6, 7],
        'Reuse a failed result',
        `match(${key}) = false`,
        'We already tried these positions with this gap. The remaining choices are identical.',
        view(i, j, gap, i, j, true),
      );
      return false;
    }
    seen.add(key);
    const first = gap <= 0 && digit(s1[i]);
    if (first || (gap >= 0 && digit(s2[j]))) {
      const s = first ? s1 : s2,
        from = first ? i : j,
        side = first ? 's1' : 's2';
      const choices = first ? [11, 12] : [19, 20],
        pyChoices = first ? [11, 12] : [20, 21];
      if (digit(s[from + 1])) {
        show(
          choices,
          pyChoices,
          'Choose the length of a number',
          `${side} at ${from}   ·   ${s.slice(from).match(/^[0-9]+/)?.[0]}`,
          'Try one digit first. If that fails, come back and extend the number by one digit.',
          view(i, j, gap),
        );
      }
      let size = 0;
      for (let p = from; digit(s[p]); p++) {
        if (p !== from) {
          show(
            first ? 13 : 21,
            first ? 13 : 22,
            'Backtrack to the digit run',
            `restore (${i}, ${j}, ${signed(gap)})`,
            `Reading ${size} here failed. Keep the same starting positions and try one more digit.`,
            view(i, j, gap),
          );
        }
        size = size * 10 + Number(s[p]);
        const next = first ? gap + size : gap - size;
        const a = first ? p + 1 : i,
          b = first ? j : p + 1;
        show(
          first ? [14, 15] : [22, 23],
          first ? [16, 17] : [25, 26],
          `Read ${size} on ${side}`,
          `${signed(gap)} ${first ? '+' : '−'} ${size} = ${signed(next)}`,
          `${first ? 'Add' : 'Subtract'} ${size} for ${side}. ${balance(next)}`,
          view(a, b, next, i, j),
        );
        if (match(a, b, next)) return true;
      }
      if (digit(s[from + 1])) {
        show(
          first ? 17 : 25,
          first ? 19 : 28,
          'No split worked here',
          `match(${key}) = false`,
          'Every possible first number at this position failed. Return to the previous choice.',
          view(i, j, gap, i, j, true),
        );
      }
      return false;
    }
    if (gap !== 0) {
      const second = gap > 0,
        nextSide = second ? 's2' : 's1',
        ch = second ? s2[j] : s1[i];
      const js = second ? 28 : 29,
        py = second ? [30, 31] : [32, 33];
      if (!ch) {
        show(
          js,
          py,
          'One side ran out',
          `${nextSide} ended   ·   gap = ${signed(gap)}`,
          `${nextSide} has no letters left to fill ${Math.abs(gap)} more ${Math.abs(gap) === 1 ? 'blank' : 'blanks'}. This choice fails.`,
          view(i, j, gap, i, j, true),
        );
        return false;
      }
      const a = second ? i : i + 1,
        b = second ? j + 1 : j,
        next = gap + (second ? -1 : 1);
      show(
        js,
        py,
        `Fill one blank with “${ch}”`,
        `${signed(gap)} ${second ? '−' : '+'} 1 = ${signed(next)}`,
        `Read one letter from ${nextSide}. ${balance(next)}`,
        view(a, b, next, i, j),
      );
      return match(a, b, next);
    }
    if (s1[i] !== s2[j]) {
      show(
        30,
        [34, 35],
        'No blank can cover the mismatch',
        `${s1[i] ?? 'end'} ≠ ${s2[j] ?? 'end'}`,
        'The gap is zero. The next letters must agree, so this path fails.',
        view(i, j, gap, i, j, true),
      );
      return false;
    }
    show(
      [30, 31],
      [34, 36],
      'Match the two letters',
      `${s1[i]} = ${s2[j]}`,
      'The gap is zero and both letters agree. Move both positions forward.',
      view(i + 1, j + 1, 0, i, j),
    );
    return match(i + 1, j + 1, 0);
  }
  const answer = match(0, 0, 0);
  return end(
    34,
    38,
    answer,
    answer
      ? 'We found a reading that matches every position. One successful reading is enough.'
      : 'All possible readings failed. These encodings cannot come from the same word.',
    answer ? view(n, m, 0) : { rows: [row('s1', s1), row('s2', s2)], note: 'No matching interpretation' },
  );
}

export const encodings = {
  2060: lesson(
    'Match strings by tracking the gap',
    encoded,
    ['a12b', 'a9xyzb'],
    ['Split the digits', '11b', 'a1b'],
    ['Conflicting letters', '11b', '11c'],
  ),
};
