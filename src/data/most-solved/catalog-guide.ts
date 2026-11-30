import type { CatalogSolution } from '../catalog/types';

export interface CatalogGuide {
  pseudocode: Record<string, string>;
  javascript?: CatalogSolution;
  adaptedFrom?: string;
}
const modules = import.meta.glob<{ default: Record<string, CatalogGuide> }>('./generated/catalog/*.json');

export async function loadCatalogGuide(topic: string, id: number) {
  const load = modules['./generated/catalog/' + topic + '.json'];
  const guide = load && (await load()).default[id];
  if (!guide) throw new Error('The chapter solution could not load.');
  return guide;
}
