import directory from './directory.json';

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

export async function loadTrack(slug: string) {
  const load = trackFiles['./tracks/' + slug + '.json'];
  if (!load) throw new Error('Unknown practice track');
  return (await load()).default;
}

export function stepUrl(topic: string, step: LessonStep) {
  return step.problemId ? '/problem/' + step.problemId + '?algo=' + topic : courseHome + '/' + topic + '/' + step.slug;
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
    backUrl: courseHome + '/' + topic + '?chapter=' + (chapterIndex + 1),
    previous: link(steps[index - 1]), next: link(steps[index + 1]),
  };
}
