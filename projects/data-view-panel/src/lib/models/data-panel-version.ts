import type { DataGroup } from './data-group';

export interface DataPanelVersion {
  id: number;
  number: number;
  state: object;
  title: string;
  body: DataGroup;
}
