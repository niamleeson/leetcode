import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { dailyQuestions, formatDailyDate, loadDailyQuestion } from '../data/daily-questions';
import { findPreparation, preparationUrl } from '../data/daily-questions/preparation';
import type { DailyQuestionDocument } from '../data/daily-questions/types';
import CatalogProblemContent from './CatalogProblemContent';
import DailyTraceTable from './DailyTraceTable';
import StudySolution from './StudySolution';
import SolutionComparison from './SolutionComparison';

const textLink = 'text-sm text-blue-400 hover:underline light:text-blue-700';
const DailyRunPlayer = lazy(() => import('./walkthroughs/DailyRunPlayer'));

export default function DailyProblemContent({ id, date, compareSolutions = false }: { id: number; date: string; compareSolutions?: boolean }) {
  const [document, setDocument] = useState<DailyQuestionDocument>();
  const [error, setError] = useState<string>();
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let active = true;
    setError(undefined);
    setDocument(undefined);
    loadDailyQuestion(date).then(value => {
      if (active) setDocument(value);
    }).catch(reason => {
      if (active) setError(reason instanceof Error ? reason.message : 'These daily notes could not be loaded.');
    });
    return () => { active = false; };
  }, [date, attempt]);

  const index = dailyQuestions.findIndex(question => question.date === date);
  const runKind = dailyQuestions[index]?.runKind;
  const player = useRef<HTMLDivElement>(null);
  const [params] = useSearchParams();
  // A direct walkthrough link should stay anchored while the description and its images load.
  const animationFirst = params.get('view') === 'animation';
  const traceFirst = params.get('view') === 'trace';
  const trace = useRef<HTMLDivElement>(null);
  const showTrace = () => {
    trace.current?.focus({ preventScroll: true });
    trace.current?.scrollIntoView({ block: 'start' });
  };
  useEffect(() => {
    if (traceFirst) showTrace();
    else window.scrollTo({ top: 0, left: 0 });
  }, [date, traceFirst]);
  const table = <div ref={trace} id="daily-trace" tabIndex={-1} className="scroll-mt-4 outline-none">
    <DailyTraceTable id={id}/>
  </div>;
  const description = <CatalogProblemContent id={id} descriptionOnly />;
  const previous = dailyQuestions[index - 1];
  const next = dailyQuestions[index + 1];

  return <div className="space-y-6">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <Link to="/daily" className={textLink}>← Daily Questions</Link>
      <time dateTime={date} className="text-sm text-gray-400 light:text-gray-600">{formatDailyDate(date)}</time>
    </div>

    <div className="flex flex-wrap gap-2">
      {findPreparation(date) && <Link to={preparationUrl(date)} className="inline-flex min-h-11 items-center rounded-md border border-blue-800 px-4 py-2 text-sm font-medium text-blue-300 hover:bg-blue-950 focus-visible:outline-blue-400 light:border-blue-300 light:text-blue-700 light:hover:bg-blue-50">
        Practice for this question
      </Link>}
      <button type="button" aria-controls="daily-animation" onClick={() => {
        player.current?.querySelector<HTMLElement>('.run-player')?.focus({ preventScroll: true });
        player.current?.scrollIntoView({ block: 'start' });
      }} className="inline-flex min-h-11 items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
        <svg aria-hidden="true" viewBox="0 0 20 20" width="16" height="16" fill="currentColor"><path d="M5 3v14l12-7z"/></svg>
        Animated walkthrough
      </button>
      <button type="button" aria-controls="daily-trace" onClick={showTrace} className="inline-flex min-h-11 items-center gap-2 rounded-md border border-blue-800 px-4 py-2 text-sm font-medium text-blue-300 hover:bg-blue-950 focus-visible:outline-blue-400 light:border-blue-300 light:text-blue-700 light:hover:bg-blue-50">
        <svg aria-hidden="true" viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="2" y="3" width="16" height="14" rx="2"/><path d="M2 8h16M2 12.5h16M7 8v9"/>
        </svg>
        Trace table
      </button>
    </div>

    {traceFirst && table}
    {!animationFirst && description}

    <div ref={player} id="daily-animation" tabIndex={-1} className="scroll-mt-4 outline-none">
      {document && <Suspense fallback={<p role="status">Loading animation…</p>}>
        <DailyRunPlayer kind={runKind} daily={document} openAtPlayer={animationFirst} />
      </Suspense>}
    </div>

    {!traceFirst && table}
    {animationFirst && description}

    {!document ? <div role={error ? 'alert' : 'status'} className="space-y-2 text-sm text-gray-400 light:text-gray-600">
      <p>{error ?? 'Loading saved solutions…'}</p>
      {error && <button type="button" className={textLink} onClick={() => setAttempt(value => value + 1)}>Retry saved solutions</button>}
    </div> : <>
      {compareSolutions ? <SolutionComparison solutions={document.solutions.slice(0, 2)} memoizedDfs={document.solutions[2]} />
        : document.solutions.map((solution, solutionIndex) => <StudySolution key={solution.title} solution={solution} index={solutionIndex} />)}

      <section aria-label="Solution comparison" className="space-y-3 border-t border-gray-800 pt-5 light:border-gray-200">
        <h2 className="text-lg font-semibold text-white light:text-gray-900">Compared with the existing app solution</h2>
        <p className="text-sm leading-relaxed text-gray-300 light:text-gray-700">{document.comparison.summary}</p>
        <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-gray-400 light:text-gray-600">
          {document.comparison.details.map(detail => <li key={detail}>{detail}</li>)}
        </ul>
        <Link to={`/problem/${id}`} className={`${textLink} inline-block py-2`}>View existing app solution</Link>
      </section>
    </>}

    <nav aria-label="Adjacent daily questions" className="flex justify-between gap-4 border-t border-gray-800 pt-4 light:border-gray-200">
      {previous ? <Link className={`${textLink} py-2`} to={`/problem/${previous.problemId}?daily=${previous.date}`}>← Previous question</Link> : <span />}
      {next && <Link className={`${textLink} py-2 text-right`} to={`/problem/${next.problemId}?daily=${next.date}`}>Next question →</Link>}
    </nav>
  </div>;
}
