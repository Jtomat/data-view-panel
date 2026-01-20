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

export interface UnitValue {
  value: number;
  unit: UnitEnum;
}

export enum SelectionMode {
  Single = 'single',
  Multi = 'multi',
  None = 'none',
}

export type ComplexStyle<T extends object = any> = Partial<T> & DirectionStyles<T>;

export function resolveUnit(unit: Partial<UnitValue> | string): string {
  return typeof unit === 'string' ? unit : `${unit.value}${unit.unit}`;
}
