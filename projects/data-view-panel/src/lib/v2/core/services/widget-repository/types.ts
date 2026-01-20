import type { WidgetComponent } from '../../widget';

export interface WidgetMetadata {
  token: string;
  name?: string;
  info?: string;
}

export interface SettingMetadata {
  name: string;
  inputCmp: string;
}

// TODO: Очень сильно подумать над необходимостью
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export class WidgetToken<T extends WidgetComponent = WidgetComponent> {
  private innerToken: string;

  constructor(token: string) {
    this.innerToken = token;
  }
}
