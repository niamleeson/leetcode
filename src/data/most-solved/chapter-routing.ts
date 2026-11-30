import locations from './generated/chapter-locations.json';
import { rankedTrackKey, trackUrl } from '../algo-practice';

const chapters: Record<number, { topic: string; chapter: number }> = locations;
export function rankedChapter(id: number) {
  const location = chapters[id];
  if (!location) return undefined;
  const key = rankedTrackKey(location.topic);
  return {
    key,
    url: trackUrl(key) + '?chapter=' + location.chapter,
    problem: '/problem/' + id + '?algo=' + key,
  };
}
