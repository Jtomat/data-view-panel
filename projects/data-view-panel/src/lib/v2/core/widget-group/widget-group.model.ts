import type { WidgetModel } from '../widget/widget.model';
import type { ComponentInputs } from '../utils/types';
import type { WidgetComponent } from '../widget';

export interface DashboardElementBbox {
  // ???
  width?: number;
  height?: number;
}

export interface WidgetGroupElement extends WidgetGroupModel {
  // ???
  bbox?: DashboardElementBbox;
  links?: WidgetInputLinks;
}

export type WidgetInputLinks<T extends WidgetComponent = WidgetComponent> = Record<keyof T, string>;

export interface WidgetGroupSettings {
  allowReorder?: boolean;
  children?: Array<WidgetGroupElement>;
  isIsolatedIn?: string;
}

export interface WidgetGroupModel<T = any> extends WidgetModel<T> {
  settings?: WidgetGroupSettings & ComponentInputs<Omit<T, 'settings'>>;
}
