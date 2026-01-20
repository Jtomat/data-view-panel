import { Component, HostBinding, model } from '@angular/core';
import { DataPlotDirective } from '../../../structure';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DvpPlot, DvpPlotInput } from '../../../structure/data-plot/data-plot-meta-data';
import { PlainTextControlToken } from '../plain-text-control';

export const ColorPickerControlToken = 'dvp-color-picker-control';

const PlotOptions = { token: ColorPickerControlToken, title: 'Выбор цвета' };

@DvpPlot(PlotOptions)
@Component({
  selector: 'dvp-color-picker-control',
  imports: [ReactiveFormsModule, FormsModule],
  standalone: true,
  templateUrl: './color-picker-control.component.html',
  styleUrl: './color-picker-control.component.scss',
})
export class ColorPickerControlComponent extends DataPlotDirective<string> {
  @HostBinding('class.input-group')
  protected inputStyle = true;
  @DvpPlotInput({ title: 'Заголовок', token: PlainTextControlToken }, PlotOptions)
  public override title = model<string>();
}
