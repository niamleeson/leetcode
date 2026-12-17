import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { formatDailyDate } from '../data/daily-questions';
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

function Exercise({ step, index, date }: { step: PreparationStep; index: number; date: string }) {
  const [submitted, submit] = useLocalStorage<string | null>(`daily-preparation:${date}:${step.prompt}`, null);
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
    <form onSubmit={event => { event.preventDefault(); if (input.trim()) submit(input); }} className="space-y-2">
      <label htmlFor={inputId} className="block font-medium">{step.prompt}</label>
      <div className="flex flex-wrap gap-2">
        <input id={inputId} value={input} onChange={event => setInput(event.target.value)} autoComplete="off" required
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
}

export default function DailyPreparationLesson({ entry, load }: Props) {
  const [lesson, setLesson] = useState<DailyPreparation>();
  const [failed, setFailed] = useState(false);
  const [attempt, retry] = useState(0);
  const { date, problemId } = entry;
  const problemUrl = `/problem/${problemId}?daily=${date}`;

  useEffect(() => {
    let active = true;
    window.scrollTo(0, 0);
    setFailed(false);
    load().then(data => {
      if (!active) return;
      if (data.date === date && data.id === problemId) setLesson(data);
      else setFailed(true);
    }).catch(() => { if (active) setFailed(true); });
    return () => { active = false; };
  }, [date, problemId, load, attempt]);

  return <div className="mx-auto max-w-3xl space-y-5">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <Link to={problemUrl} className={textLink}><span aria-hidden="true">← </span>Back to daily question</Link>
      <span className="text-sm text-gray-400 light:text-gray-600">#{problemId} · <time dateTime={date}>{formatDailyDate(date)}</time></span>
    </div>
    {lesson ? <>
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">{lesson.title}</h1>
        <p className="leading-relaxed text-gray-300 light:text-gray-700">{lesson.goal}</p>
      </header>
      {lesson.steps.map((step, index) => <Exercise key={step.prompt} step={step} index={index} date={date} />)}
      <section className="space-y-3 border-t border-gray-700 pt-5 light:border-gray-200">
        <h2 className="text-lg font-semibold">Put it together</h2>
        <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed">{lesson.takeaway.map(point => <li key={point}>{point}</li>)}</ul>
        <Link className={buttonStyle} to={problemUrl}>Try the daily question</Link>
      </section>
    </> : failed ? <div role="alert">
      <p>This practice lesson could not be loaded.</p>
      <button type="button" className={textLink} onClick={() => retry(n => n + 1)}>Retry</button>
    </div> : <p role="status">Loading practice lesson…</p>}
  </div>;
}
