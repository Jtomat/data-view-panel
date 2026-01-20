import type { AllowedSourceParam } from './allowed-source-param';

export interface ServerSource {
  id: number;
  title: string;
  path: string;
  params: Array<AllowedSourceParam>;
}
