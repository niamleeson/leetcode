import { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import topics from '../data/pattern-practice/generated/lesson-list.json';
import { patternHome, patternUrl, type PatternLesson } from '../data/pattern-practice';

import counts from '../data/most-solved/generated/pattern-counts.json';
const targetCounts: Record<string, number> = counts;

const link = 'text-blue-400 hover:underline light:text-blue-700';

function PatternRow({ topic, pattern, showAll }: {
  topic: string;
  pattern: { slug: string; title: string; lessons: PatternLesson[] };
  showAll: boolean;
}) {
  const applications = pattern.lessons.filter(lesson => lesson.problemId !== undefined);
  const pathKey = topic + '/' + pattern.slug;
  const rankCount = targetCounts[pathKey] ?? 0;
  const count = new Set(applications.map(lesson => lesson.problemId)).size;
  return <tr className="border-b border-gray-800 align-top light:border-gray-200">
    <td className="py-3 pr-3">
      <Link className={link + ' font-medium'} to={patternUrl(topic, pattern.slug)}>{pattern.title}</Link>
      {(showAll || count > 0) && <ol aria-label={pattern.title + ' lesson steps'} className="mt-1 list-outside list-decimal space-y-1 pl-6 text-sm text-gray-400 light:text-gray-600">
        {pattern.lessons.map((lesson, index) => (showAll || lesson.problemId !== undefined) &&
          <li key={lesson.source} value={index + 1}>
            <Link className={link} to={patternUrl(topic, pattern.slug, lesson.source)}>
              {lesson.problemId !== undefined && '#' + lesson.problemId + ' '}{lesson.title}
            </Link>
          </li>)}
      </ol>}
    </td>
    <td className="py-3 text-right tabular-nums">{pattern.lessons.length - applications.length}</td>
    <td className="py-3 text-right tabular-nums">{count}</td>
    <td className="py-3 text-right tabular-nums">{rankCount ? <Link className={link} aria-label={rankCount + ' ranked problems using ' + pattern.title} to={patternHome + '/top-1000?pattern=' + pathKey}>{rankCount}</Link> : 0}</td>
  </tr>;
}

export default function PatternLessonList() {
  const [params, setParams] = useSearchParams();
  const showAll = params.get('steps') !== 'problems';
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return <div className="mx-auto max-w-3xl space-y-6">
    <Link className={link + ' text-sm'} to={patternHome}>← Algo Practice</Link>
    <h1 className="text-2xl font-bold">Complete pattern and lesson list</h1>
    <Link className={link + ' block'} to={patternHome + '/top-1000'}>Top 1,000 study path and complete problem list →</Link>
    <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
      <label className="flex flex-wrap items-center gap-2">Jump to topic
        <select defaultValue="" className="max-w-full rounded border border-gray-700 bg-gray-900 px-2 py-2 light:border-gray-300 light:bg-white"
          onChange={event => {
            const heading = document.getElementById(event.currentTarget.value);
            heading?.focus();
            heading?.scrollIntoView();
            event.currentTarget.value = '';
          }}>
          <option value="" disabled>Choose a topic</option>
          {topics.map(topic => <option key={topic.slug} value={'list-' + topic.slug}>{topic.title}</option>)}
        </select>
      </label>
      <label className="flex min-h-11 cursor-pointer items-center gap-2">
        <input type="checkbox" checked={showAll} onChange={event => setParams(event.target.checked ? {} : { steps: 'problems' }, { replace: true })}/>
        Show every warm-up
      </label>
    </div>
    {topics.map(topic => <section key={topic.slug} className="space-y-2">
      <h2 id={'list-' + topic.slug} tabIndex={-1} className="scroll-mt-16 text-xl font-semibold">{topic.title}</h2>
      <table aria-labelledby={'list-' + topic.slug} className="w-full table-fixed text-left text-sm">
        <thead className="text-gray-400 light:text-gray-600"><tr className="border-b border-gray-700 light:border-gray-300">
          <th scope="col" className="pb-2 pr-3">Pattern</th>
          <th scope="col" className="w-16 pb-2 text-right sm:w-24">Warm-ups</th>
          <th scope="col" className="w-16 pb-2 text-right sm:w-28">LeetCode problems</th>
          <th scope="col" className="w-14 pb-2 text-right sm:w-20">Top 1,000</th>
        </tr></thead>
        <tbody>{topic.patterns.map(pattern => <PatternRow key={pattern.slug} topic={topic.slug} pattern={pattern} showAll={showAll}/>)}</tbody>
      </table>
    </section>)}
  </div>;
}
