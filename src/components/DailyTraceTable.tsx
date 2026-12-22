import { useState } from 'react';
import { dailyTraces } from '../data/daily-questions/traces';
import type { TraceTable } from '../data/daily-questions/traces/types';
import './dailyTraceTable.css';

function StateTable({ table, worked }: { table: TraceTable; worked: boolean }) {
  const { title, columns, widths, rows, given = 1, givenRows = 0 } = table;
  const total = widths?.reduce((sum, w) => sum + w, 0) ?? columns.length;
  return <div>
    <h3>{title}</h3>
    <div className="daily-trace-grid">
      <table aria-label={title} className={givenRows ? 'daily-trace-indexed' : undefined}>
        <colgroup>{columns.map((_, i) =>
          <col key={i} style={{ width: (widths?.[i] ?? 1) / total * 100 + '%' }}/>
        )}</colgroup>
        <thead><tr>{columns.map((label, i) => <th key={i} scope="col">{label}</th>)}</tr></thead>
        <tbody>{rows.map((row, r) => <tr key={r}>
          {row.map((value, i) => {
            if (i < given) return <th key={i} scope="row">{value}</th>;
            if (r < givenRows) return <td key={i}>{value}</td>;
            // Keep the learner's own values when switching back from the worked trace.
            return <td key={i}>
              <input hidden={worked} autoComplete="off" spellCheck={false}
                aria-label={`${columns[i]}, row ${r + 1} (${row.slice(0, given).join(', ')})`}/>
              {worked && value}
            </td>;
          })}
        </tr>)}</tbody>
      </table>
    </div>
  </div>;
}

export default function DailyTraceTable({ id }: { id: number }) {
  const [worked, setWorked] = useState(false);
  const sheet = dailyTraces[id]!;
  return <section className="daily-trace" aria-label="Trace table">
    <header>
      <h2>Trace table</h2>
      <button type="button" aria-pressed={worked} onClick={() => setWorked(value => !value)}>
        {worked ? 'Back to my table' : 'Show worked trace'}
      </button>
    </header>
    <h3>{sheet.question}</h3>
    <code>{sheet.input}</code>
    <p>{sheet.guide}</p>
    {sheet.tables.map((table, i) => <StateTable key={i} table={table} worked={worked}/>)}
    <h3>{sheet.check}</h3>
    {worked && <>
      <p>{sheet.explanation}</p>
      <code>Return {JSON.stringify(sheet.answer)}</code>
    </>}
  </section>;
}
