import { type ReactNode, useEffect, useState } from 'react';
import type { LessonStep } from '../data/algo-practice';
import { loadLesson, originalStep } from '../data/algo-practice/lesson';
import type { PracticeDocument } from '../data/dp-practice';
import CatalogProblemContent, { RichText } from './CatalogProblemContent';
import SolutionComparison from './SolutionComparison';
import StudySolution from './StudySolution';
import { useLocalStorage } from '../hooks/useLocalStorage';

function DesignCheck({ check, children }: { check: NonNullable<PracticeDocument['designCheck']>; children: ReactNode }) {
  const [draft, setDraft] = useLocalStorage('practice-design:' + check.question, '');
  return <section aria-label="Design it first" className="min-w-0 space-y-3">
    <h2 className="text-xs font-semibold uppercase tracking-wider text-cyan-400 light:text-cyan-700">Design it first</h2>
    <p className="text-sm leading-relaxed">{check.question}</p>
    <label className="block space-y-2 text-sm">
      <span>Your reasoning or pseudocode</span>
      <textarea rows={4} value={draft} onChange={event => setDraft(event.target.value)}
        className="block w-full rounded-md border border-gray-700 bg-gray-950 p-3 leading-relaxed text-gray-100 light:border-gray-300 light:bg-white light:text-gray-900" />
    </label>
    <details className="space-y-4">
      <summary className="w-fit cursor-pointer py-2 text-sm font-medium text-blue-400 hover:underline light:text-blue-700">Compare with the worked solution</summary>
      <p className="border-l-2 border-cyan-600 pl-3 text-sm leading-relaxed">{check.answer}</p>
      {children}
    </details>
  </section>;
}

export default function PracticeLessonContents({ step, loadDocument, children }: {
  step: LessonStep; loadDocument?: () => Promise<PracticeDocument>; children?: ReactNode;
}) {
  const [lesson, setLesson] = useState<PracticeDocument>();
  const [failed, setFailed] = useState(false);
  const [attempt, retry] = useState(0);
  useEffect(() => {
    let active = true;
    setFailed(false);
    (loadDocument ? loadDocument() : loadLesson(step)).then(data => { if (active) setLesson(data); })
      .catch(() => { if (active) setFailed(true); });
    return () => { active = false; };
  }, [step, loadDocument, attempt]);
  const old = originalStep(step.legacy);
  const solutions = lesson?.compareSolutions ? <SolutionComparison solutions={lesson.solutions.slice(0, 2)} memoizedDfs={lesson.solutions[2]} /> :
    lesson?.solutions.map((s, i) => <StudySolution key={s.title} label="Solution" solution={s} index={i}/>);
  return <>
    {step.problemId && <CatalogProblemContent id={step.problemId} descriptionOnly />}
    {old?.daily && <CatalogProblemContent id={old.daily.id} descriptionOnly />}
    {lesson ? <>
      {!step.problemId && lesson.descriptionMarkdown && <section aria-label="Problem description" className="problem-template-description space-y-3">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-500">Problem</h2><RichText text={lesson.descriptionMarkdown}/></section>}
      {lesson.designCheck ? <DesignCheck check={lesson.designCheck}>{solutions}</DesignCheck> : solutions}
      {children}
    </> : failed ? <p role="alert">This lesson could not load. <button className="text-sm text-blue-400 hover:underline light:text-blue-700" onClick={() => retry(value => value + 1)}>Retry</button></p> :
      <p role="status" className="text-sm text-gray-400">Loading solution…</p>}
  </>;
}
