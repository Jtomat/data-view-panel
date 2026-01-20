import type { DataGroupItem, DataPlot } from '../../models';
import * as _ from 'lodash';
// import { DataGroupBlockToken } from './data-group-block';
import { UnitEnum } from '../../css-configs/utils';

export const hiddenTokenSymbol = Symbol('_token');

export interface CmpHiddenMetaData extends Object {
  [hiddenTokenSymbol]?: string;
}

export interface RegisterPlotMetaData {
  cmp: any;
  title: string;
}

export type InputCmpOptions = Record<string, DataGroupItem>;

// eslint-disable-next-line @typescript-eslint/no-extraneous-class
export abstract class PlotRegisterService {
  static componentRegister: Record<string, RegisterPlotMetaData> = {};
  static inputRegister: Record<string, InputCmpOptions> = {};

  public static getTokenOf(cmp: CmpHiddenMetaData): string {
    return _.get(cmp, hiddenTokenSymbol);
  }

  public static getCmpList(): Array<RegisterPlotMetaData> {
    return Object.values(this.componentRegister);
  }

  public static addComponent(cmpToken: string, title: string, cmp: CmpHiddenMetaData): void {
    if (cmpToken in this.componentRegister) {
      return;
      /* throw new Error(
           `Token ${cmpToken} already registered for component ${this.componentRegister[cmpToken].constructor.name}`,
         ); */
    }

    this.componentRegister[cmpToken] = { cmp, title };
    _.set(cmp, hiddenTokenSymbol, cmpToken);
  }

  public static addInputToComponent(cmp: CmpHiddenMetaData, tokenInput: string, opt: DataPlot): void {
    const cmpToken = this.getTokenOf(cmp) ?? this.getTokenOf(cmp.constructor);

    if (!this.inputRegister[cmpToken]) {
      this.inputRegister[cmpToken] = {};
    }

    this.inputRegister[cmpToken][tokenInput] = { ...opt, argument: tokenInput };
  }

  public static getInputsForToken(cmpToken: string): DataGroupItem {
    return this.getInputsForComponent(this.getComponent(cmpToken));
  }

  public static getInputsForComponent(cmp: string): DataGroupItem {
    const inputMap = this.inputRegister[this.getTokenOf(cmp)];

    if (!inputMap) {
      return { items: [] } as DataGroupItem;
    }

    const items = Object.keys(inputMap).map(k =>
      _.merge(inputMap[k], { view: { margin: { bottom: { value: 1, unit: UnitEnum.Rem } } } } as DataGroupItem),
    );

    if (!this.componentRegister['dvp-group-block']) {
      // this.addComponent(DataGroupBlockToken, '', DataGroupBlockComponent);
    }

    const group: DataGroupItem = {
      argument: 'inputs',
      token: 'dvp-group-block',
      title: 'Inputs',
      view: { margin: { value: 1, unit: UnitEnum.Rem } },
      items,
    };

    return group;
  }

  public static getComponent(cmpToken: string | undefined): any {
    if (!cmpToken) {
      return null;
    }

    return this.componentRegister[cmpToken].cmp;
  }

  public static getTitle(cmpToken: string | undefined): any {
    if (!cmpToken) {
      return null;
    }

    return this.componentRegister[cmpToken].title;
  }
}
