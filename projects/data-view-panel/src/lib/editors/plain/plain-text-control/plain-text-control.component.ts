import { Component, HostBinding, model } from '@angular/core';
import { DataPlotDirective } from '../../../structure';
import { DvpPlot, DvpPlotInput } from '../../../structure/data-plot/data-plot-meta-data';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

export const PlainTextControlToken = 'dvp-plain-text-control';

const PlotOptions = { token: PlainTextControlToken, title: 'Примитивное текстовое поле' };

@DvpPlot(PlotOptions)
@Component({
  selector: 'dvp-plain-text-control',
  standalone: true,
  templateUrl: './plain-text-control.component.html',
  styleUrl: './plain-text-control.component.scss',
  imports: [FormsModule, ReactiveFormsModule],
})
export class PlainTextControlComponent extends DataPlotDirective<string> {
  @HostBinding('class.input-group')
  protected inputStyle = true;
  @DvpPlotInput({ title: 'Заголовок', token: PlainTextControlToken }, PlotOptions)
  public override title = model<string>();
}
