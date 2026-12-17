import type { DailyPreparation } from './types';
import type { PracticeDocument } from '../dp-practice';

const lessons = import.meta.glob<DailyPreparation>('./preparation/*.json', { import: 'default' });
const skills = import.meta.glob<PracticeDocument>('./skills/*.json', { import: 'default' });

export function preparationUrl(date: string, slug?: string) {
  const params = new URLSearchParams({ prepare: date });
  if (slug) params.set('lesson', slug);
  return '/daily?' + params.toString();
}

export function findPreparationSkill(slug: string): (() => Promise<PracticeDocument>) | undefined {
  return skills[`./skills/${slug}.json`];
}

export function findPreparation(date: string): (() => Promise<DailyPreparation>) | undefined {
  return lessons[`./preparation/${date}.json`];
}
