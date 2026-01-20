import type { DataPlotViewCfg } from '../structure/data-plot/data-plot-meta-data';

export interface DataPlot {
  id?: string;
  token?: string;
  title?: string;
  view?: DataPlotViewCfg;
  inputs?: Record<string, any>;
  // Поле :: Имя\ID Источника
  listeners?: Record<string, string>;
}
