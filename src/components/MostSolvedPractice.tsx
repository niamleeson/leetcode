import { lazy, useEffect, useState } from 'react';
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom';
import { coursePath, drillUrl, listUrl, loadChapter, problems, problemUrl, skills, snapshotDate,
  startUrl, targetLabel, topicOf, topics, unitUrl, type Chapter, type Target } from '../data/most-solved';
import { rankedChapter } from '../data/most-solved/chapter-routing';
import PracticeNavigation from './PracticeNavigation';

const AlgoPracticeLesson = lazy(() => import('./AlgoPracticeLesson'));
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

function Preparation({ p, chapter, source }: { p: Target; chapter: Chapter; source?: string }) {
  const [params] = useSearchParams();
  const unit = chapter.units[p.id];
  const review = params.has('review');
  const first = unit.fresh[0];
  const pos = problems.indexOf(p);
  const prevTarget = problems[pos - 1];
  const back = { title: 'Study path', url: listUrl(p.id) };
  const previousProblem = prevTarget && { title: targetLabel(prevTarget), url: problemUrl(prevTarget.id) };
  const decision = { title: 'Practice the decision for #' + p.id, url: unitUrl(p.id) };
  const drill = (s: string, reviewing = false) => ({ title: chapter.titles[s], url: drillUrl(p.id, s) + (reviewing ? '?review=1' : '') });
  if (source) {
    if (!unit.warmups.includes(source)) return <p>Unknown coding lesson. <Link className={link} to={decision.url}>Preparation for #{p.id}</Link></p>;
    const reviewing = review || !unit.fresh.includes(source);
    const steps = reviewing ? unit.warmups : unit.fresh;
    const n = steps.indexOf(source);
    return <AlgoPracticeLesson key={p.id + '/' + source} step={{ source, slug: source, title: chapter.titles[source], number: 'Coding lesson ' + (n + 1) + ' of ' + steps.length }}
      chapter={'Prepare for ' + targetLabel(p)} backLabel={'Preparation for #' + p.id} backUrl={decision.url}
      previous={n > 0 ? drill(steps[n - 1], reviewing) : reviewing ? decision : previousProblem}
      next={n < steps.length - 1 ? drill(steps[n + 1], reviewing) : decision}/>;
  }
  return <div className="mx-auto max-w-3xl space-y-6">
    <Link className={link + ' text-sm'} to={back.url}>← Top 1,000 study path</Link>
    <header className="space-y-2"><h1 className="text-2xl font-bold">Prepare for {targetLabel(p)}</h1>
      <p className={muted}>Problem {format(pos + 1)} of 1,000 · {p.difficulty} · Rank {format(p.rank)} by accepted submissions ({format(p.accepted)})</p>
      <p className={muted}>{p.skills.map(s => skills[s]).join(' · ')}</p></header>
    {unit.earlier.length > 0 && <section className="space-y-1"><h2 className="text-lg font-semibold">Earlier problems this builds on</h2>
      <ul>{unit.earlier.map(id => <li key={id}><Link className={link + ' inline-block py-1'} to={unitUrl(id)}>{targetLabel(problems.find(t => t.id === id)!)}</Link></li>)}</ul></section>}
    <section className="space-y-2"><h2 className="text-lg font-semibold">Coding lessons</h2>
      <ol className="list-decimal space-y-1 pl-6">{unit.warmups.map(s => <li key={s}>
        <Link className={link + ' inline-block py-1'} to={drill(s, !unit.fresh.includes(s)).url}>{chapter.titles[s]}</Link>
        {!unit.fresh.includes(s) && <span className={muted + ' ml-2'}>Review</span>}</li>)}</ol></section>
    <section aria-label="Practice the decision" className="space-y-2">
      <h2 className="text-lg font-semibold">Practice the decision</h2><p>{unit.question}</p>
      <details open key={p.id} className="rounded-lg border border-gray-800 p-3 light:border-gray-200">
        <summary className="cursor-pointer font-medium">Solution</summary><p className="mt-2">{unit.answer}</p></details>
    </section>
    <PracticeNavigation backUrl={back.url} previous={first ? drill(unit.fresh[unit.fresh.length - 1]) : previousProblem}
      next={{ title: 'Solve ' + targetLabel(p), url: problemUrl(p.id) }}/>
  </div>;
}

export default function MostSolvedPractice() {
  const { target, source } = useParams();
  const p = problems.find(item => String(item.id) === target);
  const published = p && rankedChapter(p.id);
  const topic = p && !published ? topicOf(p) : undefined;
  const [loaded, setLoaded] = useState<{ topic: string; chapter: Chapter }>();
  const [failed, setFailed] = useState('');
  const [attempt, retry] = useState(0);
  useEffect(() => { if (target) window.scrollTo(0, 0); }, [target, source]);
  useEffect(() => {
    if (!topic) return;
    let active = true;
    setFailed('');
    loadChapter(topic).then(chapter => { if (active) setLoaded({ topic, chapter }); })
      .catch(() => { if (active) setFailed(topic); });
    return () => { active = false; };
  }, [topic, attempt]);
  if (!target) return <Directory/>;
  if (published) return <Navigate replace to={source ? published.url + '&lesson=' + encodeURIComponent(source) : published.problem}/>;
  if (!p || !topic) return <p>Problem outside this study path. <Link to={coursePath} className={link}>All 1,000 problems</Link></p>;
  if (failed === topic) return <p role="alert">Preparation could not load. <button type="button" className={link} onClick={() => retry(n => n + 1)}>Retry</button></p>;
  if (loaded?.topic !== topic) return <p role="status">Loading preparation…</p>;
  return <Preparation p={p} source={source} chapter={loaded.chapter}/>;
}
