import { lesson, range, row, story, type Board } from './story';

const digit = (c: string) => c >= '1' && c <= '9';
const expand = (tokens: string[]) => tokens.map((t) => (digit(t[0]) ? '?'.repeat(Number(t)) : t)).join('');
const signed = (n: number) => (n > 0 ? '+' + n : String(n));
const blanks = (n: number) => `${n} blank${n === 1 ? '' : 's'}`;
type Reading = [string[], string[]];

function encoded(s1: string, s2: string) {
  const { show, idea, end } = story();
  const inputs = [s1, s2];
  const seen = new Set<string>();
  // Only the small lesson examples are expanded. The algorithm stores the length difference.
  const grouped = (s: string) => s.match(/\d+|[a-z]/g) ?? [];
  const width = Math.max(...inputs.map((s) => expand(grouped(s)).length));
  const rawWidth = Math.max(s1.length, s2.length);
  let success: Reading | undefined;

  function view(
    path: Reading,
    options: {
      before?: Reading;
      preview?: boolean;
      failed?: boolean;
      note?: string;
      focus?: 0 | 1;
      join?: boolean;
      witness?: boolean;
    } = {},
  ): Board {
    const { before, preview, failed, focus } = options;
    const decoded = path.map(expand);
    const common = Math.min(...decoded.map((s) => s.length));
    const oldCommon = before ? Math.min(...before.map((t) => expand(t).length)) : common;
    const failedLevel = failed && decoded[0].length === decoded[1].length;
    const tokens = path.map((parts, side) => {
      const unread = inputs[side].slice(parts.join('').length);
      const fresh = before && before[side].length < parts.length;
      const start = preview ? parts.findIndex((t) => digit(t[0])) : parts.length;
      const hot = focus === side ? range(options.join ? 2 : 1, start) : fresh ? [parts.length - 1] : [];
      return row('s' + (side + 1), [...parts, ...unread], hot, {
        slots: rawWidth,
        dim: range(unread.length, parts.length).filter(
          (i) => !hot.includes(i) && !(failedLevel && i === parts.length),
        ),
        bad: failedLevel && unread ? parts.length : undefined,
      });
    });
    const letters = decoded.map((s, side) => {
      const other = decoded[1 - side];
      // A literal fills the opposite placeholder. Two unknowns can stay unknown.
      const cells = [...s].map((c, i) => {
        if (preview || c !== '?') return c;
        if (other[i] && other[i] !== '?') return other[i];
        return options.witness ? 'm' : '?';
      });
      const hot =
        preview && focus === side
          ? range(Number(path[side].find((t) => digit(t[0]))), s.indexOf('?'))
          : before && common === oldCommon + 1 && cells[common - 1] !== '?'
            ? common - 1
            : undefined;
      const open = range(s.length - common, common);
      const mismatch = range(common).filter((i) => s[i] !== '?' && other[i] !== '?' && s[i] !== other[i]);
      return row('s' + (side + 1), cells, hot, {
        slots: width,
        good: preview ? [] : range(common),
        read: preview ? range(s.length).filter((i) => s[i] === '?') : open,
        bad: failed ? [...mismatch, ...open] : [],
      });
    });
    const [a, b] = decoded.map((s) => s.length);
    return {
      rows: [...tokens, ...letters],
      pairHeadings: [
        preview ? 'One possible reading' : 'Encoded · faded symbols are unread',
        preview ? 'Expanded strings' : 'Decoded so far',
      ],
      note:
        options.note ?? (preview ? `s1 length ${a}    s2 length ${b}` : `gap = ${a} − ${b} = ${signed(a - b)}`),
    };
  }
  const split: Reading = [[...s1], [...s2]];
  const joined: Reading = [grouped(s1), grouped(s2)];
  const digits = s1.match(/\d+/)![0];
  const sizes = [...digits].map(Number);
  const total = sizes.reduce((a, b) => a + b, 0);
  const splitLabel = sizes.join(' + ');
  const example = s2.match(/\d/)![0];
  show(
    34,
    38,
    'Could both rows hide one word?',
    'Each ? stands for one letter',
    `They could if every column lines up. The highlighted ${example} stands for ${Number(example) === 1 ? 'one unknown letter' : 'nine unknown letters'}.`,
    view(split, { preview: true, focus: 1, note: '? can be any letter' }),
  );
  idea(
    34,
    38,
    `What if we split ${digits}?`,
    `${splitLabel} = ${blanks(total)}`,
    expand(split[0]).length < expand(split[1]).length
      ? `The two digits give us ${total} blanks. The first row has ${expand(split[0]).length} letters, too short for the ${expand(split[1]).length} in the second.`
      : `Each digit gives one blank. Both rows have ${expand(split[0]).length} places. We still need the letters to agree.`,
    view(split, { preview: true }),
  );
  show(
    34,
    38,
    `What if ${digits} is one number?`,
    `One block of ${digits} blanks`,
    expand(joined[0]).length === expand(joined[1]).length
      ? digits === '12'
        ? 'Now both rows have 14 letters. The 12 blanks can cover the nine blanks plus x, y and z.'
        : 'Each row now has 11 blanks and one letter. The lengths match, but the last letters still differ.'
      : `The first row grows to ${expand(joined[0]).length} places and the second has only ${expand(joined[1]).length}. Only the split can work.`,
    view(joined, { preview: true, focus: 0 }),
  );
  show(
    34,
    38,
    'How do we track who is ahead?',
    'gap = s1 count − s2 count',
    'Track the gap in lengths. A positive gap puts the first row ahead. A negative gap puts the second ahead.',
    view([[], []], { note: 'Both start at zero' }),
  );

  function match(path: Reading): boolean {
    const [i, j] = path.map((parts) => parts.join('').length);
    const [a, b] = path.map((parts) => expand(parts).length);
    const gap = a - b;
    const add = (side: number, token: string): Reading =>
      side === 0 ? [[...path[0], token], path[1]] : [path[0], [...path[1], token]];
    if (i === s1.length && j === s2.length) {
      if (gap === 0) success = path;
      show(
        6,
        [8, 9],
        'Did the rows finish together?',
        `gap = ${signed(gap)}`,
        gap === 0
          ? 'Yes. The gap is zero, and every column can hold the same letter in both rows.'
          : `No. Both strings ended, but the ${gap > 0 ? 'first' : 'second'} row still has ${blanks(Math.abs(gap))} left over.`,
        view(path, { failed: gap !== 0 }),
      );
      return gap === 0;
    }
    const key = `${i},${j},${gap}`;
    if (seen.has(key)) {
      show(
        [7, 8],
        [6, 7],
        'Have we tried this match before?',
        `${s1.slice(i)} ≠ ${s2.slice(j)}   ·   gap = ${gap}`,
        'Yes. We saw these last letters with the same gap. They failed before, so we can skip this attempt.',
        view(path, { failed: true }),
      );
      return false;
    }
    seen.add(key);
    const first = gap <= 0 && digit(s1[i]);
    if (first || (gap >= 0 && digit(s2[j]))) {
      const side = first ? 0 : 1;
      const s = inputs[side],
        from = first ? i : j;
      const run = s.slice(from).match(/^\d+/)![0];
      if (run.length > 1) {
        show(
          first ? [11, 12] : [19, 20],
          first ? [11, 12] : [20, 21],
          `How should we try ${run} first?`,
          `${run} → ${[...run].join(' + ')}`,
          `Try two separate digits. Read the highlighted ${run[0]} in the ${first ? 'first' : 'second'} row and save the next digit for later.`,
          view(path, { focus: side }),
        );
      }
      for (let p = from; digit(s[p]); p++) {
        const token = s.slice(from, p + 1);
        if (p > from) {
          const failed = [...token].join(' + ');
          show(
            first ? 13 : 21,
            first ? 13 : 22,
            `Can we read ${token} another way?`,
            `${failed} failed. Try ${token}.`,
            path[0].join('') === 'a' && path[1].join('') === 'a'
              ? `Yes. Keep the matching letter A in both rows. Undo the split and try ${token} blanks together.`
              : `Yes. Undo the split in the ${first ? 'first' : 'second'} row and read both highlighted digits as one number.`,
            view(path, { focus: side, join: true, note: `${failed}  ✕     →     ${token} blanks` }),
          );
        }
        const size = Number(token),
          next = add(side, token);
        const nextGap = gap + (first ? size : -size);
        const paired = Math.min(size, Math.abs(gap));
        const status =
          nextGap === 0
            ? 'The rows are level.'
            : `The ${nextGap > 0 ? 'first' : 'second'} row has ${blanks(Math.abs(nextGap))} left.`;
        show(
          first ? [14, 15] : [22, 23],
          first ? [16, 17] : [25, 26],
          `What does ${size} add in row ${side + 1}?`,
          `${signed(gap)} ${first ? '+' : '−'} ${size} = ${signed(nextGap)}`,
          paired
            ? `Add ${blanks(size)} and pair up ${blanks(paired)} from each row. ${status}`
            : `It opens ${blanks(size)}. Read from the ${first ? 'second' : 'first'} row to fill ${size === 1 ? 'it' : 'them'}.`,
          view(next, { before: path }),
        );
        if (match(next)) return true;
      }
      if (run.length > 1)
        show(
          first ? 17 : 25,
          first ? 19 : 28,
          `Can either reading of ${run} work?`,
          `${[...run].join(' + ')} and ${run} both failed`,
          `No. We tried both readings in the ${first ? 'first' : 'second'} row. ${i === 0 && j === 0 ? 'That exhausts our options.' : 'Go back to the previous choice.'}`,
          view(path, { failed: true }),
        );
      return false;
    }
    if (gap !== 0) {
      const side = gap > 0 ? 1 : 0;
      const name = side === 1 ? 's2' : 's1';
      const letter = side === 1 ? s2[j] : s1[i];
      const js = side === 1 ? 28 : 29,
        py = side === 1 ? [30, 31] : [32, 33];
      if (!letter) {
        const unread = side === 1 ? s1.slice(i) : s2.slice(j);
        show(
          js,
          py,
          `Can row ${side + 1} catch up?`,
          `${blanks(Math.abs(gap))} still open`,
          unread
            ? `No. It has ended. The other row still has ${blanks(Math.abs(gap))} plus ${unread.length === 1 ? 'one unread letter' : unread.length + ' unread letters'}.`
            : 'No. It ended with blanks still open in the other row.',
          view(path, { failed: true, note: `${name} ended after ${side === 1 ? b : a} letters` }),
        );
        return false;
      }
      const next = add(side, letter);
      const left = Math.abs(gap) - 1;
      show(
        js,
        py,
        `Where does the letter ${letter.toUpperCase()} go?`,
        `${signed(gap)} ${side === 1 ? '−' : '+'} 1 = ${signed(gap + (side === 1 ? -1 : 1))}`,
        `It fills the highlighted blank in the ${side === 1 ? 'first' : 'second'} row. ${left ? `We have ${blanks(left)} left to fill.` : 'The rows are level again.'}`,
        view(next, { before: path }),
      );
      return match(next);
    }
    if (s1[i] !== s2[j]) {
      show(
        30,
        [34, 35],
        'Can these letters share a column?',
        `${s1[i] ?? 'end'} ≠ ${s2[j] ?? 'end'}`,
        'No. The letters differ and neither side has a blank to fill. This reading fails.',
        view(path, { failed: true }),
      );
      return false;
    }
    const next: Reading = [
      [...path[0], s1[i]],
      [...path[1], s2[j]],
    ];
    show(
      [30, 31],
      [34, 36],
      'What if the gap is zero?',
      `${s1[i]} = ${s2[j]}`,
      `There are no spare blanks. Both rows show the letter ${s1[i].toUpperCase()}, so advance one place in each.`,
      view(next, { before: path }),
    );
    return match(next);
  }

  const answer = match([[], []]);
  return end(
    34,
    38,
    answer,
    success
      ? 'Return true. Fill the remaining blanks with the letter M. Both rows now spell the same word.'
      : `Return false. Even when the lengths match, the last letters are ${s1.slice(-1).toUpperCase()} and ${s2.slice(-1).toUpperCase()}. They cannot both fit.`,
    success
      ? view(success, { witness: true, note: 'One possible original word' })
      : view(split, {
          failed: true,
          preview: true,
          note: `Last letters differ · ${s1.slice(-1)} ≠ ${s2.slice(-1)}`,
        }),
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
