import { resolveBorderStyle } from './border';
import type { DataPlotViewCfg } from '../structure';
import { resolveMarginStyle } from './margin';
import * as _ from 'lodash';
import type { DataGroupViewCfg } from '../models';
import { resolvePaddingStyle } from './padding';
import { resolveBoundaries } from './boudary';

export enum UnitEnum {
  Px = 'px',
  Rem = 'rem',
  Em = 'em',
  Percent = '%',
}

export interface DirectionStyles<T = any> {
  left?: T;
  right?: T;
  top?: T;
  bottom?: T;
}

export interface Unit {
  value: number;
  unit: UnitEnum;
}

export interface Bbox {
  width?: number;
  height?: number;
  x?: number;
  y?: number;
}

export enum SelectionMode {
  Single = 'single',
  Multi = 'multi',
  None = 'none',
}

export type ComplexStyle<T extends object = any> = T & DirectionStyles<T>;

export function resolveStyles(style: DataPlotViewCfg | DataGroupViewCfg): any {
  const border = style?.border ? resolveBorderStyle(style?.border) : {};
  const margin = style?.margin ? resolveMarginStyle(style?.margin) : {};
  const boundaries = style?.boundaries ? resolveBoundaries(style?.boundaries) : {};
  let core = _.merge({}, border, margin, boundaries);

  if (style && 'padding' in style) {
    const padding = style?.padding ? resolvePaddingStyle(style?.padding) : {};

    core = _.merge(core, padding);
  }

  return core;
}
