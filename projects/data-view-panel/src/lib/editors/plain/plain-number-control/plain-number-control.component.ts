import { Component, effect, HostBinding, model } from '@angular/core';
import { DataPlotDirective } from '../../../structure';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DvpPlot, DvpPlotInput } from '../../../structure/data-plot/data-plot-meta-data';
import type { DataPlot } from '../../../models';
import { PlainTextControlToken } from '../plain-text-control';
import * as _ from 'lodash';

export const PlainNumberControlToken = 'dvp-plain-number-control';

export type NumberDataPlot = { round: number } & DataPlot;

const plotOptions = { token: PlainNumberControlToken, title: 'Примитивное числовое поле' };

@DvpPlot(plotOptions)
@Component({
  selector: 'dvp-plain-number-control',
  standalone: true,
  templateUrl: './plain-number-control.component.html',
  styleUrl: './plain-number-control.component.scss',
  imports: [FormsModule, ReactiveFormsModule],
})
export class PlainNumberControlComponent<TConf extends NumberDataPlot = NumberDataPlot> extends DataPlotDirective<
  number,
  TConf
> {
  @HostBinding('class.input-group')
  protected inputStyle = true;

  @DvpPlotInput({ title: 'Максимальная точность', token: PlainNumberControlToken }, plotOptions)
  public forceRound = model<number>();

  @DvpPlotInput({ title: 'Минимум', token: PlainNumberControlToken }, plotOptions)
  public min = model<number>(null);

  @DvpPlotInput({ title: 'Максимум', token: PlainNumberControlToken }, plotOptions)
  public max = model<number>();

  @DvpPlotInput({ title: 'Заголовок', token: PlainTextControlToken }, plotOptions)
  public override title = model<string>();

  protected formatChange = effect(() => {
    let value = this.state();

    if (this.max() < value) {
      value = this.max();
    }

    if (this.min() > value) {
      value = this.min();
    }

    if (!_.isNil(this.forceRound())) {
      value = _.round(value, this.forceRound());
    }

    this.state.set(value);
  });
}
