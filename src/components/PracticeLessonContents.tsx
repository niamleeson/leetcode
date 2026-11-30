import { useEffect, useState } from 'react';
import type { LessonStep } from '../data/algo-practice';
import { loadLesson, originalStep } from '../data/algo-practice/lesson';
import type { PracticeDocument } from '../data/dp-practice';
import CatalogProblemContent, { RichText } from './CatalogProblemContent';
import SolutionComparison from './SolutionComparison';
import StudySolution from './StudySolution';

export default function PracticeLessonContents({ step }: { step: LessonStep }) {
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
  return <>
    {step.problemId && <CatalogProblemContent id={step.problemId} descriptionOnly />}
    {old?.daily && <CatalogProblemContent id={old.daily.id} descriptionOnly />}
    {lesson ? <>
      {!step.problemId && lesson.descriptionMarkdown && <section aria-label="Problem description" className="problem-template-description space-y-3">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-500">Problem</h2><RichText text={lesson.descriptionMarkdown}/></section>}
      {lesson.compareSolutions ? <SolutionComparison solutions={lesson.solutions.slice(0, 2)} memoizedDfs={lesson.solutions[2]} /> :
        lesson.solutions.map((s, i) => <StudySolution key={s.title} label="Solution" solution={s} index={i}/>)}
    </> : failed ? <p role="alert">This lesson could not load. <button className="text-sm text-blue-400 hover:underline light:text-blue-700" onClick={() => retry(value => value + 1)}>Retry</button></p> :
      <p role="status" className="text-sm text-gray-400">Loading solution…</p>}
  </>;
}
