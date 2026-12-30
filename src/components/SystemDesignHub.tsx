import { lazy, Suspense } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import SystemDesignLibrary from './SystemDesignLibrary';
import { systemDesignArticles } from '../data/system-design-articles';

const Notebook = lazy(() => import('./SystemDesignNotebook'));
const PracticeReference = lazy(() => import('./SystemDesignReference'));

export default function SystemDesignHub() {
  const { slug } = useParams();
  const [params] = useSearchParams();
  if (slug === 'notebook') return <Notebook />;
  const practice = !slug && params.get('view') === 'practice';
  const tabClass = (active: boolean) => `px-1.5 sm:px-3 py-2 border-b-2 text-[13px] sm:text-sm transition-colors ${active
    ? 'border-blue-400 text-blue-300 light:border-blue-600 light:text-blue-700'
    : 'border-transparent text-gray-400 hover:text-white light:text-gray-600 light:hover:text-gray-900'}`;

  return (
    <div className="space-y-6">
      <header className="space-y-3">
        <h1 className="text-2xl font-bold text-white light:text-gray-900">System Design</h1>
        <nav aria-label="System Design sections" className="flex flex-wrap gap-x-1 sm:gap-x-3 border-b border-gray-800 light:border-gray-200">
          <Link to="/system-design" aria-current={!practice ? 'page' : undefined} className={tabClass(!practice)}>Articles<span className="hidden sm:inline"> · {systemDesignArticles.length}</span></Link>
          <Link to="/system-design/notebook" className={tabClass(false)}>Notebook</Link>
          <Link to="/system-design?view=practice" aria-current={practice ? 'page' : undefined} className={tabClass(practice)}>Practice reference<span className="hidden sm:inline"> · 30</span></Link>
        </nav>
      </header>
      {practice
        ? <Suspense fallback={<p role="status" className="text-gray-400 light:text-gray-600">Loading practice reference…</p>}><PracticeReference /></Suspense>
        : <SystemDesignLibrary />}
    </div>
  );
}
