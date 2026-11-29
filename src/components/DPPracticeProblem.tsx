import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { practiceSteps, loadPracticeStep, type PracticeDocument } from '../data/dp-practice';
import CatalogProblemContent, { RichText } from './CatalogProblemContent';
import SolutionComparison from './SolutionComparison';
import StudySolution from './StudySolution';

const linkStyle = 'text-sm text-blue-400 hover:underline light:text-blue-700';
const lessonUrl = (slug: string) => `/dp-practice/${slug}`;

export default function DPPracticeProblem({ index }: { index: number }) {
  const step = practiceSteps[index];
  const [document, setDocument] = useState<PracticeDocument>();
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let active = true;
    setFailed(false);
    loadPracticeStep(step).then(data => { if (active) setDocument(data); })
      .catch(() => { if (active) setFailed(true); });
    return () => { active = false; };
  }, [step, attempt]);

  const original = step.original ?? (step.daily ? `/problem/${step.daily.id}?daily=${step.daily.date}` : step.knapsack ? `/daily?practice=${step.slug}` : undefined);
  const previous = practiceSteps[index - 1];
  const next = practiceSteps[index + 1];
  return <div className="space-y-6">
    <div className="flex items-baseline justify-between gap-3">
      <Link className={linkStyle} to="/dp-practice">← DP Practice</Link>
      <span className="text-sm text-gray-400 light:text-gray-600">Problem {index + 1} of {practiceSteps.length}</span>
    </div>
    <header className="space-y-2">
      <h1 className="text-2xl font-bold text-white light:text-gray-900">{step.title}</h1>
      {original && <Link className={linkStyle} to={original}>{step.daily ? 'Open daily question' : step.knapsack ? 'Open knapsack practice' : 'Open LeetCode problem in All Problems'}</Link>}
    </header>
    {step.daily && <CatalogProblemContent id={step.daily.id} descriptionOnly />}
    {document ? <>
      {document.descriptionMarkdown && <section aria-label="Problem description" className="problem-template-description space-y-3">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-500">Problem</h2>
        <RichText text={document.descriptionMarkdown}/>
      </section>}
      {document.compareSolutions ? <SolutionComparison solutions={document.solutions.slice(0, 2)} memoizedDfs={document.solutions[2]} />
        : document.solutions.map((solution, index) => <StudySolution key={solution.title} label="Solution" solution={solution} index={index}/>)}
    </> : failed ? <div role="alert" className="space-y-2 text-sm text-gray-400">This solution could not be loaded. <button type="button" className={linkStyle} onClick={() => setAttempt(value => value + 1)}>Retry</button></div>
      : <p role="status" className="text-sm text-gray-400">Loading solution…</p>}
    <nav aria-label="Adjacent DP practice problems" className="flex justify-between gap-4 border-t border-gray-800 pt-4 light:border-gray-200">
      {previous ? <Link className={`${linkStyle} py-2`} to={lessonUrl(previous.slug)}>← {previous.title}</Link> : <span />}
      {next ? <Link className={`${linkStyle} py-2 text-right`} to={lessonUrl(next.slug)}>{next.title} →</Link>
        : <Link className={`${linkStyle} py-2 text-right`} to="/dp-practice">All DP practice problems →</Link>}
    </nav>
  </div>;
}
