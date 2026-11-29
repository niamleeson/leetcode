import { lazy, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { loadPatternTopic, patternHome, patternOverview as overview, patternUrl, type PatternTopic, type RankedPattern } from '../data/pattern-practice';

const AlgoPracticeLesson = lazy(() => import('./AlgoPracticeLesson'));
const link = 'text-sm text-blue-400 hover:underline light:text-blue-700';
const muted = 'text-sm text-gray-400 light:text-gray-600';
const panel = 'rounded-lg border border-gray-800 bg-gray-900 light:border-gray-200 light:bg-white';
const fmt = (n: number) => n.toLocaleString('en-US');

function Method({ topic }: { topic?: PatternTopic }) {
  return <details className={muted}>
    <summary className="cursor-pointer">How the counts work</summary>
    <div className="mt-2 space-y-2">
      {topic && <div>
        {topic.topicTags.length > 0 && <p>This topic includes problems tagged with any of {topic.topicTags.join(', ')}.</p>}
        {topic.catalogLabels.length > 0 && <p>It includes the catalog’s {topic.catalogLabels.join(', ')} collection.</p>}
        {topic.usesApproach && <p>It also includes problems identified by their saved approach.</p>}
        {topic.usesCode && <p>Saved implementation details identify problems in this topic.</p>}
        {topic.reviewedAdditions > 0 && <p>Individual review added {fmt(topic.reviewedAdditions)} more {topic.reviewedAdditions === 1 ? 'problem' : 'problems'} to this topic.</p>}
      </div>}
      <p>We scanned all {fmt(overview.total)} numbered problems in the {overview.date} catalog snapshot. {fmt(overview.tagged)} have official topic tags. Catalog labels, saved approach text, implementation details and individually reviewed examples also supply evidence.</p>
      <p>Within a topic, each problem counts once per matching pattern. A problem can use several patterns. The percentage uses all problems in the selected topic, including those without a pattern match. Tied counts share a rank.</p>
      <p>{fmt(overview.matched)} distinct problems have evidence for at least one listed pattern. This includes building blocks such as traversing a range. A full solution can require several of them, and a different solution can use other patterns.</p>
      <a className={link} href="https://github.com/niamleeson/leetcode/tree/main/src/data/pattern-practice/definitions">Read the classification rules ↗</a>
      <p><a className={link} href="https://github.com/niamleeson/leetcode/blob/main/audits/catalog-pattern-practice.md">Read the lesson progression and solution audit ↗</a></p>
      <p><a className={link} href={import.meta.env.BASE_URL + 'pattern-census.csv'} download>Download the problem-to-pattern counts (CSV)</a></p>
    </div>
  </details>;
}

function Matches({ topic, pattern }: { topic: PatternTopic; pattern: RankedPattern }) {
  const [open, setOpen] = useState(false);
  const [limit, setLimit] = useState(15);
  return <details className={muted} onToggle={event => setOpen(event.currentTarget.open)}>
    <summary className="cursor-pointer">Matched catalog problems ({fmt(pattern.matches.length)})</summary>
    {open && <><ul className="mt-2 space-y-2">
      {pattern.matches.slice(0, limit).map(([id, flags]) => <li key={id}>
        <Link className={link} to={'/problem/' + id}>#{id} {topic.problems[id]}</Link>
        <span className="ml-2 text-xs">{[[1, 'official tag'], [2, 'saved approach'], [4, 'catalog label'], [8, 'individual review'], [16, 'saved implementation']].filter(([bit]) => flags & Number(bit)).map(([, label]) => label).join(' · ')}</span>
      </li>)}
    </ul>{limit < pattern.matches.length && <button type="button" className={link + ' mt-3'} onClick={() => setLimit(limit + 25)}>Show more problems</button>}</>}
  </details>;
}

function Topic({ data }: { data: PatternTopic }) {
  const [params] = useSearchParams();
  const selected = params.get('pattern');
  const source = params.get('lesson');
  useEffect(() => {
    if (!source && selected) document.getElementById('practice-' + selected)?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [source, selected]);
  if (source) {
    const pattern = data.patterns.find(p => p.slug === selected);
    const index = pattern?.lessons.findIndex(l => l.source === source) ?? -1;
    if (!pattern || index < 0) return <p>Practice lesson unavailable. <Link className={link} to={patternUrl(data.slug)}>See {data.title} lessons</Link></p>;
    const lesson = pattern.lessons[index];
    const adjacent = (i: number) => {
      const l = pattern.lessons[i];
      return l && { title: l.title, url: patternUrl(data.slug, pattern.slug, l.source) };
    };
    return <AlgoPracticeLesson key={source} step={{ ...lesson, slug: source, number: (index + 1) + ' of ' + pattern.lessons.length }}
      chapter={pattern.title} backLabel={data.title + ' patterns'} backUrl={patternUrl(data.slug, pattern.slug)} previous={adjacent(index - 1)} next={adjacent(index + 1)}/>;
  }
  let rank = 0;
  return <div className="mx-auto max-w-3xl space-y-5">
    <Link className={link} to={patternHome}>← Patterns by topic</Link>
    <header><h1 className="text-2xl font-bold">{data.title}</h1>
      <p className={muted + ' mt-2'}>{fmt(data.count)} catalog problems · {data.patterns.length} patterns. {fmt(data.classified)} problems match at least one pattern below.</p></header>
    <Method topic={data}/>
    <ol className="space-y-4" aria-label="Patterns ranked by frequency">{data.patterns.map((p, i) => {
      const count = p.matches.length;
      if (!i || count !== data.patterns[i - 1].matches.length) rank = i + 1;
      return <li id={'practice-' + p.slug} key={p.slug} className={panel + ' space-y-3 p-4'}>
        <div className="flex flex-wrap items-baseline justify-between gap-x-4">
          <h2 className="font-semibold"><span className="mr-2 text-gray-500">#{rank}</span>{p.title}</h2>
          <span className={muted}>{fmt(count)} of {fmt(data.count)} · {Number((count * 100 / data.count).toFixed(1))}%</span>
        </div>
        <ol aria-label={p.title + ' lessons in learning order'} className="list-decimal space-y-1 pl-6 text-gray-500">{p.lessons.map(l =>
          <li key={l.source}><Link className={link + ' inline-block py-1'} to={patternUrl(data.slug, p.slug, l.source)}>{l.title}</Link></li>)}</ol>
        <Matches topic={data} pattern={p}/>
      </li>;
    })}</ol>
    {data.official.length > 0 && <details className={muted}><summary className="cursor-pointer">Official tags on these problems</summary>
      <ul className="mt-2 grid gap-x-4 sm:grid-cols-2">{data.official.map(([name, n]) => <li key={name}>{name} · {fmt(n)}</li>)}</ul></details>}
  </div>;
}

export default function PatternPractice({ topic }: { topic?: string }) {
  const [data, setData] = useState<PatternTopic>();
  const [error, setError] = useState(false);
  const [attempt, retry] = useState(0);
  const known = overview.topics.find(t => t.slug === topic);
  useEffect(() => {
    if (!known) return;
    let active = true;
    setError(false);
    loadPatternTopic(known.slug).then(d => { if (active) setData(d); }).catch(() => { if (active) setError(true); });
    return () => { active = false; };
  }, [known, attempt]);
  if (topic) {
    if (!known) return <p>Topic unavailable. <Link className={link} to={patternHome}>All topics</Link></p>;
    if (error) return <p role="alert">This topic could not load. <button className={link} onClick={() => retry(attempt + 1)}>Retry</button></p>;
    return data ? <Topic data={data}/> : <p role="status">Loading patterns…</p>;
  }
  return <div className="mx-auto max-w-3xl space-y-5">
    <Link className={link} to="/algo-practice">← Algo Practice</Link>
    <header><h1 className="text-2xl font-bold">Patterns by topic</h1>
      <p className={muted + ' mt-2'}>{fmt(overview.total)} LeetCode problems · {overview.patterns} patterns · {overview.lessons} distinct practice lessons</p></header>
    <p>Choose a topic to see its most frequent patterns. Each pattern starts with a small problem you can work out by hand.</p>
    <div className="flex flex-wrap items-baseline justify-between gap-3"><Method/>
      <a className={link + ' shrink-0'} href={import.meta.env.BASE_URL + 'pattern-practice-list.md'} download>Download the full lesson list</a></div>
    <ul className="grid gap-3 sm:grid-cols-2" aria-label="Pattern topics">{overview.topics.map(t => <li key={t.slug}>
      <Link className={panel + ' block h-full p-4 hover:border-blue-500'} to={patternUrl(t.slug)}>
        <h2 className="font-semibold">{t.title}</h2><span className={muted}>{fmt(t.count)} catalog problems · {t.patterns} patterns</span>
      </Link></li>)}</ul>
  </div>;
}
