import { lazy, useEffect, useState } from 'react';
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom';
import { loadTrack, tracks, type Track, type LessonStep, type TrackSummary } from '../data/algo-practice';
const AlgoPracticeLesson = lazy(() => import('./AlgoPracticeLesson'));

const home = '/algo-practice';
const linkStyle = 'text-sm text-blue-400 hover:underline light:text-blue-700';
const rowStyle = 'flex min-h-12 items-baseline gap-3 rounded-lg border border-gray-800 bg-gray-900 px-4 py-3 hover:border-blue-500 light:border-gray-200 light:bg-white light:hover:border-blue-500';

export function stepUrl(track: string, step: LessonStep) {
  return step.problemId ? '/problem/' + step.problemId + '?algo=' + track : home + '/' + track + '/' + step.slug;
}

export function LegacyDPPractice() {
  const { slug } = useParams();
  return <Navigate replace to={home + '/dynamic-programming' + (slug ? '/' + slug : '')} />;
}

function TrackPage({ track, slug }: { track: TrackSummary; slug?: string }) {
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
  if (error) return <p role="alert">This track could not load. <button className={linkStyle} onClick={() => retry(value => value + 1)}>Retry</button></p>;
  if (!data) return <p role="status">Loading lesson list…</p>;
  const trackUrl = home + '/' + track.slug;
  if (slug) {
    const chapterIndex = data.chapters.findIndex(ch => ch.steps.some(s => s.slug === slug));
    if (chapterIndex < 0) return <div><h1>Practice lesson unavailable</h1><Link className={linkStyle} to={trackUrl}>See the lesson list</Link></div>;
    const chapter = data.chapters[chapterIndex];
    const all = data.chapters.flatMap(ch => ch.steps);
    const index = all.findIndex(s => s.slug === slug);
    if (all[index].problemId) return <Navigate replace to={stepUrl(track.slug, all[index])} />;
    return <AlgoPracticeLesson key={slug} step={all[index]} chapter={chapter.title} backLabel={track.title}
      backUrl={trackUrl + '?chapter=' + (chapterIndex + 1)}
      previous={all[index - 1] && { title: all[index - 1].title, url: stepUrl(track.slug, all[index - 1]) }}
      next={all[index + 1] && { title: all[index + 1].title, url: stepUrl(track.slug, all[index + 1]) }} />;
  }
  const requested = Number(params.get('chapter') || 1);
  const index = Number.isInteger(requested) && requested >= 1 && requested <= data.chapters.length ? requested - 1 : 0;
  const chapter = data.chapters[index];
  return <div className="mx-auto max-w-3xl space-y-5">
    <Link className={linkStyle} to={home}>← Algo Practice</Link>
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
      {chapter.steps.map(step => <li key={step.slug}><Link className={rowStyle} to={stepUrl(track.slug, step)}>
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

export default function AlgoPractice() {
  const { topic, slug } = useParams();
  useEffect(() => { window.scrollTo(0, 0); }, [topic, slug]);
  if (topic) {
    const track = tracks.find(t => t.slug === topic);
    return track ? <TrackPage key={topic} track={track} slug={slug}/> : <div><h1>Practice track unavailable</h1><Link to={home} className={linkStyle}>All tracks</Link></div>;
  }
  return <div className="mx-auto max-w-3xl space-y-5">
    <h1 className="text-2xl font-bold text-white light:text-gray-900">Algo Practice</h1>
    <ul aria-label="Algorithm practice tracks" className="grid gap-3 sm:grid-cols-2">{tracks.map(track => <li key={track.slug}>
      <Link className={rowStyle + ' h-full flex-col gap-1'} to={home + '/' + track.slug}>
        <h2 className="font-semibold text-white light:text-gray-900">{track.title}</h2>
        <span className="text-xs text-gray-400 light:text-gray-600">{track.lessons} lessons{track.challenges > 0 ? ' · ' + track.challenges + ' NeetCode problems' : ''}</span>
        <p className="text-sm text-gray-300 light:text-gray-700">{track.focus}</p>
      </Link>
    </li>)}</ul>
  </div>;
}
