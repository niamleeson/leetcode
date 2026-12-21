import { lesson, range, row, story } from './story';

function prefix(s: string, words: string[]) {
  const { show, end } = story();
  let pos = 0;
  const view = (i: number, j = 0, miss = false) => {
    const offset = pos - j;
    const slots = Math.max(s.length, offset + words[i].length);
    return {
      rows: [
        row('target', s, undefined, { slots, good: range(pos), bad: miss ? pos : -1 }),
        row('word', words[i], miss ? j : j - 1, { offset, slots }),
      ],
      note: words.map((w, k) => (i === k ? '[' + w + ']' : w)).join('  ·  '),
    };
  };
  show(
    [1, 2],
    [2, 3],
    'Start with the first word',
    'matched = 0',
    'Use whole words in order. Can you spell the target exactly?',
    view(0),
  );
  for (const [i, word] of words.entries()) {
    if (pos + word.length > s.length)
      return end(4, [5, 6], false, 'This word would run past the end. A partial word cannot count.', view(i));
    show(
      [3, 4],
      [4, 5],
      'Check the boundary',
      `${word.length} letters fit`,
      `There are ${s.length - pos} places left. Try “${word}” here.`,
      view(i),
    );
    for (let j = 0; j < word.length; j++) {
      if (s[pos] !== word[j])
        return end(
          7,
          [9, 10],
          false,
          `At index ${pos}, “${word[j]}” differs from “${s[pos]}”. We cannot skip a letter.`,
          view(i, j, true),
        );
      const k = pos++;
      show(
        [6, 7, 8],
        [8, 9, 11],
        'Match one letter',
        `${s[k]} = ${word[j]}   ·   pos = ${pos}`,
        pos === s.length
          ? 'The last target letter matches. Check whether the word also ends here.'
          : `Index ${k} matches. Keep reading the word.`,
        view(i, j + 1),
      );
    }
    if (pos === s.length)
      return end(
        11,
        [13, 14],
        true,
        'The target ends exactly where this word ends. Later words do not matter.',
        view(i, word.length),
      );
  }
  return end(
    13,
    15,
    false,
    'The words ran out before the target did.',
    view(words.length - 1, words[words.length - 1].length),
  );
}

function shift(s: string) {
  const { show, end } = story();
  const letters = [...s];
  const view = (i?: number) => [row('input', s, i, { read: i ? i - 1 : -1 }), row('output', letters, i)];
  show(
    2,
    3,
    'Copy the characters',
    'letter, digit, letter…',
    'Each digit tells us how far to move from the letter before it.',
    view(),
  );
  for (let i = 1; i < s.length; i += 2) {
    const code = s.charCodeAt(i - 1),
      step = Number(s[i]);
    show(
      [3, 4, 5],
      [4, 5, 6],
      'Read the shift',
      `${s[i - 1]} + ${step}`,
      `Start at “${s[i - 1]}”. Move ${step} places forward in the alphabet.`,
      view(i),
    );
    letters[i] = String.fromCharCode(code + step);
    show(
      6,
      7,
      'Replace the digit',
      `${code} + ${step} = ${code + step}`,
      `The character with code ${code + step} is “${letters[i]}”. Write it at index ${i}.`,
      view(i),
    );
  }
  return end(8, 8, letters.join(''), 'Join the output letters in their original order.', view());
}

function subsequence(s: string, t: string) {
  const { show, end } = story();
  let exact = 0,
    one = 0;
  const view = (i?: number) => [
    row('read', t, i, { dim: range(i ?? 0) }),
    row('exact', s, undefined, { good: range(exact) }),
    row('one edit', s, undefined, { good: range(one) }),
  ];
  show(
    1,
    2,
    'Match the target twice',
    `target = “${s}”`,
    'The upper match must be exact. The lower one may replace one letter. Both can skip letters.',
    view(),
  );
  if (s.length > t.length) return end(2, [3, 4], false, 'A replacement cannot create an extra position.', view());
  show(
    [4, 5],
    [6, 7],
    'Start both counts at zero',
    '0 matched in each row',
    'Green letters show how much of the target we have matched.',
    view(),
  );
  for (const [i, c] of [...t].entries()) {
    const free = one === exact,
      hit = s[one] === c,
      exactHit = s[exact] === c;
    const needed = s[one];
    if (hit || free) one++;
    show(
      hit || free ? [7, 8, 10, 11] : [7, 8, 10],
      hit ? [8, 9, 10, 11, 12] : [8, 9, 10, 12],
      hit ? 'Match without spending an edit' : free ? 'Use the replacement' : 'Skip this letter',
      `one edit = ${one}`,
      hit
        ? `“${c}” matches the next target letter.`
        : free
          ? `The counts were equal. Treat “${c}” as “${needed}” to extend the lower row.`
          : `We need “${needed}”. The lower row already used its edit.`,
      view(i),
    );
    if (exactHit) exact++;
    show(
      exactHit ? [14, 15] : 14,
      exactHit ? [14, 15] : 14,
      'Update the exact match',
      `exact = ${exact}   ·   one edit = ${one}`,
      exact === one
        ? free
          ? 'Both rows matched this letter. The edit is still available.'
          : 'The exact match caught up. A later mismatch can use the edit.'
        : exactHit
          ? 'This letter extends the exact match too.'
          : 'This letter does not extend the exact match.',
      view(i),
    );
    if (one === s.length) return end(18, [16, 17], true, 'The lower row covers every target letter.', view(i));
  }
  return end(21, 18, false, 'Even the lower row is missing part of the target.', view(t.length - 1));
}

function windowMatch(s: string, sub: string, mappings: string[][]) {
  const { show, end } = story();
  const keys = mappings.map(([a, b]) => a + b);
  const view = (start: number, offset = -1, bad = false) => ({
    rows: [
      row('text', s, offset < 0 || offset === sub.length ? undefined : start + offset, {
        band: [start, start + sub.length - 1],
      }),
      row('pattern', sub, offset, {
        offset: start,
        slots: s.length,
        good: range(Math.max(0, offset)),
        bad: bad ? offset : -1,
      }),
    ],
    note: keys.length ? 'Allowed   ' + keys.map((k) => k[0] + ' → ' + k[1]).join('    ') : 'No replacements',
  });
  show(
    [2, 3, 4],
    3,
    'Store the allowed changes',
    'pattern → text',
    'Each arrow works in one direction. A letter may also match itself.',
    view(0),
  );
  for (let i = 0; i <= s.length - sub.length; i++) {
    show([7, 8], [5, 6], 'Align the pattern', `start = ${i}`, 'Check every letter against this window.', view(i));
    let j = 0;
    for (; j < sub.length; j++) {
      const a = sub[j],
        b = s[i + j],
        ok = a === b || keys.includes(a + b);
      show(
        ok ? [10, 11, 12] : [12, 13, 14],
        ok ? [7, 8, 9] : [9, 10, 11],
        ok ? 'Keep this window' : 'Reject this window',
        `${a} ${a === b ? '=' : ok ? '→' : '↛'} ${b}`,
        a === b
          ? 'The letters already match.'
          : ok
            ? 'The allowed changes include this pair.'
            : 'This change is missing. Stop checking this window.',
        view(i, j, !ok),
      );
      if (!ok) break;
    }
    if (j === sub.length)
      return end(17, [12, 13], true, `Every position works in the window starting at ${i}.`, view(i, j));
  }
  return end(20, 15, false, 'No window matched the entire pattern.', view(s.length - sub.length));
}

function cancel(s: string) {
  const { show, end } = story();
  const stack: string[] = [];
  const view = (i: number, hot = -1) => [
    row('input', s, i, { dim: range(i) }),
    row('stack', stack, hot, { slots: s.length }),
  ];
  show(
    2,
    3,
    'Keep the survivors',
    'stack = []',
    'Only the last surviving letter can touch the next one.',
    view(-1),
  );
  for (const [i, c] of [...s].entries()) {
    if (stack.length) {
      const last = stack[stack.length - 1],
        gap = Math.abs(last.charCodeAt(0) - c.charCodeAt(0));
      const pop = gap === 1 || gap === 25;
      show(
        [5, 6, 7, 10],
        [6, 7, 8, 11],
        'Compare with the top',
        `${last} and ${c}   ·   gap ${gap}`,
        gap === 25
          ? 'The alphabet wraps around. The letters a and z touch.'
          : pop
            ? 'These letters are neighbors in the alphabet.'
            : 'Only gaps of 1 or 25 form a pair.',
        view(i, stack.length - 1),
      );
      if (pop) {
        stack.pop();
        show(
          [11, 12],
          [12, 13],
          'Remove the pair',
          `remove ${last}${c}`,
          'Pop the top and discard the incoming letter.',
          view(i),
        );
        continue;
      }
    }
    stack.push(c);
    show(
      16,
      15,
      'Keep this letter',
      `push ${c}`,
      `“${c}” becomes the new top of the stack.`,
      view(i, stack.length - 1),
    );
  }
  return end(19, 17, stack.join(''), 'Read the surviving letters from left to right.', view(s.length));
}

function mirror(s: string) {
  const { show, end } = story();
  let l = 0,
    r = s.length - 1;
  const view = () => [row('text', s, [l, r], { band: [l, r] }), row('left', [l]), row('right', [r])];
  show(
    [2, 3],
    [3, 4],
    'Start at both ends',
    `left = 0   ·   right = ${r}`,
    'Compare characters at equal distances from the two ends.',
    view(),
  );
  while (l <= r) {
    if (s[l] === s[r]) {
      show(
        [5, 6],
        [6, 7],
        'The letters match',
        `${s[l]} = ${s[r]}`,
        l === r ? 'The middle letter matches itself.' : 'This is the first matching pair.',
        view(),
      );
      return end(7, 8, l, 'Return the left index of this pair.', view());
    }
    show(
      [6, 10, 11],
      [7, 10, 11],
      'Move inward',
      `${s[l]} ≠ ${s[r]}`,
      'Move the left pointer right and the right pointer left.',
      view(),
    );
    l++;
    r--;
  }
  return end(14, 13, -1, 'The pointers crossed without finding a match.', [
    row('text', s, undefined, { dim: range(s.length) }),
  ]);
}

export const strings = {
  1961: lesson(
    'Match complete words',
    prefix,
    ['sunday', ['sun', 'day', 'light']],
    ['Partial word', 'sunda', ['sun', 'day']],
    ['Wrong letter', 'sunday', ['sun', 'dry']],
  ),
  1844: lesson('Shift each letter', shift, ['b2m0x2q'], ['Zero shift', 'a0b0'], ['Reach z', 'w3c1']),
  3983: lesson(
    'Match with one replacement',
    subsequence,
    ['abc', 'xayc'],
    ['Two mismatches', 'abc', 'axy'],
    ['Too short', 'abcd', 'ab'],
  ),
  2301: lesson(
    'Slide a matching window',
    windowMatch,
    [
      'aa4a7',
      'aaat',
      [
        ['a', '4'],
        ['t', '7'],
      ],
    ],
    ['Wrong direction', 'ab', 'a4', [['b', '4']]],
    ['Exact match', 'code', 'ode', []],
  ),
  3561: lesson(
    'Cancel neighboring letters',
    cancel,
    ['adcbzae'],
    ['Chain reaction', 'acdb'],
    ['Wrap around', 'azx'],
  ),
  3884: lesson(
    'Compare mirrored letters',
    mirror,
    ['abcacbd'],
    ['Meet in the middle', 'abc'],
    ['No match', 'abcdab'],
  ),
};
