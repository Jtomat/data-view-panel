import type { Unit } from './utils';

export function resolveUnit(padding: Unit): string {
  return `${padding?.value}${padding?.unit}`;
}
