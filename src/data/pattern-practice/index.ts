import overview from './generated/index.json';

export interface PatternLesson { title: string; source: string; problemId?: number }
export interface RankedPattern {
  slug: string;
  title: string;
  introduction?: string;
  lessons: PatternLesson[];
  matches: [number, number][];
}
export interface PatternTopic {
  slug: string;
  title: string;
  count: number;
  classified: number;
  topicTags: string[];
  catalogLabels: string[];
  usesApproach: boolean;
  usesCode: boolean;
  reviewedAdditions: number;
  patterns: RankedPattern[];
  problems: Record<string, string>;
  official: [string, number][];
}

export const patternOverview = overview;
export const patternHome = '/algo-practice';
const topicFiles = import.meta.glob<{ default: PatternTopic }>('./generated/topics/*.json');

export async function loadPatternTopic(slug: string) {
  return (await topicFiles['./generated/topics/' + slug + '.json']()).default;
}

export function patternUrl(topic: string, pattern?: string, lesson?: string) {
  const params = new URLSearchParams();
  if (pattern) params.set('pattern', pattern);
  if (lesson) params.set('lesson', lesson);
  return patternHome + '/topic/' + topic + (params.size ? '?' + params : '');
}
