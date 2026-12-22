import PracticeDecision from './PracticeDecision';
import CopyableBlock from './CopyableBlock';
import { lazy, Suspense, useEffect, useState } from 'react';
import { Link, useParams, useSearchParams, Navigate } from 'react-router-dom';
import { uniqueProblems } from '../data/problems';
import { findDailyQuestion } from '../data/daily-questions';
import { hasSolution } from '../data/solutions/lazy';
import { solutionProse } from '../data/solutions/prose';
import { hasLogicProblem } from '../data/logic';
import { useProblemSolution } from '../hooks/useProblemSolution';
import { ProblemProgress } from '../types';
import { useProgrammingLanguage } from '../hooks/useProgrammingLanguage';
import ProblemSolutionTemplate from './ProblemSolutionTemplate';
import GlossaryHighlighter from './GlossaryHighlighter';
import FollowUpSolution from './FollowUpSolution';
import SolutionComplexity from './SolutionComplexity';
import PracticeNavigation from './PracticeNavigation';
import ExecutionWalkthrough, { hasExecutionWalkthrough } from './walkthroughs/ExecutionWalkthrough';
import { rankedChapter } from '../data/most-solved/chapter-routing';
import { trackUrl, loadTrack, locateStep, findPracticeTrack, type Track } from '../data/algo-practice';

const CatalogProblemContent = lazy(() => import('./CatalogProblemContent'));
const PracticeLessonContents = lazy(() => import('./PracticeLessonContents'));
const MostSolvedProblemNav = lazy(() => import('./MostSolvedProblemNav'));
const DailyTraceSheet = lazy(() => import('./DailyTraceSheet'));
const DailyProblemContent = lazy(() => import('./DailyProblemContent'));

interface ProblemPageProps {
  getProgress: (id: number) => ProblemProgress;
  onRate: (id: number, quality: number) => void;
  onUpdateNotes: (id: number, notes: string) => void;
  onReset: (id: number) => void;
}

const difficultyColors = {
  Easy: 'text-emerald-400 light:text-emerald-700 bg-emerald-400/10 border-emerald-400/20',
  Medium: 'text-yellow-400 light:text-yellow-700 bg-yellow-400/10 border-yellow-400/20',
  Hard: 'text-red-400 light:text-red-700 bg-red-400/10 border-red-400/20',
};

export default function ProblemPage({ getProgress, onReset }: ProblemPageProps) {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const [language, setLanguage] = useProgrammingLanguage();

  const problemId = Number(id);
  const mostSolved = searchParams.get('course') === 'top-1000';
  const topic = searchParams.get('algo');
  const track = findPracticeTrack(topic);
  const published = rankedChapter(problemId);
  const [trackFailed, setTrackFailed] = useState(false);
  const [trackAttempt, retryTrack] = useState(0);
  const [context, setContext] = useState<{ slug: string; course: Track }>();
  useEffect(() => {
    if (!track) return;
    let active = true;
    setTrackFailed(false);
    loadTrack(track.slug).then(course => { if (active) setContext({ slug: track.slug, course }); })
      .catch(() => { if (active) setTrackFailed(true); });
    return () => { active = false; };
  }, [track, trackAttempt]);
  useEffect(() => { if (topic || mostSolved) window.scrollTo(0, 0); }, [topic, mostSolved, problemId]);
  const position = context && context.slug === topic ? locateStep(context.course, topic, problemId) : undefined;
  const waitingForChapter = published && published.key === topic && context?.slug !== topic;
  const dailyQuestion = findDailyQuestion(problemId, searchParams.get('daily'));
  const { solution, error, retry } = useProblemSolution(dailyQuestion || waitingForChapter || position?.step.source ? undefined : problemId);
  const problem = uniqueProblems.find(p => p.id === problemId);
  if (mostSolved && published) return <Navigate replace to={published.problem}/>;
  if (waitingForChapter) return trackFailed ? <p role="alert">The chapter could not load. <button className="text-blue-400 hover:underline" onClick={() => retryTrack(n => n + 1)}>Retry</button></p> : <p role="status">Loading chapter…</p>;
  if (!problem) return <Navigate to="/problems" replace />;

  if (dailyQuestion && searchParams.get('view') === 'trace') {
    return <DailyTraceSheet key={dailyQuestion.date} entry={dailyQuestion} />;
  }

  const progress = getProgress(problem.id);
  const codeLanguage = language === 'javascript' && solution?.jsCode ? 'javascript' : 'python';
  const code = codeLanguage === 'javascript' ? solution?.jsCode : solution?.code;
  const showTrace = (!!track || mostSolved) && hasExecutionWalkthrough(problem.id, undefined, codeLanguage);
  const prose = solutionProse(solution, codeLanguage);

  return (
    <div className={`space-y-6 ${dailyQuestion ? '' : 'max-w-3xl'}`}>
      {track && <Link className="text-sm text-blue-400 hover:underline light:text-blue-700" to={position?.backUrl ?? trackUrl(track.slug)}>← {track.title}</Link>}
      {mostSolved && <Link className="text-sm text-blue-400 hover:underline light:text-blue-700" to={'/algo-practice/top-1000/' + problemId}>← Lessons for #{problemId}</Link>}
      {/* Back + Header */}
      <div className="flex items-start gap-3">
        {!track && !mostSolved && <button
          aria-label="Go back"
          onClick={() => window.history.back()}
          className="text-gray-400 light:text-gray-600 hover:text-white light:hover:text-gray-900 transition-colors mt-1"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>}
        <div className="flex-1">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="text-gray-500 light:text-gray-500 text-sm font-mono">#{problem.id}</span>
            <h1 className="text-2xl font-bold text-white light:text-gray-900">{position?.step.title ?? problem.title}</h1>
            <span className={`text-xs px-2 py-0.5 rounded border ${difficultyColors[problem.difficulty]}`}>
              {problem.difficulty}
            </span>
          </div>
          <div className="flex gap-1.5 flex-wrap mt-2">
            {problem.topics.map(t => (
              <span key={t} className="text-xs px-2 py-1 bg-gray-800 light:bg-gray-100 text-gray-300 light:text-gray-700 rounded-md">{t}</span>
            ))}
          </div>
        </div>
      </div>

      {position?.step.preparation && context && track && <PracticeDecision key={problemId}
        reviewOnly={!position.step.source && !hasSolution(problemId)} preparation={position.step.preparation} course={context.course} topic={track.slug} />}
      {hasLogicProblem(problem.id) && <Link to={`/practice/${problem.id}${track ? "?algo=" + track.slug : ""}`}
        className="inline-flex items-center min-h-11 px-4 py-2 rounded-lg bg-cyan-600 text-white font-medium text-sm">Practice the approach and implementation</Link>}

      {dailyQuestion ? (
        <Suspense fallback={<p role="status" className="text-sm text-gray-400 light:text-gray-600">Loading daily question…</p>}>
          <DailyProblemContent key={dailyQuestion.date} id={problem.id} date={dailyQuestion.date} compareSolutions={dailyQuestion.compareSolutions} />
        </Suspense>
      ) : position?.step.source ? (
        <Suspense fallback={<p role="status">Loading chapter solution…</p>}>
          <PracticeLessonContents key={position.step.slug} step={position.step}/>
        </Suspense>
      ) : solution ? (
        <>
          {/* ── Problem Description ── */}
          <section aria-label="Problem description" className="space-y-3">
            <h2 className="text-xs font-semibold text-gray-500 light:text-gray-500 uppercase tracking-wider">Problem</h2>
            <GlossaryHighlighter text={solution.description} className="text-sm text-gray-300 light:text-gray-700 leading-relaxed whitespace-pre-line" />
            <CopyableBlock text={solution.examples}><pre className="bg-gray-950 light:bg-white border border-gray-800 light:border-gray-200 rounded-md p-3 text-xs text-gray-300 light:text-gray-700 overflow-x-auto whitespace-pre-wrap font-mono">
              {solution.examples}
            </pre></CopyableBlock>
          </section>

          <ProblemSolutionTemplate
            key={problem.id}
            intuition={prose.intuition}
            approach={<GlossaryHighlighter text={prose.approach} className="text-sm text-gray-400 light:text-gray-600 leading-relaxed" />}
            hints={solution.hints}
            code={language === 'javascript' && solution.jsCode ? solution.jsCode : solution.code}
            language={codeLanguage}
            preferredLanguage={language}
            setLanguage={setLanguage}
            solutionTitle={solution.solutionTitle}
            codeNotice={language === 'javascript' && !solution.jsCode && <p className="text-xs text-gray-500 light:text-gray-500 mt-1">JavaScript solution not available, showing Python.</p>}
            codeWalkthrough={showTrace && code ? <ExecutionWalkthrough id={problem.id} code={code} language={codeLanguage} /> : undefined}
            walkthroughText={!showTrace && codeLanguage === 'javascript' ? solution.jsWalkthrough : undefined}
            pseudocode={solution.englishPseudocode?.[language === 'javascript' && solution.jsCode ? 'javascript' : 'python']}
            explanation={<GlossaryHighlighter text={prose.explanation} className="text-sm text-gray-400 light:text-gray-600 leading-relaxed whitespace-pre-line" />}
            complexity={<SolutionComplexity solution={solution} language={codeLanguage} />}
          />
          {solution.followUp && <FollowUpSolution solution={solution.followUp} language={language} problemId={solution.id} />}
        </>
      ) : hasSolution(problem.id) ? (
        <div className="text-sm text-gray-500 light:text-gray-500">
          <p role="status">{error ? 'The solution could not load.' : 'Loading solution…'}</p>
          {error && <button type="button" onClick={retry} className="mt-2 text-blue-400 light:text-blue-700 hover:underline">Retry solution</button>}
        </div>
      ) : (
        <Suspense fallback={<p role="status" className="text-sm text-gray-400 light:text-gray-600">Loading problem…</p>}>
          <CatalogProblemContent key={problem.id} id={problem.id} ranked={published?.key === topic && position?.step.preparation
            ? { topic: published.key.slice('ranked-'.length), preparation: position.step.preparation } : undefined}/>
        </Suspense>
      )}

      {/* ── Actions ── */}
      <div className="flex gap-2 pb-8">
        <a
          href={problem.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs bg-gray-700 light:bg-gray-200 hover:bg-gray-600 light:hover:bg-gray-300 text-gray-200 light:text-gray-800 px-3 py-1.5 rounded-md transition-colors"
        >
          Open on LeetCode
        </a>
        {progress.status !== 'unseen' && (
          <button
            onClick={() => onReset(problem.id)}
            className="text-xs bg-gray-800 light:bg-gray-100 hover:bg-red-900/50 light:hover:bg-red-50 text-gray-400 light:text-gray-600 hover:text-red-400 light:hover:text-red-700 px-3 py-1.5 rounded-md transition-colors ml-auto"
          >
            Reset Progress
          </button>
        )}
      </div>
      {mostSolved && <Suspense fallback={null}><MostSolvedProblemNav id={problemId}/></Suspense>}
      {position && <PracticeNavigation {...position} />}
    </div>
  );
}
