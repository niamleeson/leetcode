import { graphTraces } from './graphs';
import { scanTraces } from './scans';
import { costTraces } from './costs';
import { stringTraces } from './strings';
import type { TraceSheet } from './types';

export const dailyTraces: Partial<Record<number, TraceSheet>> = {
  ...graphTraces,
  ...scanTraces,
  ...costTraces,
  ...stringTraces,
};
