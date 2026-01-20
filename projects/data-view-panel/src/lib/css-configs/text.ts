import type { ComplexStyle, UnitEnum } from './utils';

export enum FontWeightEnum {
  Normal = 'normal',
  Bold = 'bold',
  Bolder = 'bolder',
}

export interface TextBase {
  color: string;
  fontSize: number;
  weight: FontWeightEnum;
  fontUnit: UnitEnum;
  fontFamily: string;
}
export type TextComplex = ComplexStyle<TextBase>;
