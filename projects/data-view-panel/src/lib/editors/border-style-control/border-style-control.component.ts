import { Component, HostBinding, model } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DataPlotDirective } from '../../structure/data-plot/data-plot.directive';
import { BorderStyleEnum } from '../../css-configs/border';
import { DvpPlot, DvpPlotInput } from '../../structure/data-plot/data-plot-meta-data';
import { PlainTextControlToken } from '../plain/plain-text-control';

export const BorderStyleControlToken = 'dvp-border-style-control';

const PlotOptions = { token: BorderStyleControlToken, title: 'Стиль границы' };

@DvpPlot(PlotOptions)
@Component({
  selector: 'dvp-border-style-control',
  imports: [FormsModule],
  standalone: true,
  templateUrl: './border-style-control.component.html',
  styleUrl: './border-style-control.component.scss',
})
export class BorderStyleControlComponent extends DataPlotDirective<BorderStyleEnum> {
  @HostBinding('class.input-group')
  protected inputStyle = true;
  protected styleList = Object.keys(BorderStyleEnum);
  @DvpPlotInput({ title: 'Заголовок', token: PlainTextControlToken }, PlotOptions)
  public override title = model<string>();
}
