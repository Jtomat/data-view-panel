import type { BorderComplex } from '../../css-configs/border';
import type { TextBase } from '../../css-configs/text';
import type { TypeDecorator } from '@angular/core';
import { PlotRegisterService } from '../services/plot-register.service';
import type { MarginComplex } from '../../css-configs/margin';
import type { PaddingComplex } from '../../css-configs/padding';
import type { DataPlot } from '../../models';
import type { Boundaries } from '../../css-configs/boudary';

export interface InputParam {
  title?: string;
  description?: string;
  dataType: any;
  isRequired?: boolean;
  source?: any;
}

export interface DataPlotViewCfg {
  border?: BorderComplex;
  title?: TextBase;
  margin?: MarginComplex;
  padding?: PaddingComplex;
  boundaries?: Boundaries;
}

export interface DataPlotMetaData {
  dataType: any;
  inputs?: Record<string, InputParam>;
}

export interface DvpPlotOptions {
  token: string;
  title: string;
}

// eslint-disable-next-line @typescript-eslint/naming-convention
export function DvpPlot(options: DvpPlotOptions): TypeDecorator {
  // eslint-disable-next-line prefer-arrow/prefer-arrow-functions
  return function (target: Object, propertyName: string, descriptor: PropertyDescriptor) {
    PlotRegisterService.addComponent(options.token, options?.title, target);

    /* DvpPlotInput({
         token: 'dvp-plain-text-control',
         title: 'Title',
         view: { margin: '1rem' },
       })(target, 'title', null); */
  } as TypeDecorator;
}

// eslint-disable-next-line @typescript-eslint/naming-convention
export function DvpPlotInput(options: DataPlot, reserveCmp?: DvpPlotOptions): TypeDecorator {
  // eslint-disable-next-line prefer-arrow/prefer-arrow-functions
  return function (target: Object, propertyName: string, descriptor: PropertyDescriptor) {
    if (reserveCmp && !PlotRegisterService.getTokenOf(target)) {
      PlotRegisterService.addComponent(reserveCmp.token, reserveCmp?.title, target.constructor);
    }

    PlotRegisterService.addInputToComponent(target, propertyName, options);
  } as TypeDecorator;
}
