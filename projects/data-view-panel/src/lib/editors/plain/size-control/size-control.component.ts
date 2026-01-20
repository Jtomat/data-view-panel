import { Component, effect, HostBinding, model, signal } from '@angular/core';
import type { Unit } from '../../../css-configs/utils';
import { UnitEnum } from '../../../css-configs/utils';
import { DataPlotDirective } from '../../../structure';
import { FormsModule } from '@angular/forms';
import { DvpPlot, DvpPlotInput } from '../../../structure/data-plot/data-plot-meta-data';
import { JsonPipe } from '@angular/common';
import { PlainTextControlToken } from '../plain-text-control';

export const SizeControlToken = 'dvp-size-control';

const PlotOptions = { token: SizeControlToken, title: 'Поле размерности' };

@DvpPlot(PlotOptions)
@Component({
  selector: 'dvp-size-control',
  imports: [FormsModule, JsonPipe],
  standalone: true,
  templateUrl: './size-control.component.html',
  styleUrl: './size-control.component.scss',
})
export class SizeControlComponent extends DataPlotDirective<Unit> {
  @HostBinding('class.input-group')
  protected inputStyle = true;
  public override state = model({ value: 1, unit: UnitEnum.Px });
  protected unitList = Object.keys(UnitEnum);
  @DvpPlotInput({ title: 'Заголовок', token: PlainTextControlToken }, PlotOptions)
  public override title = model<string>();
  protected width = signal(1);
  protected unit = signal(UnitEnum.Px);

  protected valueChanged = effect(() => this.state.set({ value: this.width(), unit: this.unit() }));
}
