// One snapshot per decision. Trial edits live only on the frame that tries them.
export type RunKind = 'arithmetic' | 'nondecreasing';
type Span = [first: number, last: number];
type Jump = [from: number, to: number, label: string];
type Edit = { index: number; value: number };
type Candidate = { from: number; to: number; edit?: Edit };
type Table = 'ending' | 'starting';

export type RunFrame = {
  title: string;
  caption: string;
  formula: string;
  // One-based lines in the saved daily implementations.
  lines: { javascript: number[]; python: number[] };
  best?: number;
  longest?: number;
  bands?: Span[];
  jumps?: Jump[];
  focus?: number[];
  edit?: Edit;
  rejected?: boolean;
  result?: boolean;
  keyStep?: boolean;
  // A slot counted by length or left open while testing its neighbors.
  blank?: number;
  tables?: Record<Table, number[]>;
  write?: [Table, number];
  read?: Partial<Record<Table, number>>;
};

export const runExamples = {
  arithmetic: [
    { label: 'Worked example', nums: [2, 5, 8, 30, 14, 17, 20] },
    { label: 'Odd gap', nums: [2, 5, 8, 20, 11, 15] },
    { label: 'Negative step', nums: [12, 9, 17, 3, 0] },
  ],
  nondecreasing: [
    { label: 'Worked example', nums: [1, 2, 9, 2, 3, 4, 0, 1] },
    { label: 'Change the right side', nums: [1, 5, 9, 2, 10, 12] },
    { label: 'Already in order', nums: [2, 2, 5, 8] },
  ],
};

const lines = (javascript: number[], python = javascript) => ({ javascript, python });
const size = (run: Candidate) => run.to - run.from + 1;
const signed = (n: number) => n > 0 ? '+' + n : String(n).replace('-', '−');

// Save a valid edit for the final answer. A one-sided estimate only displays the slot.
function extend(nums: number[], from: number, to: number, step = 0): Candidate {
  if (to + 1 < nums.length) {
    return { from, to: to + 1, edit: { index: to + 1, value: nums[to] + step } };
  }
  if (from > 0) return { from: from - 1, to, edit: { index: from - 1, value: nums[from] - step } };
  return { from, to };
}

function finish(nums: number[], winner: Candidate, kind: RunKind): RunFrame[] {
  const { from, to, edit } = winner;
  const arith = kind === 'arithmetic';
  const best = size(winner);
  const final = {
    best, edit, bands: [[from, to] as Span], result: true,
    lines: arith ? lines([33], [30]) : lines([28], [25]),
  };
  return [
    {
      ...final, title: 'Return the best length', formula: `return ${best}`,
      caption: edit
        ? `Change ${nums[edit.index]} to ${edit.value} at index ${edit.index}. The winning run goes from index ${from} to ${to}.`
        : `All ${best} values already fit. No change is needed.`,
    },
    {
      ...final, title: arith ? 'Three scans' : 'One scan',
      formula: arith ? 'O(n) time · O(n) space' : 'O(n) time · O(1) space',
      caption: arith
        ? 'Two scans fill the length tables. The last scan tests each middle position once.'
        : 'Each run is scanned once. Keep the last two lengths and the best so far.',
    },
  ];
}

function nondecreasing(nums: number[]): RunFrame[] {
  const n = nums.length;
  let winner: Candidate = { from: 0, to: 0 };
  let previousLength = 0;
  let firstDrop: RunFrame | undefined;
  let joinedRuns = false;
  const frames: RunFrame[] = [{
    title: 'Find the longest run',
    caption: 'Change at most one number. How long can you go without a drop? Equal neighbors count.',
    formula: 'One change allowed', lines: lines([1], [1, 2]),
    jumps: nums.slice(1).map((x, i) => [i, i + 1, nums[i] <= x ? '≤' : '>']),
  }];

  frames.push({
    title: 'Start at index 0', best: 1, caption: 'A single value always counts. Grow the run until a number drops.',
    formula: 'start = 0   ·   best = 1', focus: [0], bands: [[0, 0]], lines: lines([2, 3, 4, 5], [3, 4, 5, 6]),
  });

  for (let start = 0; start < n;) {
    let end = start;
    const previousStart = start - previousLength;
    const bands = (): Span[] => previousLength
      ? [[previousStart, start - 1], [start, end]] : [[start, end]];
    while (end + 1 < n) {
      const a = nums[end], b = nums[end + 1];
      const ok = a <= b;
      const i = end;
      if (ok) end++;
      frames.push({
        title: ok ? 'Grow the run' : 'Stop at the drop',
        caption: ok
          ? `${a === b ? 'Equal values count.' : 'The next value is larger.'} The run now covers indices ${start} to ${end}.`
          : `${a} drops to ${b}. Changing any other number would leave this drop in place.`,
        formula: `${a} ${ok ? '≤' : '>'} ${b}   ·   length = ${end - start + 1}`,
        focus: [i, i + 1], jumps: [[i, i + 1, ok ? '≤' : '>']], bands: bands(), rejected: !ok,
        lines: ok ? lines([9, 10], [10, 11]) : lines([9], [10]),
      });
      if (!ok) {
        firstDrop ??= frames[frames.length - 1];
        break;
      }
    }
    const length = end - start + 1;
    const trial = extend(nums, start, end);
    const edit = trial.edit;
    if (size(trial) > size(winner)) winner = trial;
    frames.push({
      title: edit ? 'Count one extra slot' : 'The whole array fits', best: size(winner),
      caption: edit
        ? 'The ? can copy its neighbor. Count just that slot for now. Joining two runs may do better.'
        : 'Every pair stays level or rises. Stop at the array length, even with an edit left.',
      formula: edit ? `${length} + 1 = ${size(trial)}` : `min(${n}, ${length} + 1) = ${n}`,
      bands: [[start, end]], blank: edit?.index, keyStep: !edit, lines: lines([13, 14]),
    });

    if (previousLength > 1 && length > 1) {
      let bridge: Edit | undefined;
      for (const i of [start - 1, start]) {
        const left = nums[i - 1], right = nums[i + 1];
        const ok = left <= right;
        const change = ok ? { index: i, value: left } : undefined;
        if (change && !bridge) bridge = change;
        frames.push({
          title: i < start ? 'Try changing the left value' : 'Reset and try the right value',
          caption: ok
            ? `Replace ${nums[i]} with ${left}. It fits between ${left} and ${right}, so the two runs join.`
            : `No value fits the gap. The ? must be at least ${left} and at most ${right}.`,
          formula: ok ? `${left} ≤ ${left} ≤ ${right}` : `${left} > ${right}   ·   cannot join`,
          focus: [i], jumps: ok ? [[i - 1, i, '≤'], [i, i + 1, '≤']] : [[i - 1, i + 1, '>']], rejected: !ok,
          edit: change, blank: ok ? undefined : i, bands: ok ? [[previousStart, end]] : undefined, lines: i < start ? lines([16, 17]) : lines([18]),
        });
      }
      const joined = previousLength + length;
      if (bridge && joined > size(winner)) winner = { from: previousStart, to: end, edit: bridge };
      frames.push({
        title: bridge ? 'Count both runs' : 'Keep the best so far',
        best: size(winner), keyStep: !!bridge && !joinedRuns,
        jumps: bridge ? [[bridge.index - 1, bridge.index, '≤'], [bridge.index, bridge.index + 1, '≤']] : undefined,
        caption: bridge
          ? `Change ${nums[bridge.index]} to ${bridge.value} to join the runs. Count the edited position just once.`
          : 'Neither edit connects the runs. The one-sided extension was already counted.',
        formula: bridge ? `${previousLength} + ${length} = ${joined}` : `best = ${size(winner)}`,
        edit: bridge, bands: bands(),
        lines: bridge ? lines([19, 20]) : lines([19]),
      });
      if (bridge) joinedRuns = true;
    }
    previousLength = length;
    start = end + 1;
    if (start < n) frames.push({
      title: 'Move to the next run',
      caption: `Keep the length ${length}. Start again at index ${start} using the original numbers.`,
      formula: `start = ${end} + 1 = ${start}`, focus: [start], bands: [[start - length, end], [start, start]],
      lines: lines([24, 25], [22, 23]),
    });
  }
  if (!joinedRuns && firstDrop) firstDrop.keyStep = true;
  return [...frames, ...finish(nums, winner, 'nondecreasing')];
}

function arithmetic(nums: number[]): RunFrame[] {
  const n = nums.length;
  const ending = Array<number>(n).fill(1);
  const starting = Array<number>(n).fill(1);
  const gapAt = (i: number) => nums[i + 1] - nums[i];
  const jump = (i: number): Jump => [i, i + 1, signed(gapAt(i))];
  let longest = 1;
  let last = 0;
  const frames: RunFrame[] = [{
    title: 'Find a constant step',
    caption: 'Change at most one number. How many values in a row can have equal jumps?',
    formula: 'One change allowed', jumps: nums.slice(1).map((_, i) => jump(i)), lines: lines([1], [1, 2]),
  }];
  function add(frame: RunFrame) {
    frames.push({ ...frame, tables: { ending: [...ending], starting: [...starting] } });
  }
  const middleIndex = Math.floor(n / 2);
  if (n >= 3) {
    const i = middleIndex;
    const a = nums[i - 1], b = nums[i + 1];
    frames.push({
      title: 'Cover one number',
      caption: `Two equal jumps must take you from ${a} to ${b}. What number belongs halfway between them?`,
      formula: `${a} → ? → ${b}`, blank: i,
      jumps: [[i - 1, i, '?'], [i, i + 1, '?']], lines: lines([1], [1, 2]),
    });
    const step = (b - a) / 2;
    const possible = Number.isInteger(step);
    frames.push({
      title: possible ? 'Split the gap in half' : 'Both jumps must be whole',
      caption: possible
        ? `Each jump is ${signed(step)}. How far does this step continue on each side? Save those lengths next.`
        : `Halfway is ${a + step}. Only integers are allowed. We need to try other positions.`,
      formula: `(${a} + ${b}) ÷ 2 = ${a + step}`,
      edit: possible && nums[i] !== a + step ? { index: i, value: a + step } : undefined,
      blank: possible ? undefined : i, focus: [i], rejected: !possible,
      jumps: [[i - 1, i, signed(step)], [i, i + 1, signed(step)]], lines: lines([1], [1, 2]),
    });
  }
  add({
    title: 'Start both rows at 1', longest, lines: lines([2, 3, 4, 5], [3, 4, 5, 6]),
    caption: 'Restore the original values. Each one counts as a run of length 1 in both directions.',
    formula: 'one value = length 1',
  });

  for (const row of ['ending', 'starting'] as const) {
    const forward = row === 'ending';
    const table = forward ? ending : starting;
    for (let offset = 1; offset < n; offset++) {
      const i = forward ? offset : n - 1 - offset;
      const neighbor = forward ? i - 1 : i + 1;
      const pair = Math.min(i, neighbor);
      const other = forward ? pair - 1 : pair + 1;
      const continues = offset >= 2 && gapAt(pair) === gapAt(other);
      table[i] = continues ? table[neighbor] + 1 : 2;
      if (forward && table[i] > longest) {
        longest = table[i];
        last = i;
      }
      const step = signed(gapAt(pair));
      add({
        title: forward ? 'Count runs ending here' : 'Count runs starting here',
        caption: offset === 1
          ? `Scan ${forward ? 'from the left' : 'from the right'}. Any pair gives a run of length 2.`
          : continues
            ? `Both jumps are ${step}. Add one to the count at index ${neighbor}.`
            : `The jumps differ. Start a new pair with ${nums[pair]} and ${nums[pair + 1]}.`,
        formula: `${row}[${i}] = ${continues ? table[neighbor] + ' + 1 = ' : ''}${table[i]}`,
        jumps: offset === 1 ? [jump(pair)] : [jump(other), jump(pair)],
        focus: [i], write: [row, i], read: continues ? { [row]: neighbor } : undefined,
        bands: [forward ? [i - table[i] + 1, i] : [i, i + table[i] - 1]], longest,
        lines: forward ? lines([8, 9], [9, 10]) : lines([13, 14]),
      });
    }
  }

  let winner = extend(nums, last - longest + 1, last, last ? gapAt(last - 1) : 0);
  const extension = winner.edit;
  add({
    title: extension ? 'Count one extra slot' : 'All jumps already match', keyStep: n < 3, best: size(winner), lines: lines([17], [16]),
    bands: [[last - longest + 1, last]], blank: extension?.index,
    caption: extension
      ? `The ? can continue the ${longest}-value run. Count one extra slot, then test for a longer join.`
      : 'The entire array already follows the same step.',
    formula: `min(${n}, ${longest} + 1) = ${size(winner)}`,
  });

  for (let i = 1; i < n - 1; i++) {
    const a = nums[i - 1], b = nums[i + 1];
    const gap = b - a;
    const odd = gap % 2 !== 0;
    const step = gap / 2;
    const value = a + step;
    const edit = nums[i] === value ? undefined : { index: i, value };
    add({
      title: odd ? 'Skip an odd gap' : 'Find the midpoint',
      caption: odd
        ? `Halfway between ${a} and ${b} is ${value}. The ? needs a whole number, so try another index.`
        : `Two equal jumps must connect ${a} and ${b}. The middle value must be ${value}.`,
      formula: odd ? `(${a} + ${b}) ÷ 2 = ${value}` : `(${b} − ${a}) ÷ 2 = ${step} per jump`,
      keyStep: odd && i === middleIndex, blank: i, best: size(winner), rejected: odd, focus: [i], jumps: [[i - 1, i + 1, 'gap ' + signed(gap)]],
      lines: odd ? lines([19, 20], [18, 19, 20]) : lines([19, 20, 21], [18, 19, 21]),
    });
    if (odd) continue;
    const fitsLeft = i >= 2 && gapAt(i - 2) === step;
    const fitsRight = i + 2 < n && gapAt(i + 1) === step;
    const left = fitsLeft ? ending[i - 1] : 1;
    const right = fitsRight ? starting[i + 1] : 1;
    const from = i - left, to = i + right;
    const read: RunFrame['read'] = {};
    if (fitsLeft) read.ending = i - 1;
    const middle: Jump[] = [[i - 1, i, signed(step)], [i, i + 1, signed(step)]];
    add({
      title: 'Check the left side', focus: [i], edit, read: { ...read },
      jumps: i >= 2 ? [jump(i - 2), ...middle] : middle,
      caption: fitsLeft
        ? `The jump into ${a} is also ${signed(step)}. Take all ${left} values ending at index ${i - 1}.`
        : i < 2 ? 'Only one value sits to the left.' : `The earlier jump is ${signed(gapAt(i - 2))}. Only the nearest value on the left fits.`,
      formula: fitsLeft ? `left = ending[${i - 1}] = ${left}` : 'left = 1', bands: [[from, i - 1]],
      lines: fitsLeft ? lines([23, 24, 25]) : lines([23, 24]),
    });
    if (fitsRight) read.starting = i + 1;
    const total = left + 1 + right;
    add({
      title: 'Check the right side', focus: [i], edit, read,
      jumps: i + 2 < n ? [...middle, jump(i + 1)] : middle,
      caption: fitsRight
        ? `The jump out of ${b} is ${signed(step)} too. Take all ${right} values starting at index ${i + 1}.`
        : i + 2 >= n ? 'Only one value sits to the right.' : `The next jump is ${signed(gapAt(i + 1))}. Only ${b} fits on the right.`,
      formula: fitsRight ? `right = starting[${i + 1}] = ${right}` : 'right = 1',
      bands: [[from, i - 1], [i + 1, to]],
      lines: fitsRight ? lines([27, 28, 29], [26, 27, 28]) : lines([27, 28], [26, 27]),
    });
    const improved = total > size(winner);
    if (improved) winner = { from, to, edit };
    add({
      keyStep: i === middleIndex, title: improved ? 'A longer run' : 'Compare with the best',
      focus: [i], best: size(winner), edit, read, lines: lines([31], [29]),
      jumps: Array.from({ length: total - 1 }, (_, k) => [from + k, from + k + 1, signed(step)]),
      caption: improved
        ? `With ${value} in the middle, every jump is ${signed(step)}. Join ${left} on the left and ${right} on the right.`
        : `Count the middle once. This run has length ${total}, so the best stays at ${size(winner)}.`,
      formula: `${left} + 1 + ${right} = ${total}`, bands: [[from, i - 1], [i + 1, to]],
    });
  }
  const jumps = Array.from({ length: size(winner) - 1 }, (_, offset): Jump => {
    const i = winner.from + offset;
    const at = (k: number) => k === winner.edit?.index ? winner.edit.value : nums[k];
    return [i, i + 1, signed(at(i + 1) - at(i))];
  });
  for (const frame of finish(nums, winner, 'arithmetic')) frames.push({ ...frame, jumps });
  return frames;
}

export function buildRunFrames(kind: RunKind, nums: number[]) {
  return kind === 'arithmetic' ? arithmetic(nums) : nondecreasing(nums);
}
