import { loadPracticeStep, practiceSteps, type PracticeDocument } from '../dp-practice';
import type { LessonStep } from './index';

const lessonFiles = import.meta.glob<{ default: PracticeDocument }>('./lessons/*.json');

const rankedLessons = import.meta.glob<{ default: PracticeDocument }>('../most-solved/lessons/*.json');

export function originalStep(slug?: string) {
  return slug ? practiceSteps.find(step => step.slug === slug) : undefined;
}

export async function loadLesson(step: LessonStep): Promise<PracticeDocument> {
  const legacy = originalStep(step.legacy);
  if (legacy) return loadPracticeStep(legacy);
  const load = lessonFiles['./lessons/' + step.source + '.json'] ?? rankedLessons['../most-solved/lessons/' + step.source + '.json'];
  if (load) return (await load()).default;
  const { loadPatternLesson } = await import('../pattern-practice/lesson');
  return loadPatternLesson(step.source);
}
