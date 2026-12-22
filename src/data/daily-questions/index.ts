import type { DailyQuestionDocument } from './types';
import type { RunKind } from '../walkthroughs/dailyRuns';

export const dailyQuestions: { date: string; problemId: number; compareSolutions?: boolean; runKind?: RunKind }[] = [
  { date: '2026-12-21', problemId: 2060 },
  { date: '2026-12-20', problemId: 2104 },
  { date: '2026-12-19', problemId: 1961 },
  { date: '2026-12-18', problemId: 3500 },
  { date: '2026-12-17', problemId: 3872, runKind: 'arithmetic' },
  { date: '2026-12-16', problemId: 3738, runKind: 'nondecreasing' },
  { date: '2026-12-15', problemId: 1992 },
  { date: '2026-12-14', problemId: 2088 },
  { date: '2026-12-13', problemId: 1844 },
  { date: '2026-12-12', problemId: 3732 },
  { date: '2026-12-11', problemId: 3983 },
  { date: '2026-12-10', problemId: 2295 },
  { date: '2026-12-09', problemId: 2301 },
  { date: '2026-12-08', problemId: 2256 },
  { date: '2026-12-07', problemId: 2086 },
  { date: '2026-12-06', problemId: 2097 },
  { date: '2026-12-05', problemId: 3561 },
  { date: '2026-12-04', problemId: 3884 },
  { date: '2026-12-03', problemId: 1203 },
  { date: '2026-12-02', problemId: 1202 },
  { date: '2026-12-01', problemId: 1201 },
  { date: '2026-11-30', problemId: 1357 },
  { date: '2026-11-29', problemId: 2076 },
  { date: '2026-11-28', problemId: 3947, compareSolutions: true },
  { date: '2026-11-27', problemId: 3946, compareSolutions: true },
  { date: '2026-11-26', problemId: 3360 },
  { date: '2026-11-25', problemId: 3934 },
  { date: '2026-11-24', problemId: 3411 },
  { date: '2026-11-23', problemId: 1352 },
  { date: '2026-11-22', problemId: 2124 },
  { date: '2026-11-21', problemId: 3331 },
  { date: '2026-11-20', problemId: 3041 },
  { date: '2026-11-19', problemId: 2567 },
  { date: '2026-11-18', problemId: 2914 },
];

const loaders = import.meta.glob<{ default: DailyQuestionDocument }>('./entries/*.json');

export function formatDailyDate(date: string): string {
  return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${date}T00:00:00Z`));
}

export function traceSheetUrl({ problemId, date }: { problemId: number; date: string }) {
  return `/problem/${problemId}?daily=${date}&view=trace`;
}

export function findDailyQuestion(problemId: number, date: string | null) {
  return dailyQuestions.find(question => question.problemId === problemId && question.date === date);
}

export async function loadDailyQuestion(date: string): Promise<DailyQuestionDocument> {
  const entry = dailyQuestions.find(question => question.date === date);
  const load = loaders[`./entries/${date}.json`];
  if (!entry || !load) throw new Error('These daily notes are not available.');
  const { default: document } = await load();
  if (document.date !== date || document.id !== entry.problemId || !document.solutions?.length) {
    throw new Error('These daily notes could not be loaded.');
  }
  return document;
}
