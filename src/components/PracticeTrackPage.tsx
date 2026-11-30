import { lazy, useEffect, useState } from 'react';
import { Link, Navigate, useSearchParams } from 'react-router-dom';
import { loadTrack, stepUrl, locateStep, trackUrl as pathForTrack, type Track, type TrackSummary } from '../data/algo-practice';

import PracticeDecision from './PracticeDecision';

const AlgoPracticeLesson = lazy(() => import('./AlgoPracticeLesson'));
const linkStyle = 'text-sm text-blue-400 hover:underline light:text-blue-700';
const rowStyle = 'flex min-h-12 items-baseline gap-3 rounded-lg border border-gray-800 bg-gray-900 px-4 py-3 hover:border-blue-500 light:border-gray-200 light:bg-white light:hover:border-blue-500';

export default function PracticeTrackPage({ track, slug, legacyLesson, home, backLabel }: { track: TrackSummary; slug?: string; legacyLesson?: string; home: string; backLabel: string }) {
  const [data, setData] = useState<Track>();
  const [error, setError] = useState(false);
  const [attempt, retry] = useState(0);
  const [params, setParams] = useSearchParams();
  useEffect(() => {
    let active = true;
    setError(false);
    loadTrack(track.slug).then(result => { if (active) setData(result); })
      .catch(() => { if (active) setError(true); });
    return () => { active = false; };
  }, [track.slug, attempt]);
  useEffect(() => { window.scrollTo(0, 0); }, [slug, params]);
  if (error) return <p role="alert">This track could not load. <button className={linkStyle} onClick={() => retry(value => value + 1)}>Retry</button></p>;
  if (!data) return <p role="status">Loading lesson list…</p>;
  const trackUrl = pathForTrack(track.slug);
  if (legacyLesson) {
    const step = data.chapters.flatMap(ch => ch.steps).find(s => s.source === legacyLesson);
    return <Navigate replace to={step ? stepUrl(track.slug, step) : trackUrl + (params.has('chapter') ? '?chapter=' + params.get('chapter') : '')}/>;
  }
  if (slug) {
    const position = locateStep(data, track.slug, slug);
    if (!position) return <div><h1>Practice lesson unavailable</h1><Link className={linkStyle} to={trackUrl}>See the lesson list</Link></div>;
    if (position.step.problemId) return <Navigate replace to={stepUrl(track.slug, position.step)} />;
    return <AlgoPracticeLesson key={slug} {...position} backLabel={track.title}/>;
  }
  const requested = Number(params.get('chapter') || 1);
  const index = Number.isInteger(requested) && requested >= 1 && requested <= data.chapters.length ? requested - 1 : 0;
  const chapter = data.chapters[index];
  return <div className="mx-auto max-w-3xl space-y-5">
    <Link className={linkStyle} to={home}>← {backLabel}</Link>
    <header><h1 className="text-2xl font-bold text-white light:text-gray-900">{track.title}</h1>
      <p className="mt-2 text-sm text-gray-400 light:text-gray-600">{track.focus}</p></header>
    <div>
      <label className="mb-2 block text-sm text-gray-400 light:text-gray-600" htmlFor="practice-chapter">Chapter</label>
      <select id="practice-chapter" className="w-full rounded-lg border border-gray-700 bg-gray-900 p-3 text-sm text-gray-100 light:border-gray-300 light:bg-white light:text-gray-900"
        value={index + 1} onChange={event => setParams({ chapter: event.target.value })}>
        {data.chapters.map((ch, i) => <option key={ch.title} value={i + 1}>{i + 1}. {ch.title}</option>)}
      </select>
    </div>
    <p className="text-sm text-gray-300 light:text-gray-700">{chapter.bridge}</p>
    <ol className="space-y-2" aria-label="Practice problems in learning order">
      {chapter.steps.map(step => <li key={step.slug}>
        {step.preparation && <PracticeDecision preparation={step.preparation} />}
        <Link className={rowStyle} to={stepUrl(track.slug, step)}>
        <span className="min-w-8 text-right font-mono text-xs text-gray-400 light:text-gray-600">{step.number}</span>
        <span className="text-sm font-medium text-white light:text-gray-900">{step.title}</span>
      </Link></li>)}
    </ol>
    <nav aria-label="Adjacent chapters" className="flex justify-between gap-4 border-t border-gray-800 py-4 light:border-gray-200">
      {index > 0 ? <Link className={linkStyle} to={trackUrl + '?chapter=' + index}>← Previous chapter</Link> : <span />}
      {index + 1 < data.chapters.length && <Link className={linkStyle} to={trackUrl + '?chapter=' + (index + 2)}>Next chapter →</Link>}
    </nav>
  </div>;
}
