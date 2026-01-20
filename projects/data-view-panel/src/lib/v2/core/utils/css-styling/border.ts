import * as _ from 'lodash';
import type { ComplexStyle, DirectionStyles, UnitValue } from './utils';

export enum BorderStyleEnum {
  Dotted = 'dotted',
  Dashed = 'dashed',
  Solid = 'solid',
  Double = 'double',
  Groove = 'groove',
  Ridge = 'ridge',
  Inset = 'inset',
  Outset = 'outset',
  None = 'none',
  Hidden = 'hidden ',
}

export interface BorderBase {
  size?: UnitValue;
  color?: string;
  radius?: UnitValue;
  style?: BorderStyleEnum;
}

export type BorderCssBase = Pick<CSSStyleDeclaration, 'borderWidth' | 'borderStyle' | 'borderColor'>;
export type BorderCss = BorderCssBase &
  Partial<
    Pick<
      CSSStyleDeclaration,
      | 'borderLeftStyle'
      | 'borderLeftWidth'
      | 'borderLeftColor'
      | 'borderRightStyle'
      | 'borderRightWidth'
      | 'borderRightColor'
      | 'borderTopStyle'
      | 'borderTopWidth'
      | 'borderTopColor'
      | 'borderBottomStyle'
      | 'borderBottomWidth'
      | 'borderBottomColor'
    >
  >;

export type BorderComplex = ComplexStyle<BorderBase>;

export function resolveBorderStyleDir(cfg: BorderComplex, suffix: keyof DirectionStyles | '' = ''): BorderCss {
  const base = suffix === '' ? cfg : cfg[suffix];
  const result = {} as BorderCss;
  const upperSuffix = _.capitalize(suffix);

  _.set(result, `border${upperSuffix}Style`, base?.style ?? BorderStyleEnum.Solid);
  _.set(result, `border${upperSuffix}Width`, `${base?.size?.value ?? 0}${base?.size?.unit ?? ''}`);
  _.set(result, `border${upperSuffix}Color`, base?.color);

  if (_.isEmpty(upperSuffix)) {
    _.set(result, `border-radius`, `${base?.radius?.value}${base?.radius?.unit}`);
  }

  return result;
}

export function resolveBorderStyle(cfg: BorderComplex): BorderCss {
  let base = resolveBorderStyleDir(cfg);

  Object.keys(cfg).forEach(i => {
    if (['left', 'right', 'top', 'bottom'].includes(i)) {
      base = _.merge({}, base, resolveBorderStyleDir(_.get(cfg, i), i as keyof DirectionStyles));
    }
  });

  return base;
}
