import type { UnitValue } from '../../utils/css-styling/utils';
import type { WidgetGroupModel, WidgetGroupSettings } from '../widget-group.model';

export interface DashboardGrid {
  rows?: number;
  columns?: number;
  gap?: UnitValue | string;
}

export interface DashboardSettings extends WidgetGroupSettings {
  grid?: DashboardGrid;
}

export interface DashboardModel extends WidgetGroupModel {
  settings?: DashboardSettings;
}
