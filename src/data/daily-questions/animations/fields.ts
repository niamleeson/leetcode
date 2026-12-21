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
    'How can we spot a new field?',
    '1 = farmland   ·   0 = empty',
    'Look for a 1 with no farmland above it or to its left. That’s the top left corner of a new field.',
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
            'Can this square start a field?',
            'cell = 0',
            'No. The highlighted 0 means there’s no farmland here. Only a 1 can start a field.',
            view(spot),
          );
        continue;
      }
      if (land[r - 1]?.[c] || cells[c - 1]) {
        const above = land[r - 1]?.[c] === 1;
        show(
          above ? 9 : 10,
          above ? [10, 11] : [12, 13],
          `Have we counted row ${r}, column ${c}?`,
          `row ${r} · column ${c}`,
          above
            ? `Yes. It touches the field above it in column ${c}. Skip this square.`
            : `Yes. It touches the same field to the left in column ${c - 1}. Keep moving.`,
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
        'Why start here?',
        `corner = [${r}, ${c}]`,
        `There’s no 1 above or to the left. Mark row ${r}, column ${c} as the top left corner.`,
        view(spot),
      );
      while (land[bottom + 1]?.[c]) {
        bottom++;
        show(
          [13, 14],
          [16, 17],
          'Does the field go farther down?',
          `bottom = ${bottom}`,
          `Yes. The next square in column ${c} is a 1, so the field reaches row ${bottom}.`,
          view([bottom, c], rectangle()),
        );
      }
      while (cells[right + 1]) {
        right++;
        show(
          [17, 18],
          [19, 20],
          'How far right does it reach?',
          `right = ${right}`,
          `The next 1 extends the field to column ${right}. Since fields are rectangles, include that whole strip.`,
          view([r, right], rectangle()),
        );
      }
      const box = [r, c, bottom, right];
      groups.push(box);
      found.push(...rectangle());
      (groups.length === 1 ? idea : show)(
        20,
        21,
        'Which corners define the field?',
        JSON.stringify(box),
        r === bottom && c === right
          ? `It’s a single square. Both corners are at row ${r}, column ${c}, so save that spot twice.`
          : `Save the top left at row ${r}, column ${c}, and the bottom right at row ${bottom}, column ${right}.`,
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
      ? `We found ${groups.length === 1 ? 'one field' : groups.length + ' fields'}. Return both corners of each field in the order we found them.`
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
    'What counts as a pyramid?',
    '1 cell above or below 3 cells',
    'Look for a 1 centered above or below three more ones in a row. That’s the smallest pyramid.',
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
      'Does this tip make a pyramid?',
      'Height 2 → one pyramid',
      `Yes. The gold tip and all three blue squares ${dir < 0 ? 'below' : 'above'} it are fertile. That gives us two full rows.`,
      shape(tip, dir, 2, 'Gold tip   ·   Blue base'),
    );
    if (layer(tip, dir, 2).every(([r, c]) => grid[r]?.[c] === 1)) {
      show(
        23,
        22,
        'Can this tip count twice?',
        'Height 3 → two pyramids',
        'Yes. Five more fertile squares give us a third row. Count both the small pyramid and the taller one.',
        shape(tip, dir, 3, 'Green was the base   ·   Blue is the new base'),
      );
    }
  } else {
    idea(
      23,
      22,
      'Why don’t the corners count?',
      'No complete base',
      'Look right below the tip. The middle square is a 0, so the two outer ones can’t form a full base.',
      view(undefined, tips[0]),
    );
  }
  show(
    14,
    15,
    'What limits the height?',
    'height = 1 + shortest support',
    'All three neighbors must reach the next row. Take the shortest of their heights and add one for the tip.',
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
      dir < 0 ? 'Why start at the bottom?' : 'Why start at the top this time?',
      dir < 0 ? 'bottom → top' : 'top → bottom',
      dir < 0
        ? 'Upright pyramids grow downward. Work upward so we already know the heights below each tip.'
        : 'Upside-down pyramids grow upward. Work downward so the heights above each tip are ready.',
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
        const atEdge = !grid[r - dir];
        const region = layer(tip, dir, 1).filter(([y, x]) => grid[y]?.[x] !== undefined);
        show(
          [14, 15],
          [15, 16],
          h > 1
            ? `How tall is the tip in column ${c}?`
            : atEdge && grid[r].slice(0, c).includes(1)
              ? `What about column ${c}?`
              : `Can column ${c} support a pyramid?`,
          `1 + min(${supports.join(', ')}) = ${h}`,
          h === 1
            ? atEdge
              ? !grid[r].slice(0, c).includes(1)
                ? `No. There’s no row ${dir < 0 ? 'below' : 'above'} this tip, so we can’t build a base.`
                : `Column ${c} is on that same edge. Save a height of one.`
              : c === 0 || c === cols - 1
                ? `No. The base would stick out past the ${c === 0 ? 'left' : 'right'} edge of the grid.`
                : `No. The support in column ${c + supports.indexOf(0) - 1} has height zero. All three supports must be present.`
            : `The shortest support has height ${h - 1}. The gold tip adds one more row, giving us height ${h}.`,
          view(heights, tip, region, `${direction} count = ${total}   ·   Cells show heights`),
        );
        for (let size = 2; size <= h; size++) {
          total++;
          show(
            16,
            17,
            `Why count height ${size} here?`,
            `${direction} count   ${total - 1} + 1 = ${total}`,
            size === 2
              ? `The tip and its three neighbors make a complete pyramid. That brings the count to ${total}.`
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
      dir < 0 ? 'How many point up?' : 'How many point down?',
      `${direction} = ${total}`,
      total
        ? `We found ${total}. Each tip counts once for every height from 2 up to the number in its square.`
        : 'None. No square reaches height 2 in this direction, and one square alone doesn’t count.',
      view(heights, undefined, undefined, 'The cells now show heights'),
    );
  }
  return end(
    23,
    22,
    counts[0] + counts[1],
    `We counted ${counts[0]} pointing up and ${counts[1]} pointing down. Add them and return ${counts[0] + counts[1]}.`,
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
