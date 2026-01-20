import type { DataPlotViewCfg } from '../structure/data-plot/data-plot-meta-data';

export enum DisplayMode {
  Block = 'block',
  Flex = 'flex',
}

export interface GridCfg {
  rows: number;
  columns: number;
}

export interface FlexDfg {
  direction: 'column' | 'row';
  justify: 'space-between' | 'space-around' | 'center';
}

export interface Border {
  color: string;
  widthLeft: number;
  widthRight: number;
  widthTop: number;
  widthBottom: number;
}

export interface DataGroupViewCfg extends DataPlotViewCfg {}

/* display?: DisplayMode;
   grid?: GridCfg;
   flex?: FlexDfg;
   showTitle?: boolean; */
