import type { DirectionStyles, Unit } from './utils';
import * as _ from 'lodash';

export type Margin = Unit | 'auto';

export type MarginComplex = Partial<DirectionStyles<Margin> & Margin>;

export type MarginCss = Partial<
  Pick<CSSStyleDeclaration, 'margin' | 'marginLeft' | 'marginRight' | 'marginTop' | 'marginBottom'>
>;

export function resolveMarinBase(margin: Partial<Margin>): string {
  if (typeof margin === 'string') {
    return margin;
  }

  if (!(margin?.value || margin?.unit)) {
    return undefined;
  }

  return `${margin?.value}${margin?.unit}`;
}

export function resolveMarginStyle(cfg: MarginComplex): MarginCss {
  const base = { margin: resolveMarinBase(cfg) };

  Object.keys(cfg).forEach(i => {
    if (['left', 'right', 'top', 'bottom'].includes(i)) {
      _.set(base, 'margin' + _.capitalize(i), resolveMarinBase(_.get(cfg, i)));
    }
  });

  return base;
}
