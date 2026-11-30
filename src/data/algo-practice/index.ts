import directory from './directory.json';
import rankedDirectory from '../most-solved/generated/directory.json';

export interface TrackSummary {
  slug: string;
  title: string;
  focus: string;
  lessons: number;
  challenges: number;
}
export interface LessonStep {
  slug: string;
  title: string;
  number: string;
  source?: string;
  legacy?: string;
  problemId?: number;
  preparation?: {
    question: string;
    answer: string;
    warmups: string[];
    earlier: { id: number; title: string; topic: string }[];
  };
}
export interface Chapter {
  title: string;
  bridge: string;
  steps: LessonStep[];
}
export interface Track {
  chapters: Chapter[];
}

export const courseHome = '/neetcode-algo-practice';
export const tracks: TrackSummary[] = directory;
const trackFiles = import.meta.glob<{ default: Track }>('./tracks/*.json');

export const rankedTopics = rankedDirectory;
const rankedPrefix = 'ranked-';
export const rankedTrackKey = (topic: string) => rankedPrefix + topic;
const publishedTracks = rankedTopics.filter(t => t.chapters > 0).map(t => ({ ...t, slug: rankedTrackKey(t.slug) }));
const allTracks = [...tracks, ...publishedTracks];
export const findPracticeTrack = (key: string | null) => allTracks.find(t => t.slug === key);
export const rankedHome = '/algo-practice';
export function trackUrl(key: string) {
  return key.startsWith(rankedPrefix) ? rankedHome + '/topic/' + key.slice(rankedPrefix.length) : courseHome + '/' + key;
}
const rankedFiles = import.meta.glob<{ default: Track }>('../most-solved/generated/tracks/*.json');

export async function loadTrack(slug: string) {
  const load = slug.startsWith(rankedPrefix)
    ? rankedFiles['../most-solved/generated/tracks/' + slug.slice(rankedPrefix.length) + '.json']
    : trackFiles['./tracks/' + slug + '.json'];
  if (!load) throw new Error('Unknown practice track');
  return (await load()).default;
}

export function stepUrl(topic: string, step: LessonStep) {
  return step.problemId ? '/problem/' + step.problemId + '?algo=' + topic : trackUrl(topic) + '/' + step.slug;
}

export function locateStep(course: Track, topic: string, key: string | number) {
  const matches = (step: LessonStep) => typeof key === 'number' ? step.problemId === key : step.slug === key;
  const chapterIndex = course.chapters.findIndex(chapter => chapter.steps.some(matches));
  if (chapterIndex < 0) return undefined;
  const steps = course.chapters.flatMap(chapter => chapter.steps);
  const index = steps.findIndex(matches);
  const link = (step?: LessonStep) => step && { title: step.title, url: stepUrl(topic, step) };
  return {
    step: steps[index], chapter: course.chapters[chapterIndex].title,
    backUrl: trackUrl(topic) + '?chapter=' + (chapterIndex + 1),
    previous: link(steps[index - 1]), next: link(steps[index + 1]),
  };
}
