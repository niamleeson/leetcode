import type { TimeComplexityBreakdown } from '../solutions/types';

export interface DailySavedSolution {
  title: string;
  code: string;
  pythonCode?: string;
  intuition: string;
  approach: string;
  hints: string[];
  englishPseudocode: { javascript: string; python?: string };
  explanation: string;
  timeComplexity: string;
  timeComplexityBreakdown?: TimeComplexityBreakdown;
  spaceComplexity: string;
  variables: Record<string, string>;
  example: string;
  notes?: string[];
  walkthrough?: string;
  pythonWalkthrough?: string;
}

export interface DailyQuestionDocument {
  id: number;
  date: string;
  comparison: {
    kind: 'same-approach' | 'different-approach';
    summary: string;
    details: string[];
  };
  solutions: DailySavedSolution[];
}

export interface PreparationStep {
  title: string;
  concept: string;
  input?: string;
  prompt: string;
  answer: number | number[] | string;
  hint: string;
  explanation: string;
  previous?: { prompt: string; answer?: number[] };
}

export interface DailyPreparation {
  id: number;
  date: string;
  title: string;
  goal: string;
  lessons: {
    slug: string;
    title: string;
    source?: string;
    legacy?: string;
    dailySolution?: number;
    checks?: PreparationStep[];
  }[];
  takeaway: string[];
}
