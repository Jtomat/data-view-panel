import type { Unit } from './utils';
import { resolveUnit } from './functions';

export interface Boundaries {
  maxWidth?: Unit;
  maxHeight?: Unit;
  minWidth?: Unit;
  minHeight?: Unit;
}

export type BoundsCss = Partial<Pick<CSSStyleDeclaration, 'maxHeight' | 'maxWidth' | 'minWidth' | 'minHeight'>>;

export function resolveBoundaries(bound: Boundaries): BoundsCss {
  return {
    maxHeight: resolveUnit(bound.maxHeight),
    maxWidth: resolveUnit(bound.maxWidth),
    minWidth: resolveUnit(bound.minWidth),
    minHeight: resolveUnit(bound.minHeight),
  };
}
