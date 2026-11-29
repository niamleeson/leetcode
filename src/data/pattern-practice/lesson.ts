import type { PracticeDocument } from '../dp-practice';

const files = import.meta.glob<{ default: PracticeDocument }>('./lessons/*.json');

export async function loadPatternLesson(source?: string): Promise<PracticeDocument> {
  const load = files['./lessons/' + source + '.json'];
  if (!load) throw new Error('Unknown practice lesson');
  return (await load()).default;
}
