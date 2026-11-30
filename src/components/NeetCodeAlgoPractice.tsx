import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { courseHome as home, tracks } from '../data/algo-practice';
import { isRetiredDPTrack, replacementDPPath } from '../data/algo-practice/retired-dp';
import PracticeTrackPage from './PracticeTrackPage';

const linkStyle = 'text-sm text-blue-400 hover:underline light:text-blue-700';
const rowStyle = 'flex min-h-12 items-baseline gap-3 rounded-lg border border-gray-800 bg-gray-900 px-4 py-3 hover:border-blue-500 light:border-gray-200 light:bg-white light:hover:border-blue-500';

export function LegacyDPPractice() {
  const { slug } = useParams();
  return <Navigate replace to={home + '/dynamic-programming' + (slug ? '/' + slug : '')} />;
}

export default function NeetCodeAlgoPractice() {
  const { topic, slug } = useParams();
  useEffect(() => { window.scrollTo(0, 0); }, [topic, slug]);
  if (isRetiredDPTrack(topic)) return <Navigate replace to={replacementDPPath(slug)} />;
  if (topic) {
    const track = tracks.find(t => t.slug === topic);
    return track ? <PracticeTrackPage home={home} backLabel="NeetCode Algo Practice" key={topic} track={track} slug={slug}/> : <div><h1>Practice track unavailable</h1><Link to={home} className={linkStyle}>All tracks</Link></div>;
  }
  return <div className="mx-auto max-w-3xl space-y-5">
    <h1 className="text-2xl font-bold text-white light:text-gray-900">NeetCode Algo Practice</h1>
    <ul aria-label="Algorithm practice tracks" className="grid gap-3 sm:grid-cols-2">{tracks.map(track => <li key={track.slug}>
      <Link className={rowStyle + ' h-full flex-col gap-1'} to={home + '/' + track.slug}>
        <h2 className="font-semibold text-white light:text-gray-900">{track.title}</h2>
        <span className="text-xs text-gray-400 light:text-gray-600">{track.lessons} lessons{track.challenges > 0 ? ' · ' + track.challenges + ' NeetCode problems' : ''}</span>
        <p className="text-sm text-gray-300 light:text-gray-700">{track.focus}</p>
      </Link>
    </li>)}</ul>
  </div>;
}
