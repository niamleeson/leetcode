import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { formatDailyDate } from '../data/daily-questions';
import { findPreparationSkill, preparationUrl } from '../data/daily-questions/preparation';
import AlgoPracticeLesson from './AlgoPracticeLesson';
import PracticeStepList from './PracticeStepList';
import type { DailyPreparation, PreparationStep } from '../data/daily-questions/types';
import { useLocalStorage } from '../hooks/useLocalStorage';

const textLink = 'text-sm font-medium text-blue-400 hover:underline light:text-blue-700';
const buttonStyle = 'inline-flex min-h-11 items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 focus-visible:outline-blue-400';
const numberPattern = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i;

function matchesAnswer(input: string, expected: PreparationStep['answer']) {
  const text = input.trim();
  if (typeof expected === 'string') return text.toLowerCase() === expected.trim().toLowerCase();
  const numeric = text.replace(/−/g, '-');
  if (typeof expected === 'number') return numberPattern.test(numeric) && Number(numeric) === expected;

  const values = numeric.startsWith('[') && numeric.endsWith(']') ? numeric.slice(1, -1).trim() : numeric;
  const parts = values.includes(',') ? values.split(',').map(part => part.trim()) : values.split(/\s+/);
  return parts.length === expected.length && parts.every((part, i) => numberPattern.test(part) && Number(part) === expected[i]);
}

function previousSubmission(date: string, { previous, answer }: PreparationStep) {
  if (!previous) return null;
  try {
    const raw = window.localStorage.getItem(`daily-preparation:${date}:${previous.prompt}`);
    const saved = raw && JSON.parse(raw);
    if (typeof saved !== 'string') return null;
    // When a multi-part question becomes a single question, only carry over a full success.
    if (previous.answer) return matchesAnswer(saved, previous.answer) ? String(answer) : null;
    return saved;
  } catch {
    return null;
  }
}

function Exercise({ step, index, date }: { step: PreparationStep; index: number; date: string }) {
  const [previous] = useState(() => previousSubmission(date, step));
  const [submitted, submit] = useLocalStorage<string | null>(`daily-preparation:${date}:${step.prompt}`, previous);
  const [input, setInput] = useState(typeof submitted === 'string' ? submitted : '');
  const checked = submitted === input && input.trim() !== '';
  const correct = checked && matchesAnswer(input, step.answer);
  const titleId = 'exercise-' + (index + 1);
  const inputId = titleId + '-answer';
  const answerText = Array.isArray(step.answer) ? '[' + step.answer.join(', ') + ']' : String(step.answer);

  return <section aria-labelledby={titleId} className="space-y-3 rounded-lg border border-gray-800 bg-gray-900 p-4 light:border-gray-200 light:bg-white sm:p-5">
    <div className="flex items-baseline gap-3">
      <span aria-hidden="true" className="font-mono text-sm text-blue-400 light:text-blue-700">{index + 1}.</span>
      <h2 id={titleId} className="text-lg font-semibold">{step.title}</h2>
    </div>
    <p className="text-sm leading-relaxed text-gray-300 light:text-gray-700">{step.concept}</p>
    {step.input && <pre id={titleId + '-input'} className="whitespace-pre-wrap rounded-md bg-gray-950 p-3 font-mono text-sm light:bg-gray-100">{step.input}</pre>}
    <form onSubmit={event => { event.preventDefault(); if (input.trim()) submit(input); }} className="space-y-2">
      <label htmlFor={inputId} className="block font-medium">{step.prompt}</label>
      <div className="flex flex-wrap gap-2">
        <input id={inputId} aria-describedby={step.input ? titleId + '-input' : undefined}
          value={input} onChange={event => setInput(event.target.value)} autoComplete="off" required
          placeholder={Array.isArray(step.answer) ? 'Numbers separated by commas' : typeof step.answer === 'number' ? 'Your number' : 'Your answer'}
          className="min-h-11 w-full min-w-0 rounded-md border border-gray-600 bg-gray-950 px-3 text-base text-white focus:border-blue-400 light:border-gray-400 light:bg-white light:text-gray-900 sm:w-64" />
        <button type="submit" disabled={!input.trim()} className={buttonStyle + ' disabled:cursor-default disabled:opacity-50'}>Check answer</button>
      </div>
    </form>
    <details className="text-sm">
      <summary className={'w-fit cursor-pointer py-1 ' + textLink}>Hint</summary>
      <p className="mt-1 leading-relaxed">{step.hint}</p>
    </details>
    <div role="status" aria-live="polite" className="text-sm leading-relaxed">
      {checked && (correct
        ? <p><strong className="text-emerald-400 light:text-emerald-700">Correct.</strong> {step.explanation}</p>
        : <p><strong className="text-amber-400 light:text-amber-800">Try again.</strong> Use the hint or review the worked answer.</p>)}
    </div>
    {checked && !correct && <details className="text-sm">
      <summary className={'w-fit cursor-pointer py-1 ' + textLink}>Show worked answer</summary>
      <p className="mt-1 leading-relaxed"><strong>{answerText}</strong> · {step.explanation}</p>
    </details>}
  </section>;
}

interface Props {
  entry: { date: string; problemId: number };
  load: () => Promise<DailyPreparation>;
  slug: string | null;
}

export default function DailyPreparationLesson({ entry, load, slug }: Props) {
  const [lesson, setLesson] = useState<DailyPreparation>();
  const [failed, setFailed] = useState(false);
  const [attempt, retry] = useState(0);
  const { date, problemId } = entry;
  const problemUrl = `/problem/${problemId}?daily=${date}`;

  useEffect(() => {
    let active = true;
    setFailed(false);
    load().then(data => {
      if (!active) return;
      if (data.date === date && data.id === problemId) setLesson(data);
      else setFailed(true);
    }).catch(() => { if (active) setFailed(true); });
    return () => { active = false; };
  }, [date, problemId, load, attempt]);

  useEffect(() => { window.scrollTo(0, 0); }, [date, slug]);

  const backToDaily = <Link to={problemUrl} className={textLink}><span aria-hidden="true">← </span>Back to daily question</Link>;
  if (!lesson) return <div className="space-y-4">
    {backToDaily}
    {failed ? <div role="alert">
      <p>This practice lesson could not be loaded.</p>
      <button type="button" className={textLink} onClick={() => retry(n => n + 1)}>Retry</button>
    </div> : <p role="status">Loading practice lesson…</p>}
  </div>;

  const steps = lesson.lessons.map(({ slug, title, source, legacy, dailySolution }, i) => ({
    slug, title, source, legacy, number: String(i + 1),
    problemId: dailySolution !== undefined ? problemId : undefined,
  }));
  const courseUrl = preparationUrl(date);
  if (slug === null) return <div className="mx-auto max-w-3xl space-y-5">
    <div className="flex flex-wrap items-baseline justify-between gap-3">
      {backToDaily}
      <span className="text-xs text-gray-400 light:text-gray-600">#{problemId} · <time dateTime={date}>{formatDailyDate(date)}</time></span>
    </div>
    <header><h1 className="text-2xl font-bold text-white light:text-gray-900">{lesson.title}</h1>
      <p className="mt-2 text-sm leading-relaxed text-gray-300 light:text-gray-700">{lesson.goal}</p></header>
    <PracticeStepList steps={steps} hrefFor={step => preparationUrl(date, step.slug)} />
    <Link className={textLink} to={problemUrl}>Try the daily question →</Link>
  </div>;

  const index = steps.findIndex(step => step.slug === slug);
  const current = lesson.lessons[index];
  const loadDocument = current && findPreparationSkill(date, current);
  if (!current || (!current.source && !current.legacy && !loadDocument)) return <div className="space-y-4">
    <h1 className="text-2xl font-bold">Practice lesson unavailable</h1>
    <Link to={courseUrl} className={textLink}>Back to the lesson list</Link>
  </div>;

  const lessonLink = (position: number) => ({
    title: steps[position].title, url: preparationUrl(date, steps[position].slug),
  });
  const checks = current.checks;
  const last = index === steps.length - 1;
  return <AlgoPracticeLesson key={slug} step={steps[index]} loadDocument={loadDocument}
    chapter={`Daily #${problemId} · ${lesson.title}`} backLabel={lesson.title} backUrl={courseUrl}
    previous={index > 0 ? lessonLink(index - 1) : undefined}
    next={last ? { title: 'Try the daily question', url: problemUrl } : lessonLink(index + 1)}>
    {checks && checks.length > 0 && <section aria-label="Check your understanding" className="space-y-4">
      <h2 className="text-lg font-semibold">Check your understanding</h2>
      {checks.map((check, i) => <Exercise key={check.prompt} step={check} index={i} date={date} />)}
    </section>}
    {last && <section className="space-y-3">
      <h2 className="text-lg font-semibold">Put it together</h2>
      <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed">{lesson.takeaway.map(point => <li key={point}>{point}</li>)}</ul>
    </section>}
  </AlgoPracticeLesson>;
}
