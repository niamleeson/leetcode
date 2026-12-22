export interface TraceTable {
  title: string;
  columns: string[];
  /** The first column (or this many leading columns) stays visible as a cue. */
  given?: number;
  /** Pre-fill given data such as an indexed copy of the input. */
  givenRows?: number;
  /** Relative column widths on paper. */
  widths?: number[];
  rows: (string | number)[][];
}

export interface TraceSheet {
  question: string;
  input: string;
  guide: string;
  tables: TraceTable[];
  check: string;
  explanation: string;
  answer: unknown;
}
