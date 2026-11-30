import { useEffect } from 'react';
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom';
import { coursePath, problems, skills, snapshotDate, startUrl, targetLabel, topicOf, topics, unitUrl, type Target } from '../data/most-solved';
import { rankedChapter } from '../data/most-solved/chapter-routing';

const link = 'text-blue-400 hover:underline light:text-blue-700';
const muted = 'text-sm text-gray-400 light:text-gray-600';
const control = 'min-h-11 max-w-full rounded border border-gray-700 bg-gray-900 px-3 light:border-gray-300 light:bg-white';
const format = (n: number) => n.toLocaleString('en-US');

function Directory() {
  const [params, setParams] = useSearchParams();
  const query = params.get('q') ?? '';
  const pattern = params.get('pattern') ?? '';
  const topic = params.get('topic') ?? '';
  const at = params.get('at');
  useEffect(() => {
    if (at) document.getElementById('study-target-' + at)?.scrollIntoView({ block: 'center' });
    else window.scrollTo(0, 0);
  }, [at]);
  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    next.delete('at');
    if (key === 'topic') next.delete('pattern');
    if (value) next.set(key, value); else next.delete(key);
    setParams(next, { replace: true, preventScrollReset: true });
  };
  const needle = query.replace(/^#/, '').trim().toLowerCase();
  const filtered = problems.filter(p => (!topic || topicOf(p) === topic) && (!pattern || p.skills.includes(pattern)) &&
    (!needle || (/^\d+$/.test(needle) ? String(p.id) === needle :
      [p.title, ...p.skills.map(s => skills[s])].some(s => s.toLowerCase().includes(needle)))));
  const groups: { name: string; rows: Target[] }[] = [];
  for (const p of filtered) {
    const name = p.difficulty + ' · ' + topics[topicOf(p)];
    const last = groups[groups.length - 1];
    if (last?.name === name) last.rows.push(p);
    else groups.push({ name, rows: [p] });
  }
  return <div className="mx-auto max-w-3xl space-y-6">
    <Link className={link + ' text-sm'} to="/algo-practice">← Algo Practice</Link>
    <header className="space-y-2"><h1 className="text-2xl font-bold">Top 1,000 LeetCode study path</h1>
      <p className={muted}>Selected by total accepted submissions on LeetCode on {snapshotDate} UTC. Repeat submissions count. Study order starts with Easy problems and builds toward Hard.</p></header>
    <div className="flex flex-wrap items-end gap-3">
      <label className="grid flex-1 gap-1 text-sm">Search all 1,000 problems
        <input type="search" className={control} placeholder="Problem number, title or concept" value={query} onChange={e => update('q', e.target.value)}/></label>
      <label className="grid gap-1 text-sm">Primary topic
        <select className={control} value={topic} onChange={e => update('topic', e.target.value)}>
          <option value="">All topics</option>{Object.entries(topics).map(([key, title]) => <option key={key} value={key}>{title}</option>)}</select></label>
    </div>
    <div className="flex flex-wrap items-center justify-between gap-2">
      <p className={muted} aria-live="polite">{format(filtered.length)} problems{pattern && ' using ' + (skills[pattern] ?? pattern)}
        {pattern && <button type="button" className={link + ' ml-2'} onClick={() => update('pattern', '')}>Clear concept</button>}</p>
      {filtered[0] && <Link className={link} to={startUrl(filtered[0])}>Start with #{filtered[0].id} →</Link>}
    </div>
    {groups.map(({ name, rows }) => <section className="space-y-2" key={rows[0].id}>
      <h2 className="text-lg font-semibold">{name} <span className={muted}>({rows.length})</span></h2>
      <ol className="divide-y divide-gray-800 light:divide-gray-200">{rows.map(p => <li
        key={p.id} id={'study-target-' + p.id} className="flex items-center justify-between gap-3 py-2">
        <div className="min-w-0"><Link className={link + ' font-medium'} to={unitUrl(p.id)}>{targetLabel(p)}</Link>
          <p className={muted}>{p.skills.map(s => skills[s]).join(' · ')}</p></div>
        <span className="shrink-0 text-xs tabular-nums text-gray-400 light:text-gray-600" title={format(p.accepted) + ' accepted submissions'}>Rank {format(p.rank)}</span>
      </li>)}</ol></section>)}
    {!filtered.length && <p className={muted}>No matching problems. <Link className={link} to={coursePath}>Clear filters</Link></p>}
  </div>;
}

export default function MostSolvedPractice() {
  const { target, source } = useParams();
  if (!target) return <Directory/>;
  const chapter = rankedChapter(Number(target));
  if (!chapter) return <p>Problem outside this study path. <Link to={coursePath} className={link}>All 1,000 problems</Link></p>;
  return <Navigate replace to={source ? chapter.url + '&lesson=' + encodeURIComponent(source) : chapter.problem}/>;
}
