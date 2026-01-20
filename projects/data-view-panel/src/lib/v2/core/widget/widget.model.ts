import type { ComponentInputs } from '../utils/types';
import type { BorderComplex } from '../utils/css-styling/border';
import { BorderStyleEnum } from '../utils/css-styling/border';
import type { PaddingComplex } from '../utils/css-styling/padding';
import { UnitEnum } from '../utils/css-styling/utils';

export interface WidgetContainerSettings {
  label?: string;
  padding?: PaddingComplex;
  border?: BorderComplex;
  allowSettings?: boolean;
}

export interface WidgetModel<T = any> {
  id?: string;
  // ссылка-токен
  contentToken: string;
  settings?: ComponentInputs<Omit<T, 'settings'>>;
  container?: WidgetContainerSettings;
}

export const DEFAULT_CONTAINER: WidgetContainerSettings = {
  padding: { unit: UnitEnum.Rem, value: 1 },
  border: { size: { unit: UnitEnum.Px, value: 1 }, style: BorderStyleEnum.Solid },
};
