import type { DailyPreparation } from './types';

const lessons = import.meta.glob<DailyPreparation>('./preparation/*.json', { import: 'default' });

export function preparationUrl(date: string) {
  return '/daily?prepare=' + encodeURIComponent(date);
}

export function findPreparation(date: string): (() => Promise<DailyPreparation>) | undefined {
  return lessons[`./preparation/${date}.json`];
}
