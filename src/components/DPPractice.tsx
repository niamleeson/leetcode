import { lazy, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { practiceSteps } from '../data/dp-practice';

const DPPracticeProblem = lazy(() => import('./DPPracticeProblem'));
const linkStyle = 'text-sm text-blue-400 hover:underline light:text-blue-700';
const lessonUrl = (slug: string) => `/dp-practice/${slug}`;

function PracticeIndex() {
  return <div className="max-w-3xl space-y-5">
    <header>
      <h1 className="text-2xl font-bold text-white light:text-gray-900">Dynamic Programming Practice</h1>
      <p className="mt-1 text-sm text-gray-400 light:text-gray-600">{practiceSteps.length} problems, from a single recursive call to knapsack with rewards.</p>
    </header>
    <ol aria-label="Practice problems in learning order" className="space-y-2">
      {practiceSteps.map((step, i) => <li key={step.slug}>
        <Link to={lessonUrl(step.slug)} className="flex items-baseline gap-4 rounded-lg border border-gray-800 bg-gray-900 p-4 hover:border-gray-700 light:border-gray-200 light:bg-white light:hover:border-gray-400">
          <span aria-hidden="true" className="w-5 shrink-0 text-right font-mono text-sm text-gray-500">{i + 1}</span>
          <div>
            <h2 className="font-medium text-gray-200 light:text-gray-800">{step.title}</h2>
            <p className="mt-1 text-sm text-gray-400 light:text-gray-600">{step.focus}</p>
          </div>
        </Link>
      </li>)}
    </ol>
  </div>;
}

export default function DPPractice() {
  const { slug } = useParams();
  useEffect(() => { window.scrollTo(0, 0); }, [slug]);
  if (!slug) return <PracticeIndex />;
  const index = practiceSteps.findIndex(step => step.slug === slug);
  if (index < 0) return <div className="space-y-3"><h1 className="text-xl font-bold">Practice problem unavailable</h1><Link className={linkStyle} to="/dp-practice">See all DP practice problems</Link></div>;
  return <DPPracticeProblem key={slug} index={index}/>;
}
