import { loadDailyQuestion } from './index';
import type { DailyPreparation } from './types';
import type { PracticeDocument } from '../dp-practice';

const lessons = import.meta.glob<DailyPreparation>('./preparation/*.json', { import: 'default' });
const skills = import.meta.glob<PracticeDocument>('./skills/*.json', { import: 'default' });

export function preparationUrl(date: string, slug?: string) {
  const params = new URLSearchParams({ prepare: date });
  if (slug) params.set('lesson', slug);
  return '/daily?' + params.toString();
}

export function findPreparationSkill(date: string, step: DailyPreparation['lessons'][number]): (() => Promise<PracticeDocument>) | undefined {
  if (step.source || step.legacy) return undefined;
  const { dailySolution, slug } = step;
  if (dailySolution !== undefined) {
    return async () => {
      const question = await loadDailyQuestion(date);
      return { solutions: [question.solutions[dailySolution]] };
    };
  }
  return skills[`./skills/${slug}.json`];
}

export function findPreparation(date: string): (() => Promise<DailyPreparation>) | undefined {
  return lessons[`./preparation/${date}.json`];
}
