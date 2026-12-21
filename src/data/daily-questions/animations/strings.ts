import { lesson, range, row, story } from './story';

function prefix(s: string, words: string[]) {
  const { show, idea, end } = story();
  let pos = 0;
  const view = (i: number, j = 0, miss = false) => {
    const offset = pos - j;
    const slots = Math.max(s.length, offset + words[i].length);
    return {
      rows: [
        row('target', s, undefined, { slots, good: range(pos), bad: miss ? pos : -1 }),
        row('word', words[i], miss ? j : j - 1, { offset, slots, bad: miss ? j : undefined }),
        row('joined', words.slice(0, i + 1).join(''), undefined, {
          slots,
          cuts: offset ? [offset] : undefined,
          good: range(pos),
          bad: range(Math.max(0, slots - s.length), s.length),
        }),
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
    { rows: [row('target', s)], note: words.join('  ·  ') },
  );
  for (const [i, word] of words.entries()) {
    if (i === 1) {
      const length = pos + word.length;
      idea(
        [3, 4],
        [4, 5],
        'Where does the word end?',
        `${pos} + ${word.length} = ${length} letters`,
        length > s.length
          ? `“${word}” crosses the end of “${s}”. We cannot keep just part of a word.`
          : `“${word}” fits the remaining space. Now check that its letters match the target too.`,
        view(i),
      );
    }
    if (pos + word.length > s.length)
      return end(4, [5, 6], false, 'This word would run past the end. A partial word cannot count.', view(i));
    if (i !== 1)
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
  const { show, idea, end } = story();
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
    const path = range(step + 1).map((k) => String.fromCharCode(code + k));
    (i === 1 ? idea : show)(
      [3, 4, 5],
      [4, 5, 6],
      step ? 'Count moves from zero' : 'Stay on the same letter',
      `${s[i - 1]} + ${step} = ${path[step]}`,
      step
        ? `Start on “${s[i - 1]}” at zero. Move one letter per step. Stop on “${path[step]}”.`
        : `Zero moves leaves you at “${s[i - 1]}”. Copy that letter over the digit.`,
      [
        row('moves', range(step + 1), step, { columnLabels: path.map(() => '') }),
        row('letters', path, undefined, { good: step }),
        row('input', s, i, { read: i - 1 }),
      ],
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
  const { show, idea, end } = story();
  const exactPath: number[] = [];
  let chosen: number[] = [];
  const tooShort = s.length > t.length;
  // Each row points into t. Only s can change, so its edited prefix must spell the chosen letters of t.
  const match = (label: string, path: number[], through: number) => {
    const letters = [...t].map((c, j) => (path.includes(j) ? c : j <= through ? '·' : ''));
    return row(
      label,
      letters,
      path.filter((j, k) => t[j] !== s[k]),
      { good: path },
    );
  };
  const edited = () => chosen.map((j) => t[j]).join('') + s.slice(chosen.length);
  const view = (i = -1, pending = false) => ({
    rows: [row('read t', t, i), match('exact', exactPath, pending ? i - 1 : i), match('one edit', chosen, i)],
    note: edited() === s ? `s = ${s}    ·    Edit available` : `Edit s    ${s} → ${edited()}`,
  });
  show(
    1,
    2,
    'Match s inside t',
    `s = “${s}”    t = “${t}”`,
    'Skip letters in t. Can you match s in order if you change one letter of s at most?',
    [row('read t', t), row('target s', s)],
  );
  if (tooShort) {
    const rows = [
      row('target', s, undefined, { bad: range(s.length - t.length, t.length) }),
      row('read', t, undefined, { slots: s.length }),
    ];
    idea(
      2,
      [3, 4],
      'Count the available slots',
      `${t.length} slots < ${s.length} letters`,
      'Even using every slot leaves part of the target uncovered.',
      rows,
    );
    return end(2, [3, 4], false, 'A replacement cannot create an extra position.', rows);
  }
  let exact = 0,
    one = 0;
  show(
    [4, 5],
    [6, 7],
    'Start with two empty matches',
    '0 matched in each row',
    'A dot marks a skipped letter. Count the letters kept in each row.',
    view(),
  );
  for (const [i, c] of [...t].entries()) {
    const free = one === exact,
      hit = s[one] === c,
      exactHit = s[exact] === c;
    const needed = s[one];
    if (hit || free) {
      one++;
      chosen.push(i);
    }
    show(
      hit ? [10, 11] : [8, 10],
      hit ? [10, 11, 12] : [10, 12],
      hit ? 'Match without spending an edit' : free ? 'Use the replacement' : 'Skip this letter',
      `one edit = ${one}`,
      hit
        ? `“${c}” matches the next target letter.`
        : free
          ? `The counts were equal. Change “${needed}” to “${c}” in s to match t at index ${i}.`
          : `We need “${needed}”. The lower row already used its edit.`,
      view(i, true),
    );
    if (exactHit) {
      exact++;
      exactPath.push(i);
    }
    const caught = !free && exact === one;
    if (caught) chosen = [...exactPath];
    (caught || (i === t.length - 1 && one < s.length) ? idea : show)(
      exactHit ? [14, 15] : 14,
      exactHit ? [14, 15] : 14,
      caught
        ? 'Get the edit back'
        : i === t.length - 1 && one < s.length
          ? 'One edit is not enough'
          : 'Update the exact match',
      `exact = ${exact}   ·   one edit = ${one}`,
      exact === one
        ? free
          ? 'Both rows matched this letter. The edit is still available.'
          : `The exact row matched “${s.slice(0, exact)}” for free. Undo the earlier change to s and save it for later.`
        : exactHit
          ? 'This letter extends the exact match too.'
          : i === t.length - 1 && one < s.length
            ? `We still need “${s[one]}”. The lower row already spent its one edit.`
            : 'This letter does not extend the exact match.',
      view(i),
    );
    if (one === s.length)
      return end(
        18,
        [16, 17],
        true,
        `The bottom row spells “${edited()}” at indices ${chosen.join(', ')} of t. It uses at most one change to s.`,
        view(i),
      );
  }
  return end(21, 18, false, 'Even the lower row is missing part of the target.', view(t.length - 1));
}

function windowMatch(s: string, sub: string, mappings: string[][]) {
  const { show, idea, end } = story();
  let explained = false;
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
      row(
        'becomes',
        [...sub].map((c, k) =>
          k < offset || (k === offset && !bad) ? s[start + k] : bad && offset === k ? c : '·',
        ),
        undefined,
        {
          offset: start,
          slots: s.length,
          bad: bad ? offset : -1,
          good: range(Math.min(sub.length, Math.max(0, offset + (bad ? 0 : 1)))),
        },
      ),
    ],
    note: keys.length ? 'Allowed   ' + keys.map((k) => k[0] + ' → ' + k[1]).join('    ') : 'No replacements',
  });
  show(
    [2, 3, 4],
    3,
    'Store the allowed changes',
    'pattern → text',
    'Each arrow works in one direction. A letter may also match itself.',
    { rows: [row('text', s), row('pattern', sub)], note: view(0).note },
  );
  let lastFailure = view(0);
  for (let i = 0; i <= s.length - sub.length; i++) {
    show([7, 8], [5, 6], 'Align the pattern', `start = ${i}`, 'Check every letter against this window.', view(i));
    let j = 0;
    for (; j < sub.length; j++) {
      const a = sub[j],
        b = s[i + j],
        ok = a === b || keys.includes(a + b);
      const highlight = !explained && ((a !== b && (ok || keys.includes(b + a))) || (ok && j === sub.length - 1));
      if (highlight) explained = true;
      (highlight ? idea : show)(
        ok ? [10, 11, 12] : [12, 13, 14],
        ok ? [7, 8, 9] : [9, 10, 11],
        ok ? 'Match this position' : 'Reject this window',
        `${a} ${a === b ? '=' : ok ? '→' : '↛'} ${b}`,
        a === b
          ? highlight
            ? 'This window matches without changing any letters. Read the aligned rows.'
            : 'The letters already match.'
          : ok
            ? `Turn “${a}” into “${b}” at this position only. Other copies of “${a}” can stay as they are.`
            : keys.includes(b + a)
              ? `We can change ${b} to ${a}, but the pattern needs the reverse direction.`
              : 'This change is missing. Stop checking this window.',
        view(i, j, !ok),
      );
      if (!ok) {
        lastFailure = view(i, j, true);
        break;
      }
    }
    if (j === sub.length)
      return end(17, [12, 13], true, `Every position works in the window starting at ${i}.`, view(i, j));
  }
  return end(20, 15, false, 'No window matched the entire pattern.', lastFailure);
}

function cancel(s: string) {
  const { show, idea, end } = story();
  const stack: string[] = [];
  let removed = false;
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
        [6, 7],
        [7, 8],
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
        const next = stack.length && i + 1 < s.length;
        const remaining = stack.join('') + s.slice(i + 1);
        (removed ? show : idea)(
          [11, 12],
          [12, 13],
          'Remove the pair',
          `remove ${last}${c}`,
          next
            ? `Now “${stack[stack.length - 1]}” touches “${s[i + 1]}”. Check this new pair next.`
            : `The pair disappears. Continue with “${remaining}”.`,
          [...view(i), row('left', remaining, undefined, { read: next ? [stack.length - 1, stack.length] : [] })],
        );
        removed = true;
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
  const { show, idea, end } = story();
  let l = 0,
    r = s.length - 1;
  const view = () => [
    row('text', s, [l, r], { band: [l, r] }),
    row('front', s, l, { dim: range(l) }),
    row('back', [...s].reverse(), l, { dim: range(l) }),
  ];
  show(
    [2, 3],
    [3, 4],
    'Start at both ends',
    `left = 0   ·   right = ${r}`,
    'Compare characters at equal distances from the two ends.',
    [row('text', s, [l, r])],
  );
  while (l <= r) {
    if (s[l] === s[r]) {
      idea(
        [5, 6],
        [6, 7],
        'The letters match',
        `${s[l]} = ${s[r]}`,
        l === r
          ? 'The middle letter matches itself.'
          : `Indices ${l} and ${r} sit equally far from the ends. Their letters line up in column ${l}.`,
        view(),
      );
      return end(7, 8, l, 'Return the left index of this pair.', view());
    }
    (r === l + 1 ? idea : show)(
      [6, 10, 11],
      [7, 10, 11],
      'Move inward',
      `${s[l]} ≠ ${s[r]}`,
      r === l + 1
        ? 'This last pair differs too. Moving inward now crosses the pointers.'
        : `Column ${l} differs. Move one place inward from each end.`,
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
