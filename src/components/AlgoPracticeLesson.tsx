import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { LessonStep } from '../data/algo-practice';
import { loadLesson, originalStep } from '../data/algo-practice/lesson';
import type { PracticeDocument } from '../data/dp-practice';
import CatalogProblemContent, { RichText } from './CatalogProblemContent';
import SolutionComparison from './SolutionComparison';
import StudySolution from './StudySolution';

const linkStyle = 'text-sm text-blue-400 hover:underline light:text-blue-700';
interface LessonLink { title: string; url: string }
interface Props {
  step: LessonStep; chapter: string; backUrl: string; backLabel: string;
  previous?: LessonLink; next?: LessonLink;
}

export default function AlgoPracticeLesson({ step, chapter, backUrl, backLabel, previous, next }: Props) {
  const [lesson, setLesson] = useState<PracticeDocument>();
  const [failed, setFailed] = useState(false);
  const [attempt, retry] = useState(0);
  useEffect(() => {
    let active = true;
    setFailed(false);
    loadLesson(step).then(data => { if (active) setLesson(data); })
      .catch(() => { if (active) setFailed(true); });
    return () => { active = false; };
  }, [step, attempt]);
  const old = originalStep(step.legacy);
  const original = old?.original ?? (old?.daily ? '/problem/' + old.daily.id + '?daily=' + old.daily.date : old?.knapsack ? '/daily?practice=' + old.slug : undefined);
  return <div className="space-y-6">
    <div className="flex flex-wrap items-baseline justify-between gap-2">
      <Link className={linkStyle} to={backUrl}>← {backLabel}</Link>
      <span className="text-xs text-gray-400 light:text-gray-600">{chapter} · {step.number}</span>
    </div>
    <header><h1 className="text-2xl font-bold text-white light:text-gray-900">{step.title}</h1>
      {original && <Link to={original} className={linkStyle}>Open original problem</Link>}</header>
    {old?.daily && <CatalogProblemContent id={old.daily.id} descriptionOnly />}
    {lesson ? <>
      {lesson.descriptionMarkdown && <section aria-label="Problem description" className="problem-template-description space-y-3">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-500">Problem</h2><RichText text={lesson.descriptionMarkdown}/></section>}
      {lesson.compareSolutions ? <SolutionComparison solutions={lesson.solutions.slice(0, 2)} memoizedDfs={lesson.solutions[2]} /> :
        lesson.solutions.map((s, i) => <StudySolution key={s.title} label="Solution" solution={s} index={i}/>)}
    </> : failed ? <p role="alert">This lesson could not load. <button className={linkStyle} onClick={() => retry(value => value + 1)}>Retry</button></p> :
      <p role="status" className="text-sm text-gray-400">Loading solution…</p>}
    <nav aria-label="Adjacent practice lessons" className="flex justify-between gap-4 border-t border-gray-800 pt-4 light:border-gray-200">
      {previous ? <Link className={linkStyle} to={previous.url}>← {previous.title}</Link> : <span />}
      {next ? <Link className={linkStyle + ' text-right'} to={next.url}>{next.title} →</Link> : <Link className={linkStyle} to={backUrl}>All lessons →</Link>}
    </nav>
  </div>;
}
