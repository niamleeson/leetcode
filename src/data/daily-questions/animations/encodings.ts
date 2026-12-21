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
    'What does a number hide?',
    'Each ? stands for one letter',
    `The highlighted ${example} hides ${Number(example) === 1 ? 'one letter' : 'nine letters'}. Can both rows describe the same word?`,
    view(split, { preview: true, focus: 1, note: '? can be any letter' }),
  );
  idea(
    34,
    38,
    `Read ${digits} as two numbers`,
    `${splitLabel} = ${blanks(total)}`,
    expand(split[0]).length < expand(split[1]).length
      ? `The first row ends after ${expand(split[0]).length} letters. The second needs ${expand(split[1]).length}. This split is too short.`
      : 'The lengths match. Check whether the letters can match in every column too.',
    view(split, { preview: true }),
  );
  show(
    34,
    38,
    `Read ${digits} as one number`,
    `One block of ${digits} blanks`,
    expand(joined[0]).length === expand(joined[1]).length
      ? digits === '12'
        ? 'Now both rows have 14 letters. The 12 blanks can cover the nine blanks plus x, y and z.'
        : 'The lengths still match. The last letters must agree too.'
      : 'Now the first row is too long. Only the split can work.',
    view(joined, { preview: true, focus: 0 }),
  );
  show(
    34,
    38,
    'Track the length difference',
    'gap = s1 count − s2 count',
    'Count decoded positions so far. Positive means s1 is ahead. Negative means s2 is ahead.',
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
        'Check both ends',
        `gap = ${signed(gap)}`,
        gap === 0
          ? 'Both strings ended together. Each column can hold the same letter in both rows.'
          : 'Both strings ended, but one still has extra blanks.',
        view(path, { failed: gap !== 0 }),
      );
      return gap === 0;
    }
    const key = `${i},${j},${gap}`;
    if (seen.has(key)) {
      show(
        [7, 8],
        [6, 7],
        'Skip a repeated mismatch',
        `${s1.slice(i)} ≠ ${s2.slice(j)}   ·   gap = ${gap}`,
        'We already tried these remaining letters with the same gap. The earlier failure still applies.',
        view(path, { failed: true }),
      );
      return false;
    }
    seen.add(key);
    const first = gap <= 0 && digit(s1[i]);
    if (first || (gap >= 0 && digit(s2[j]))) {
      const side = first ? 0 : 1,
        name = first ? 's1' : 's2';
      const s = inputs[side],
        from = first ? i : j;
      const run = s.slice(from).match(/^\d+/)![0];
      if (run.length > 1) {
        show(
          first ? [11, 12] : [19, 20],
          first ? [11, 12] : [20, 21],
          `Try splitting ${run} in ${name}`,
          `${run} → ${[...run].join(' + ')}`,
          `Read just the first ${run[0]} now. Leave the next digit for a later step.`,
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
            `Go back and join ${token}`,
            `${failed} failed. Try ${token}.`,
            path[0].join('') === 'a' && path[1].join('') === 'a'
              ? 'Keep the matching “a” in both rows. Rewind everything after it and read 12 together.'
              : `Undo this split in ${name}. Read both digits as one number.`,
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
            : `${nextGap > 0 ? 's1' : 's2'} has ${blanks(Math.abs(nextGap))} left.`;
        show(
          first ? [14, 15] : [22, 23],
          first ? [16, 17] : [25, 26],
          `Read ${size} in ${name}`,
          `${signed(gap)} ${first ? '+' : '−'} ${size} = ${signed(nextGap)}`,
          paired
            ? `Match ${blanks(paired)} from each row. ${status}`
            : `${name} opens ${blanks(size)}. Read from ${first ? 's2' : 's1'} to fill ${size === 1 ? 'it' : 'them'}.`,
          view(next, { before: path }),
        );
        if (match(next)) return true;
      }
      if (run.length > 1)
        show(
          first ? 17 : 25,
          first ? 19 : 28,
          `Both choices failed in ${name}`,
          `${[...run].join(' + ')} and ${run} both failed`,
          'This branch has no choices left. Go back to the previous decision.',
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
          `${name} ran out of letters`,
          `${blanks(Math.abs(gap))} still open`,
          unread
            ? `${name} ended too soon. The other row still needs ${blanks(Math.abs(gap))} plus “${unread}”.`
            : `${name} has ended too soon. This choice fails.`,
          view(path, { failed: true, note: `${name} ended after ${side === 1 ? b : a} letters` }),
        );
        return false;
      }
      const next = add(side, letter);
      const left = Math.abs(gap) - 1;
      show(
        js,
        py,
        `Fill a blank with “${letter}”`,
        `${signed(gap)} ${side === 1 ? '−' : '+'} 1 = ${signed(gap + (side === 1 ? -1 : 1))}`,
        `Use “${letter}” from ${name} in the highlighted spot. ${left ? `${blanks(left)} left to fill.` : 'The rows are level again.'}`,
        view(next, { before: path }),
      );
      return match(next);
    }
    if (s1[i] !== s2[j]) {
      show(
        30,
        [34, 35],
        'The next letters disagree',
        `${s1[i] ?? 'end'} ≠ ${s2[j] ?? 'end'}`,
        'There are no spare blanks. These letters would occupy the same position, so this choice fails.',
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
      `Match “${s1[i]}” in both rows`,
      `${s1[i]} = ${s2[j]}`,
      'With no spare blanks, the next letters must match. They do, so advance both rows.',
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
      ? 'Fill each remaining ? with “m”. Both rows give the same word, so this reading works.'
      : 'Different lengths cannot match. At equal lengths the last letters still disagree.',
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
