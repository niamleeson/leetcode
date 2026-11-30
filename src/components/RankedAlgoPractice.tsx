import { useEffect } from 'react';
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom';
import { findPracticeTrack, rankedHome, rankedTopics, rankedTrackKey, trackUrl } from '../data/algo-practice';
import PracticeTrackPage from './PracticeTrackPage';

const row = 'flex min-h-12 h-full flex-col gap-1 rounded-lg border border-gray-800 bg-gray-900 px-4 py-3 hover:border-blue-500 light:border-gray-200 light:bg-white';

export default function RankedAlgoPractice() {
  const { topic, slug } = useParams();
  const [params] = useSearchParams();
  useEffect(() => { window.scrollTo(0, 0); }, [topic, slug]);
  if (topic) {
    const entry = rankedTopics.find(t => t.slug === topic);
    if (!entry) return <Navigate replace to={rankedHome}/>;
    const track = findPracticeTrack(rankedTrackKey(topic));
    if (!track) return <Navigate replace to={rankedHome + '/top-1000?topic=' + topic}/>;
    return <PracticeTrackPage key={track.slug} track={track} slug={slug}
      legacyLesson={params.get('lesson') ?? undefined} home={rankedHome} backLabel="Algo Practice"/>;
  }
  return <div className="mx-auto max-w-3xl space-y-5">
    <h1 className="text-2xl font-bold">Algo Practice</h1>
    <ul aria-label="Algorithm practice tracks" className="grid gap-3 sm:grid-cols-2">{rankedTopics.map(t => <li key={t.slug}>
      <Link className={row} to={trackUrl(rankedTrackKey(t.slug))}>
        <h2 className="font-semibold text-white light:text-gray-900">{t.title}</h2>
        <span className="text-xs text-gray-400 light:text-gray-600">
          {t.chapters > 0 && t.chapters + ' chapters · '}{t.lessons > 0 && t.lessons + ' lessons · '}{t.challenges} LeetCode {t.challenges === 1 ? 'problem' : 'problems'}
        </span>
        {t.focus && <p className="text-sm text-gray-300 light:text-gray-700">{t.focus}</p>}
      </Link></li>)}</ul>
    <Link className="inline-block py-2 text-sm text-blue-400 hover:underline light:text-blue-700" to={rankedHome + '/top-1000'}>Search all 1,000 problems →</Link>
  </div>;
}
