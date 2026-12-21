import { scans } from './scans';
import { strings } from './strings';
import { costs } from './costs';
import { fields } from './fields';
import { graphs } from './graphs';
import { math } from './math';
import { pairs } from './pairs';
import { paths } from './paths';
import { windows } from './windows';
import { encodings } from './encodings';
import { subarrayRanges } from './subarrayRanges';
import type { Lesson } from './story';

export const dailyAnimations: Partial<Record<number, Lesson>> = {
  ...scans,
  ...strings,
  ...costs,
  ...fields,
  ...graphs,
  ...math,
  ...pairs,
  ...paths,
  ...windows,
  ...encodings,
  ...subarrayRanges,
};
