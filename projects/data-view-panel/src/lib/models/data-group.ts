import type { DataPlot } from './data-plot';
import type { DataGroupViewCfg } from './data-group-view-cfg';

export type DataGroupItem = (DataGroup & { argument: string }) | (DataPlot & { argument: string });

export interface DataGroup extends DataPlot {
  view?: DataGroupViewCfg;
  items?: Array<DataGroupItem>;
}
