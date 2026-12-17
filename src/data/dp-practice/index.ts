import type { DailySavedSolution } from '../daily-questions/types';
import { loadDailyQuestion } from '../daily-questions';
import { loadKnapsackProblem } from '../knapsack';

interface PracticeStep {
  slug: string;
  title: string;
  focus: string;
  knapsack?: boolean;
  daily?: { id: number; date: string };
  original?: string;
}

export const practiceSteps: PracticeStep[] = [
  { slug: 'count-down', title: 'Count down to zero', focus: 'Print before making a recursive call.' },
  { slug: 'count-up', title: 'Count back up', focus: 'Print after the smaller call returns.' },
  { slug: 'recursive-sum', title: 'Add the numbers down to zero', focus: 'Use a value returned by a smaller call.' },
  { slug: 'list-stair-paths', title: 'List the ways to climb two stairs', focus: 'Explore the one-step and two-step choices.' },
  { slug: 'count-stair-ways', title: 'Count the ways to climb', focus: 'Add the counts from two branches.' },
  { slug: 'memoize-stair-ways', title: 'Count the ways up a longer staircase', focus: 'Reuse the answer for a remaining distance.' },
  { slug: 'stair-table', title: 'Fill in the stair counts', focus: 'Build the answers from zero stairs upward.' },
  { slug: 'house-robber', title: 'House Robber', focus: 'Take or skip a house and keep the larger total.', original: '/problem/198' },
  { slug: 'two-offers', title: 'Choose between two offers', focus: 'Compare four purchase choices with a budget.' },
  { slug: 'zero-one-knapsack', title: '0/1 Knapsack', focus: 'Move to the next item after buying it.', knapsack: true },
  { slug: 'unbounded-knapsack', title: 'Unbounded Knapsack', focus: 'Stay on an item to buy another copy.', knapsack: true },
  { slug: 'mixed-knapsack', title: 'Mixed Knapsack', focus: 'Choose which items may be bought again.', knapsack: true },
  { slug: 'first-purchase-rewards', title: 'Claim a reward on the first purchase', focus: 'Remember whether a type’s gifts have been claimed.' },
  { slug: 'one-reward-per-purchase', title: 'Claim one reward per purchase', focus: 'Track how many gifts each type can still grant.' },
  { slug: 'sale-i', title: 'Maximum Number of Items From Sale I', focus: 'Count the gifts before choosing purchases.', daily: { id: 3946, date: '2026-11-27' } },
  { slug: 'sale-ii', title: 'Maximum Number of Items From Sale II', focus: 'Combine divisibility with a limit of one gift per purchase.', daily: { id: 3947, date: '2026-11-28' } },
];

export interface PracticeDocument {
  descriptionMarkdown?: string;
  designCheck?: { question: string; answer: string };
  solutions: DailySavedSolution[];
  compareSolutions?: boolean;
}

const loaders = import.meta.glob<{ default: PracticeDocument }>('./entries/*.json');

export async function loadPracticeStep(step: PracticeStep): Promise<PracticeDocument> {
  if (step.knapsack) {
    const problem = await loadKnapsackProblem(step.slug);
    return { ...problem, compareSolutions: true };
  }
  if (step.daily) {
    const problem = await loadDailyQuestion(step.daily.date);
    return { solutions: problem.solutions, compareSolutions: true };
  }
  const { default: problem } = await loaders[`./entries/${step.slug}.json`]();
  return problem;
}
