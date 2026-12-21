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
    `How can we spell “${s}”?`,
    'matched = 0',
    `Start with “${words[0]}” and add whole words in order. We have to stop exactly at the end of “${s}”.`,
    { rows: [row('target', s)], note: words.join('  ·  ') },
  );
  for (const [i, word] of words.entries()) {
    if (i === 1) {
      const length = pos + word.length;
      idea(
        [3, 4],
        [4, 5],
        `Will all of “${word}” fit?`,
        `${pos} + ${word.length} = ${length} letters`,
        length > s.length
          ? `No. “${word}” needs ${word.length} spaces. Only ${s.length - pos} remain, so the last letter sticks out.`
          : `Yes. “${word}” fills the last ${word.length} spaces. Now we need to check each letter.`,
        view(i),
      );
    }
    if (pos + word.length > s.length)
      return end(
        4,
        [5, 6],
        false,
        `False. We would need just part of “${word}”, and only whole words count.`,
        view(i),
      );
    if (i !== 1)
      show(
        [3, 4],
        [4, 5],
        `Is there room for “${word}”?`,
        `${word.length} letters fit`,
        `Yes. We need ${word.length} of the ${s.length - pos} spaces. Line up “${word}” under the target.`,
        view(i),
      );
    for (let j = 0; j < word.length; j++) {
      if (s[pos] !== word[j])
        return end(
          7,
          [9, 10],
          false,
          `False. At index ${pos} we need “${s[pos]}”, but the word has “${word[j]}”. We cannot skip it.`,
          view(i, j, true),
        );
      const k = pos++;
      show(
        [6, 7, 8],
        [8, 9, 11],
        j === word.length - 1
          ? `Did we finish “${word}”?`
          : j === 0
            ? `What lines up at index ${k}?`
            : 'How much matches now?',
        `${s[k]} = ${word[j]}   ·   pos = ${pos}`,
        pos === s.length
          ? `Yes. Both rows end on “${s[k]}”. We used the whole word and filled the whole target.`
          : j === word.length - 1
            ? `Yes. The last “${s[k]}” completes “${word}”. There are ${s.length - pos} letters left in the target.`
            : j === 0
              ? `Both rows show “${s[k]}”. Keep it and move one place to the right.`
              : `We matched ${pos} letters, including this “${s[k]}”. Compare the next letter of “${word}”.`,
        view(i, j + 1),
      );
    }
    if (pos === s.length)
      return end(
        11,
        [13, 14],
        true,
        `True. Joining ${words
          .slice(0, i + 1)
          .map((w) => '“' + w + '”')
          .join(' and ')} spells “${s}” exactly.`,
        view(i, word.length),
      );
  }
  return end(
    13,
    15,
    false,
    'False. We ran out of words before filling the target.',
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
    'What does each digit tell us?',
    'letter, digit, letter…',
    'Start at the letter just before the digit. Count that many steps forward in the alphabet.',
    view(),
  );
  for (let i = 1; i < s.length; i += 2) {
    const code = s.charCodeAt(i - 1),
      step = Number(s[i]);
    const path = range(step + 1).map((k) => String.fromCharCode(code + k));
    (i === 1 ? idea : show)(
      [3, 4, 5],
      [4, 5, 6],
      step ? `Where do we land from “${s[i - 1]}”?` : 'What if the digit is zero?',
      `${s[i - 1]} + ${step} = ${path[step]}`,
      step
        ? `“${s[i - 1]}” is step zero. Move ${step} ${step === 1 ? 'step' : 'steps'} to reach “${path[step]}” in the letters row.`
        : `We stay on “${s[i - 1]}”. The zero sits right above it in the moves row.`,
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
      `What replaces the ${step}?`,
      `${code} + ${step} = ${code + step}`,
      `Adding ${step} to the letter code gives ${code + step}, the code for “${letters[i]}”. Write “${letters[i]}” at index ${i}.`,
      view(i),
    );
  }
  return end(
    8,
    8,
    letters.join(''),
    `Read the output row from left to right. The letters are ${letters.join(', ')}.`,
    view(),
  );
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
    'Which string can we change?',
    `s = “${s}”    t = “${t}”`,
    'Only s can change, at most once. Read t from left to right, skipping letters to match s in order.',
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
      'Is there room for all of s?',
      `${t.length} slots < ${s.length} letters`,
      `No. We need ${s.length} positions, but t has only ${t.length}. Each red letter needs a space of its own.`,
      rows,
    );
    return end(2, [3, 4], false, 'False. We can change a letter in s, but we cannot make s shorter.', rows);
  }
  let exact = 0,
    one = 0;
  show(
    [4, 5],
    [6, 7],
    'Why track two matches?',
    '0 matched in each row',
    'The exact row saves our edit. The bottom row can use it to get ahead. Dots mark skipped letters.',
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
      hit
        ? `Can we keep “${c}” as it is?`
        : free
          ? `Can we use our edit on “${needed}”?`
          : `Can the bottom row take “${c}”?`,
      `one edit = ${one}`,
      hit
        ? `Yes. “${c}” is exactly what we need. The bottom row now reads ${chosen.map((j) => t[j]).join(', ')}.`
        : free
          ? `Yes. The rows were tied, so we have an edit. Change “${needed}” to “${c}” in s to match index ${i} of t.`
          : `No. It needs “${needed}” and used its edit. Skip “${c}” in this row and check the exact row next.`,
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
        ? 'Why do we get the edit back?'
        : i === t.length - 1 && one < s.length
          ? 'Can we finish the match?'
          : `Can the exact row use “${c}”?`,
      `exact = ${exact}   ·   one edit = ${one}`,
      exact === one
        ? free
          ? `Yes. Both rows now spell “${s.slice(0, exact)}”. We still have the edit.`
          : `We matched “${s.slice(0, exact)}” without changing s. Both rows can skip the earlier letter and save the edit.`
        : exactHit
          ? `Yes. “${c}” adds one more exact match, giving us “${s.slice(0, exact)}”.`
          : i === t.length - 1 && one < s.length
            ? `No. We ran out of text. The bottom row still needs “${s[one]}” and has no edits left.`
            : `No. The exact row needs “${s[exact]}”. Skip “${c}” and keep looking.`,
      view(i),
    );
    if (one === s.length)
      return end(
        18,
        [16, 17],
        true,
        `True. We read ${[...edited()].join(', ')} at indices ${chosen.join(', ')} of t. ${edited() === s ? 'No edit needed.' : 'One change to s was enough.'}`,
        view(i),
      );
  }
  return end(
    21,
    18,
    false,
    `False. Even with the edit, we only matched ${one} of the ${s.length} letters.`,
    view(t.length - 1),
  );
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
    'Which letters can we change?',
    'pattern → text',
    keys.length
      ? 'Only the pattern can change. Follow each arrow in its direction, at most once per position.'
      : 'There are no arrows here. Every pattern letter has to match the text exactly.',
    { rows: [row('text', s), row('pattern', sub)], note: view(0).note },
  );
  let lastFailure = view(0);
  for (let i = 0; i <= s.length - sub.length; i++) {
    show(
      [7, 8],
      [5, 6],
      i === 0 ? 'Where do we start looking?' : 'Where do we try next?',
      `start = ${i}`,
      `Line up the pattern at index ${i}. Read the symbols inside the bracket one at a time.`,
      view(i),
    );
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
        a === b ? `Does index ${i + j} need a change?` : `Can “${a}” become “${b}”?`,
        `${a} ${a === b ? '=' : ok ? '→' : '↛'} ${b}`,
        a === b
          ? highlight
            ? 'No. This last letter matches too. The whole pattern lines up without a single change.'
            : `No. The letters line up. Copy “${a}” straight down to the bottom row.`
          : ok
            ? `Yes. The arrow allows “${a}” to become “${b}”. Change only this position in the pattern.`
            : keys.includes(b + a)
              ? `No. The arrow goes from “${b}” to “${a}”. We need it to go the other way.`
              : `No. There is no rule for changing “${a}” into “${b}”. One mismatch rules out this whole window.`,
        view(i, j, !ok),
      );
      if (!ok) {
        lastFailure = view(i, j, true);
        break;
      }
    }
    if (j === sub.length)
      return end(
        17,
        [12, 13],
        true,
        `True. The bottom row reads ${[...s.slice(i, i + sub.length)].join(', ')}. It matches the text from index ${i}.`,
        view(i, j),
      );
  }
  return end(20, 15, false, 'False. Every window had a mismatch we could not fix.', lastFailure);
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
    'Why store the letters we keep?',
    'stack = []',
    'A pair can disappear. Then the last letter on the stack meets the next letter in the input.',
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
        `Can “${last}” and “${c}” cancel?`,
        `${last} and ${c}   ·   gap ${gap}`,
        gap === 25
          ? 'Yes. The alphabet wraps around, so the letters a and z are neighbors.'
          : pop
            ? 'Yes. They sit next to each other in the alphabet. Either order counts.'
            : `No. They are ${gap} letters apart. We need a gap of one, or 25 for the wraparound.`,
        view(i, stack.length - 1),
      );
      if (pop) {
        stack.pop();
        const next = stack.length && i + 1 < s.length;
        const remaining = stack.join('') + s.slice(i + 1);
        (removed ? show : idea)(
          [11, 12],
          [12, 13],
          `What if we remove “${last}” and “${c}”?`,
          `remove ${last}${c}`,
          next
            ? `The gap closes. Now “${stack[stack.length - 1]}” touches “${s[i + 1]}” in the bottom row. Check that pair next.`
            : remaining
              ? `The stack is empty. We still have ${[...remaining].join(', ')} to read.`
              : 'The stack is empty and we used the last letter. Nothing remains.',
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
      `Where does “${c}” go?`,
      `push ${c}`,
      i + 1 < s.length
        ? `Keep “${c}” at the top of the stack. It will meet “${s[i + 1]}” next.`
        : `Keep “${c}” at the top of the stack. It is the last letter in the input.`,
      view(i, stack.length - 1),
    );
  }
  return end(
    19,
    17,
    stack.join(''),
    stack.length
      ? `Read the stack from left to right. We have “${stack.join('')}” left.`
      : 'An empty string. Every letter disappeared in a pair.',
    view(s.length),
  );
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
    'Which letters do we compare first?',
    `left = 0   ·   right = ${r}`,
    `Start with “${s[l]}” and “${s[r]}” at the ends. We want the first matching pair as we move inward.`,
    [row('text', s, [l, r])],
  );
  while (l <= r) {
    if (s[l] === s[r]) {
      idea(
        [5, 6],
        [6, 7],
        l === r ? 'Does the middle count?' : `Do the rows match in column ${l}?`,
        `${s[l]} = ${s[r]}`,
        l === r
          ? `Yes. Both sides reached the same “${s[l]}” at index ${l}. A letter always matches itself.`
          : `Yes. Both rows show “${s[l]}”. Look up at the text and you can see the pair at indices ${l} and ${r}.`,
        view(),
      );
      return end(7, 8, l, `Return ${l}. It is the first index whose letter matches its mirror.`, view());
    }
    (r === l + 1 ? idea : show)(
      [6, 10, 11],
      [7, 10, 11],
      `Do “${s[l]}” and “${s[r]}” match?`,
      `${s[l]} ≠ ${s[r]}`,
      r === l + 1
        ? 'No. This is the last pair. If we move inward again, the two positions cross.'
        : `No. The letters differ in column ${l}. Move one place inward from each end and compare again.`,
      view(),
    );
    l++;
    r--;
  }
  return end(14, 13, -1, 'Return minus one. We checked every pair without finding a match.', [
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
