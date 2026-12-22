import { dailyTraces } from '../data/daily-questions/traces';
import type { TraceTable } from '../data/daily-questions/traces/types';
import './dailyTraceTable.css';

function StateTable({ table }: { table: TraceTable }) {
  const { title, columns, widths, rows, rowHeaders = 1, indexed } = table;
  const total = widths?.reduce((sum, w) => sum + w, 0) ?? columns.length;
  return <div>
    <h3>{title}</h3>
    <div className="daily-trace-grid">
      <table aria-label={title} className={indexed ? 'daily-trace-indexed' : undefined}>
        <colgroup>{columns.map((_, i) =>
          <col key={i} style={{ width: (widths?.[i] ?? 1) / total * 100 + '%' }}/>
        )}</colgroup>
        <thead><tr>{columns.map((label, i) => <th key={i} scope="col">{label}</th>)}</tr></thead>
        <tbody>{rows.map((row, r) => <tr key={r}>
          {row.map((value, i) => i < rowHeaders
            ? <th key={i} scope="row">{value}</th>
            : <td key={i}>{value}</td>)}
        </tr>)}</tbody>
      </table>
    </div>
  </div>;
}

export default function DailyTraceTable({ id }: { id: number }) {
  const sheet = dailyTraces[id]!;
  return <section className="daily-trace" aria-label="Trace table">
    <h2>Trace table</h2>
    <h3>{sheet.question}</h3>
    <code>{sheet.input}</code>
    <p>{sheet.guide}</p>
    {sheet.tables.map((table, i) => <StateTable key={i} table={table}/>)}
    <h3>{sheet.check}</h3>
    <p>{sheet.explanation}</p>
    <code>Return {JSON.stringify(sheet.answer)}</code>
  </section>;
}
