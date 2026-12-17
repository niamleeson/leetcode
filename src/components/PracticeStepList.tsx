import { Link } from 'react-router-dom';
import type { LessonStep } from '../data/algo-practice';
import PracticeDecision from './PracticeDecision';

const rowStyle = 'flex min-h-12 items-baseline gap-3 rounded-lg border border-gray-800 bg-gray-900 px-4 py-3 hover:border-blue-500 light:border-gray-200 light:bg-white light:hover:border-blue-500';

export default function PracticeStepList({ steps, hrefFor }: { steps: LessonStep[]; hrefFor: (step: LessonStep) => string }) {
  return <ol className="space-y-2" aria-label="Practice problems in learning order">
    {steps.map(step => <li key={step.slug}>
      {step.preparation && <PracticeDecision preparation={step.preparation} />}
      <Link className={rowStyle} to={hrefFor(step)}>
        <span className="min-w-8 text-right font-mono text-xs text-gray-400 light:text-gray-600">{step.number}</span>
        <span className="text-sm font-medium text-white light:text-gray-900">{step.title}</span>
      </Link></li>)}
  </ol>;
}
