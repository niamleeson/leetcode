import PracticeLessonContents from './PracticeLessonContents';
import type { ReactNode } from 'react';
import type { PracticeDocument } from '../data/dp-practice';
import { Link } from 'react-router-dom';
import type { LessonStep } from '../data/algo-practice';
import { originalStep } from '../data/algo-practice/lesson';
import PracticeNavigation, { type PracticeNavigationProps } from './PracticeNavigation';

const linkStyle = 'text-sm text-blue-400 hover:underline light:text-blue-700';
interface Props extends PracticeNavigationProps {
  step: LessonStep; chapter: string; backLabel: string;
  loadDocument?: () => Promise<PracticeDocument>;
  children?: ReactNode;
}

export default function AlgoPracticeLesson({ step, chapter, backUrl, backLabel, previous, next, loadDocument, children }: Props) {
  const old = originalStep(step.legacy);
  const original = old?.original ?? (old?.daily ? '/problem/' + old.daily.id + '?daily=' + old.daily.date : old?.knapsack ? '/daily?practice=' + old.slug : undefined);
  return <div className="space-y-6">
    <div className="flex flex-wrap items-baseline justify-between gap-2">
      <Link className={linkStyle} to={backUrl}>← {backLabel}</Link>
      <span className="text-xs text-gray-400 light:text-gray-600">{chapter} · {step.number}</span>
    </div>
    <header><h1 className="text-2xl font-bold text-white light:text-gray-900">{step.title}</h1>
      {step.problemId && !loadDocument && <Link className={linkStyle} to={'/problem/' + step.problemId}>LeetCode #{step.problemId} · Open problem page</Link>}
      {original && <Link to={original} className={linkStyle}>Open original problem</Link>}</header>
    <PracticeLessonContents step={step} loadDocument={loadDocument}>{children}</PracticeLessonContents>
    <PracticeNavigation previous={previous} next={next} backUrl={backUrl} />
  </div>;
}
