export interface TraceTable {
  title: string;
  columns: string[];
  /** Number of leading columns that identify each row. Defaults to one. */
  rowHeaders?: number;
  /** Use a compact layout for values aligned by array index. */
  indexed?: boolean;
  /** Relative column widths. */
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
