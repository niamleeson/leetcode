import { useEffect, useState, type CSSProperties } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createPortal } from 'react-dom';
import { uniqueProblems } from '../data/problems';
import { dailyQuestions, formatDailyDate, traceSheetUrl } from '../data/daily-questions';
import { dailyTraces } from '../data/daily-questions/traces';
import type { TraceTable } from '../data/daily-questions/traces/types';
import './dailyTraceSheet.css';

type Entry = (typeof dailyQuestions)[number];
const titles = new Map(uniqueProblems.map(problem => [problem.id, problem.title]));

function StateTable({ table, worked }: { table: TraceTable; worked: boolean }) {
  const { title, columns, widths, rows, given = 1 } = table;
  const totalWidth = widths?.reduce((sum, w) => sum + w, 0) ?? columns.length;
  return <section className="paper-step">
    <h3>{title}</h3>
    <div className="paper-grid" role="region" tabIndex={0} aria-label={title}>
      <table aria-label={title}>
        <colgroup>{columns.map((_, i) =>
          <col key={i} style={{ width: (widths?.[i] ?? 1) / totalWidth * 100 + '%' }}/>
        )}</colgroup>
        <thead><tr>{columns.map((label, i) => <th key={i} scope="col">{label}</th>)}</tr></thead>
        <tbody>{rows.map((row, r) => <tr key={r}>
          {row.map((value, i) => i < given
            ? <th key={i} scope="row">{value}</th>
            : <td key={i}>{worked || r < (table.givenRows ?? 0) ? value : null}</td>)}
        </tr>)}</tbody>
      </table>
    </div>
  </section>;
}

function Sheet({ entry, worked }: { entry: Entry; worked: boolean }) {
  const { problemId, date } = entry;
  const sheet = dailyTraces[problemId]!;
  const rows = sheet.tables.reduce((n, table) => n + table.rows.length, 0);
  const sizing = { '--paper-rows': rows } as CSSProperties;
  return <article className="trace-paper" data-id={problemId} style={sizing}>
    <header>
      <div className="paper-kicker">
        <span>{worked ? 'Worked trace' : 'Trace sheet'} &nbsp; / &nbsp; #{problemId}</span>
        <time dateTime={date}>{formatDailyDate(date)}</time>
      </div>
      <h1>{titles.get(problemId)}</h1>
    </header>
    <section className="paper-start">
      <h2>{sheet.question}</h2>
      <div className="paper-input">{sheet.input}</div>
      <p>{sheet.guide}</p>
    </section>
    {sheet.tables.map((table, i) => <StateTable key={i} table={table} worked={worked}/>)}
    <section className="paper-check">
      <h2>{sheet.check}</h2>
      {worked ? <p>{sheet.explanation}</p> : <div className="paper-lines" aria-hidden="true"/>}
      <div className="paper-result">
        <b>What do you return?</b>
        {worked ? <code>{JSON.stringify(sheet.answer)}</code> : <span/>}
      </div>
    </section>
    {rows <= 8 && <div className="paper-notes" aria-hidden="true">
      Scratch work
      {Array.from({ length: Math.max(1, 8 - rows) }, (_, i) => <div key={i}/>)}
    </div>}
  </article>;
}

export default function DailyTraceSheet({ entry }: { entry: Entry }) {
  const navigate = useNavigate();
  const [worked, setWorked] = useState(false);
  const [all, setAll] = useState(false);
  const problem = `/problem/${entry.problemId}?daily=${entry.date}`;
  useEffect(() => { window.scrollTo(0, 0); }, [entry]);
  useEffect(() => {
    const title = document.title;
    document.title = all ? 'Daily questions - ' + (worked ? 'Worked traces' : 'Trace sheets')
      : '#' + entry.problemId + (worked ? ' - Worked trace' : ' - Trace sheet');
    return () => { document.title = title; };
  }, [entry, worked, all]);

  return <div className="trace-view">
    <nav aria-label="Trace sheet navigation">
      <Link to={problem}>← Back to question</Link>
      <Link to={problem + '&view=animation'}>Animated walkthrough →</Link>
    </nav>
    <div className="trace-picker">
      <label htmlFor="trace-question">Trace sheets</label>
      <select id="trace-question" value={traceSheetUrl(entry)} onChange={e => navigate(e.target.value)}>
        {dailyQuestions.map(q => <option key={q.date} value={traceSheetUrl(q)}>
          {formatDailyDate(q.date)} · #{q.problemId} {titles.get(q.problemId)}
        </option>)}
      </select>
    </div>
    <div className="trace-tools">
      <div className="trace-mode" role="group" aria-label="Sheet contents">
        <button type="button" aria-pressed={!worked} onClick={() => setWorked(false)}>Blank sheet</button>
        <button type="button" aria-pressed={worked} onClick={() => setWorked(true)}>Worked trace</button>
      </div>
      <div className="trace-print-tools">
        <select aria-label="Sheets to print" value={all ? 'all' : 'one'} onChange={e => setAll(e.target.value === 'all')}>
          <option value="one">This sheet</option>
          <option value="all">All {dailyQuestions.length} sheets</option>
        </select>
        <button type="button" onClick={() => window.print()}>
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
            <path d="M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6zM17 11.5h2"/>
          </svg>
          Print / PDF
        </button>
      </div>
    </div>
    <p className="trace-help">{worked
      ? 'Compare each row with your work. Check the first place your values differ.'
      : 'Use the first walkthrough example. Fill in the empty cells on paper, then switch to Worked trace to check.'}</p>
    <p className="trace-scroll-tip">Swipe across a table to see every column →</p>
    <Sheet entry={entry} worked={worked}/>
    <Link className="trace-index" to="/daily">← All daily questions</Link>
    {/* Mount only the requested pages outside the app shell, independent of sidebar and scroll position. */}
    {createPortal(<div className="trace-print">
      <style media="print">{'@page { margin: 0.47in; } body > :not(.trace-print) { display: none !important; }'}</style>
      {(all ? dailyQuestions : [entry]).map(q => <Sheet key={q.date} entry={q} worked={worked}/>)}
    </div>, document.body)}
  </div>;
}
