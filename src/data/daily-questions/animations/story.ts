import type { RunFrame } from '../../walkthroughs/dailyRuns';

type Cell = string | number;
type Indices = number | number[];
export type Row = {
  label: string;
  cells: Cell[];
  columnLabels?: string[];
  cuts?: number[];
  result?: string;
  hot?: Indices;
  good?: Indices;
  bad?: Indices;
  read?: Indices;
  dim?: Indices;
  band?: [number, number];
  link?: [number, number];
  offset?: number;
  slots?: number;
};
export type Edge = [number, number];
export interface Graph {
  nodes: Cell[];
  edges: Edge[];
  directed?: boolean;
  square?: boolean;
  levels?: number[][];
  focus?: Edge;
  active?: number;
  blocked?: boolean;
  groups?: number[];
  visited?: number[];
}
export interface Grid {
  cells: number[][];
  isolate?: boolean;
  focus?: Edge;
  region?: Edge[];
  found?: Edge[];
  heights?: number[][];
}
export interface Board {
  rows: Row[];
  pairHeadings?: [string, string];
  graph?: Graph;
  grid?: Grid;
  bounds?: [number, number, number];
  note?: string;
}
export type DailyFrame = RunFrame & { board?: Board };
export interface Trace {
  frames: DailyFrame[];
  answer: unknown;
}
export interface Lesson {
  title: string;
  examples: { label: string; args: unknown[]; make: () => Trace }[];
  solutionIndex?: number;
  python?: string;
}

export function lesson<T extends unknown[]>(
  title: string,
  build: (...args: T) => Trace,
  main: T,
  ...extras: [string, ...T][]
): Lesson {
  const example = (label: string, args: T) => ({ label, args, make: () => build(...args) });
  return {
    title,
    examples: [example('Worked example', main), ...extras.map(([label, ...args]) => example(label, args))],
  };
}

export const range = (length: number, start = 0) => Array.from({ length }, (_, i) => i + start);
export function row(
  label: string,
  values: string | Cell[],
  hot?: Indices,
  marks?: Omit<Row, 'cells' | 'label' | 'hot'>,
): Row {
  return { label, cells: [...values], hot, ...marks };
}
type Lines = number | number[];
const ids = (v: Lines) => (Array.isArray(v) ? v : [v]);

export function story() {
  const frames: DailyFrame[] = [];
  function show(js: Lines, py: Lines, title: string, formula: string, caption: string, view: Board | Row[]) {
    // Snapshot each decision so reverse playback never depends on later mutations.
    const board = structuredClone(Array.isArray(view) ? { rows: view } : view);
    frames.push({ title, formula, caption, lines: { javascript: ids(js), python: ids(py) }, board });
  }
  function idea(...args: Parameters<typeof show>) {
    show(...args);
    frames[frames.length - 1].keyStep = true;
  }
  function end(
    js: Lines,
    py: Lines,
    answer: unknown,
    caption: string,
    view: Board | Row[],
    formula?: string,
  ): Trace {
    show(js, py, 'What do we return?', formula ?? 'return ' + JSON.stringify(answer), caption, view);
    frames[frames.length - 1].result = true;
    return { frames, answer };
  }
  return { show, idea, end };
}
