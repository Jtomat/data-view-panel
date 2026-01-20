import * as _ from 'lodash';
import type { ComplexStyle, UnitValue } from './utils';
import { resolveUnit } from './utils';

export type PaddingComplex = ComplexStyle<UnitValue>;

export type PaddingCss = Partial<
  Pick<CSSStyleDeclaration, 'padding' | 'paddingLeft' | 'paddingRight' | 'paddingTop' | 'paddingBottom'>
>;

export function resolvePaddingStyle(cfg: PaddingComplex): PaddingCss {
  const base = { padding: resolveUnit(cfg) };

  Object.keys(cfg).forEach(i => {
    if (['left', 'right', 'top', 'bottom'].includes(i)) {
      _.set(base, 'padding' + _.capitalize(i), resolveUnit(_.get(cfg, i)));
    }
  });

  return base;
}
