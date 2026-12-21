import { lesson, range, story, type Edge } from './story';

function farmland(land: number[][]) {
  const { show, idea, end } = story();
  const groups: number[][] = [],
    found: Edge[] = [];
  const view = (focus?: Edge, region?: Edge[]) => ({
    grid: { cells: land, focus, region, found },
    rows: [],
    note: `Fields found   ${groups.length}`,
  });
  show(
    [2, 3, 4],
    [3, 4],
    'Look for corners',
    '1 = farmland   ·   0 = empty',
    'A new field starts at a 1 with no farmland above it or to its left.',
    view(),
  );
  for (const [r, cells] of land.entries())
    for (const [c, cell] of cells.entries()) {
      const spot: Edge = [r, c];
      if (!cell) {
        if (!r && !c)
          (land.some((line) => line.includes(1)) ? show : idea)(
            8,
            [8, 9],
            'Skip empty land',
            'cell = 0',
            'Only a 1 can start a field.',
            view(spot),
          );
        continue;
      }
      if (land[r - 1]?.[c] || cells[c - 1]) {
        const above = land[r - 1]?.[c] === 1;
        show(
          above ? 9 : 10,
          above ? [10, 11] : [12, 13],
          'Already counted',
          `row ${r} · column ${c}`,
          `The cell ${above ? 'above' : 'to the left'} is also farmland. This is part of an earlier field.`,
          view(spot),
        );
        continue;
      }
      let bottom = r,
        right = c;
      const rectangle = () =>
        range(bottom - r + 1, r).flatMap((i) => range(right - c + 1, c).map((j): Edge => [i, j]));
      show(
        [8, 9, 10],
        [10, 12],
        'Mark the top left',
        `corner = [${r}, ${c}]`,
        'There is no 1 above or to the left. Follow the edges from here.',
        view(spot),
      );
      while (land[bottom + 1]?.[c]) {
        bottom++;
        show(
          [13, 14],
          [16, 17],
          'Follow the left edge',
          `bottom = ${bottom}`,
          'Move down while the next cell is farmland.',
          view([bottom, c], rectangle()),
        );
      }
      while (cells[right + 1]) {
        right++;
        show(
          [17, 18],
          [19, 20],
          'Follow the top edge',
          `right = ${right}`,
          'The field is rectangular. Every cell between these corners belongs to it.',
          view([r, right], rectangle()),
        );
      }
      const box = [r, c, bottom, right];
      groups.push(box);
      found.push(...rectangle());
      (groups.length === 1 ? idea : show)(
        20,
        21,
        'Save the rectangle',
        JSON.stringify(box),
        `From (${r}, ${c}) to (${bottom}, ${right}), both corners count. Save the two row and column pairs.`,
        {
          ...view(spot, rectangle()),
          note: `${bottom - r + 1} × ${right - c + 1} = ${rectangle().length} cells    ·    Field ${groups.length}`,
        },
      );
    }
  return end(
    24,
    23,
    groups,
    groups.length
      ? `Return the corners in scan order. ${JSON.stringify(groups)}`
      : 'No farmland was found. Return an empty list.',
    view(),
    `${groups.length} ${groups.length === 1 ? 'rectangle' : 'rectangles'}`,
  );
}

function pyramids(grid: number[][]) {
  const { show, idea, end } = story();
  const cols = grid[0].length;
  const counts: number[] = [];
  const view = (heights?: number[][], focus?: Edge, region?: Edge[], note = '1 = fertile   ·   0 = barren') => ({
    rows: [],
    grid: { cells: grid, focus, region, heights },
    note,
  });
  // A pyramid grows by a horizontal strip of width 1, 3, 5, ... from the same tip.
  const layer = ([r, c]: Edge, dir: number, d: number) =>
    range(2 * d + 1, c - d).map((x): Edge => [r - dir * d, x]);
  function shape(tip: Edge, dir: number, h: number, note: string) {
    const base = layer(tip, dir, h - 1);
    const inside = range(h - 1).flatMap((d) => layer(tip, dir, d));
    return { rows: [], grid: { cells: grid, focus: tip, isolate: true, region: base, found: inside }, note };
  }
  show(
    [2, 3],
    3,
    'Look for a tip and a base',
    '1 cell above or below 3 cells',
    'The smallest pyramid has two rows. Every cell inside it must be fertile, including the middle.',
    view(),
  );
  const tips = grid.flatMap((line, r) => line.flatMap((v, c) => (v ? [[r, c] as Edge] : [])));
  const preview = tips
    .flatMap((tip) => [-1, 1].map((dir) => ({ tip, dir })))
    .find(({ tip, dir }) => layer(tip, dir, 1).every(([r, c]) => grid[r]?.[c] === 1));
  if (preview) {
    const { tip, dir } = preview;
    idea(
      23,
      22,
      'Draw the smallest pyramid',
      'Height 2 → one pyramid',
      `Start at the gold tip. All three cells ${dir < 0 ? 'below' : 'above'} it are fertile, so this shape counts.`,
      shape(tip, dir, 2, 'Gold tip   ·   Blue base'),
    );
    if (layer(tip, dir, 2).every(([r, c]) => grid[r]?.[c] === 1)) {
      show(
        23,
        22,
        'Grow from the same tip',
        'Height 3 → two pyramids',
        'Add a base of five cells. The smaller pyramid still fits inside, so count both heights.',
        shape(tip, dir, 3, 'Green was the base   ·   Blue is the new base'),
      );
    }
  } else {
    idea(
      23,
      22,
      'Look for the missing support',
      'No complete base',
      'A gap in the middle breaks the base. Two corners alone cannot support a pyramid.',
      view(undefined, tips[0]),
    );
  }
  show(
    14,
    15,
    'Reuse the row next to the tip',
    'height = 1 + shortest support',
    'Each of the three neighbors has its own height. All three must reach the next row to grow again.',
    view(),
  );
  for (const dir of [-1, 1]) {
    const direction = dir < 0 ? 'Upright' : 'Inverted';
    let total = 0;
    const heights = grid.map((r) => [...r]);
    let previous = Array<number>(cols + 2).fill(0);
    show(
      [5, 6, 7],
      [5, 6, 7],
      `${direction} pyramids`,
      dir < 0 ? 'bottom → top' : 'top → bottom',
      `Read heights from the row ${dir < 0 ? 'below' : 'above'}. A missing cell counts as zero.`,
      view(),
    );
    for (let r = dir < 0 ? grid.length - 1 : 0; grid[r]; r += dir) {
      const current = Array<number>(cols + 2).fill(0);
      for (const [c, cell] of grid[r].entries()) {
        if (!cell) continue;
        const supports = previous.slice(c, c + 3),
          h = 1 + Math.min(...supports);
        const tip: Edge = [r, c];
        current[c + 1] = h;
        heights[r][c] = h;
        const region = layer(tip, dir, 1).filter(([y, x]) => grid[y]?.[x] !== undefined);
        show(
          [14, 15],
          [15, 16],
          h > 1 ? 'Find the tallest pyramid' : 'Check the three supports',
          `1 + min(${supports.join(', ')}) = ${h}`,
          h === 1
            ? 'One support is missing or barren. A single fertile cell adds nothing.'
            : `The shortest support reaches ${h - 1}. Add the gold tip to reach height ${h}.`,
          view(heights, tip, region, `${direction} count = ${total}   ·   Cells show heights`),
        );
        for (let size = 2; size <= h; size++) {
          total++;
          show(
            16,
            17,
            `Count height ${size}`,
            `${direction} count   ${total - 1} + 1 = ${total}`,
            size === 2
              ? 'This tip and its three neighbors make a complete pyramid.'
              : `The same tip also reaches a wider base. That makes ${size - 1} pyramids at this tip.`,
            shape(tip, dir, size, `Height ${size}   ·   ${size - 1} of ${h - 1} at this tip`),
          );
        }
      }
      previous = current;
    }
    counts.push(total);
    show(
      20,
      20,
      'Finish this direction',
      `${direction} = ${total}`,
      'Height 1 never counts. A tip of height h contributes one pyramid for each height from 2 to h.',
      view(heights, undefined, undefined, 'The cells now show heights'),
    );
  }
  return end(
    23,
    22,
    counts[0] + counts[1],
    'Add the upright and inverted counts. Each shape has one tip and one direction.',
    view(),
    `${counts[0]} + ${counts[1]} = ${counts[0] + counts[1]}`,
  );
}

export const fields = {
  1992: lesson(
    'Trace each field',
    farmland,
    [
      [
        [1, 1, 0, 0, 1],
        [1, 1, 0, 0, 0],
        [0, 0, 1, 1, 1],
      ],
    ],
    [
      'One field',
      [
        [1, 1, 1],
        [1, 1, 1],
      ],
    ],
    [
      'Empty land',
      [
        [0, 0],
        [0, 0],
      ],
    ],
  ),
  2088: lesson(
    'Count fertile pyramids',
    pyramids,
    [
      [
        [0, 0, 1, 0, 0],
        [0, 1, 1, 1, 0],
        [1, 1, 1, 1, 1],
      ],
    ],
    [
      'Upside down',
      [
        [1, 1, 1],
        [0, 1, 0],
      ],
    ],
    [
      'Missing center',
      [
        [0, 1, 0],
        [1, 0, 1],
      ],
    ],
  ),
};
