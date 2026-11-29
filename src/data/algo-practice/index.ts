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

export const tracks: TrackSummary[] = directory;
const trackFiles = import.meta.glob<{ default: Track }>('./tracks/*.json');

export async function loadTrack(slug: string) {
  const load = trackFiles['./tracks/' + slug + '.json'];
  if (!load) throw new Error('Unknown practice track');
  return (await load()).default;
}
