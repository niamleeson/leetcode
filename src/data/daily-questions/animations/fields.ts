import { lesson, range, story, type Edge } from './story';

function farmland(land: number[][]) {
  const { show, end } = story();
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
        if (!r && !c) show(8, [8, 9], 'Skip empty land', 'cell = 0', 'Only a 1 can start a field.', view(spot));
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
        [8, 10, 12],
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
      show(
        20,
        21,
        'Save the rectangle',
        JSON.stringify(box),
        'Record the top row, left column, bottom row and right column.',
        view(),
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
  const { show, end } = story();
  const cols = grid[0].length;
  const counts: number[] = [];
  const view = (heights?: number[][], focus?: Edge, region?: Edge[], note = '1 = fertile   ·   0 = barren') => ({
    rows: [],
    grid: { cells: grid, focus, region, heights },
    note,
  });
  show(
    [2, 3],
    3,
    'Count both directions',
    'height must reach 2',
    'One fertile cell can be the tip of several pyramids. Count upright and upside-down shapes separately.',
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
      direction + ' pyramids',
      dir < 0 ? 'bottom → top' : 'top → bottom',
      'Replace each fertile cell with its height. The shortest of three supports limits the height.',
      view(),
    );
    for (let r = dir < 0 ? grid.length - 1 : 0; grid[r]; r += dir) {
      const current = Array<number>(cols + 2).fill(0);
      for (const [c, cell] of grid[r].entries()) {
        if (!cell) continue;
        const supports = previous.slice(c, c + 3),
          h = 1 + Math.min(...supports);
        current[c + 1] = h;
        heights[r][c] = h;
        total += h - 1;
        const triangle: Edge[] = [];
        for (let d = 1; d < h; d++) for (let x = c - d; x <= c + d; x++) triangle.push([r - dir * d, x]);
        const region = grid[r - dir]
          ? range(3, c - 1)
              .filter((x) => x >= 0 && x < cols)
              .map((x): Edge => [r - dir, x])
          : [];
        show(
          [14, 15, 16],
          [15, 16, 17],
          h > 1 ? 'Count this tip' : 'Check the supports',
          `1 + min(${supports.join(', ')}) = ${h}`,
          h === 2
            ? 'Three fertile neighbors support the tip. Count one pyramid of height 2.'
            : h > 2
              ? `Height ${h} adds ${h - 1} pyramids. Every height from 2 to ${h} fits.`
              : 'A missing or barren support counts as zero. Height 1 adds nothing.',
          view(heights, [r, c], h > 1 ? triangle : region, `${direction} count   ${total}`),
        );
      }
      previous = current;
    }
    counts.push(total);
    show(
      20,
      20,
      'Finish this direction',
      `${direction} = ${total}`,
      'Each tip contributed its height minus one.',
      view(heights, undefined, undefined, 'The cells now show heights'),
    );
  }
  return end(
    23,
    22,
    counts[0] + counts[1],
    'Add the two counts. Each pyramid has one tip and one direction.',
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
