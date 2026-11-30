import { rankedChapter } from './chapter-routing';
import index from './generated/index.json';

export const coursePath = '/algo-practice/top-1000';
export interface Target {
  id: number;
  title: string;
  difficulty: string;
  rank: number;
  accepted: number;
  skills: string[];
  first: string | null;
}
export interface Unit {
  earlier: number[];
  warmups: string[];
  fresh: string[];
  question: string;
  answer: string;
}
export interface Chapter {
  titles: Record<string, string>;
  units: Record<number, Unit>;
}

export const problems: Target[] = index.problems;
export const topics: Record<string, string> = index.topicNames;
export const skills: Record<string, string> = index.skillNames;
export const snapshotDate = index.capturedAt.slice(0, 10);
export const topicOf = (p: Target) => p.skills[0].split('/')[0];
export const unitUrl = (id: number) => rankedChapter(id)?.problem ?? (coursePath + '/' + id);
export const drillUrl = (id: number, source: string) => coursePath + '/' + id + '/' + encodeURIComponent(source);
export const startUrl = (p: Target) => rankedChapter(p.id)?.url ?? (p.first ? drillUrl(p.id, p.first) : unitUrl(p.id));
export const problemUrl = (id: number) => '/problem/' + id + '?course=top-1000';
export const listUrl = (id: number) => coursePath + '?at=' + id;
export const targetLabel = (p: Target) => '#' + p.id + ' ' + p.title;
const chapters = import.meta.glob<{ default: Chapter }>('./generated/topics/*.json');
export async function loadChapter(topic: string) {
  return (await chapters['./generated/topics/' + topic + '.json']()).default;
}
