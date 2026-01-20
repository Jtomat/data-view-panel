import { Component, HostBinding, model } from '@angular/core';
import type { RegisterPlotMetaData } from '../../structure/services/plot-register.service';
import { PlotRegisterService } from '../../structure/services/plot-register.service';
import { DataPlotDirective, DvpPlot } from '../../structure';

export const PlotListToken = 'dvp-plot-list';

const PlotOptions = { token: PlotListToken, title: 'Список элементов' };

@DvpPlot(PlotOptions)
@Component({
  selector: 'dvp-plot-list',
  standalone: true,
  templateUrl: './plot-list.component.html',
  styleUrl: './plot-list.component.scss',
})
export class PlotListComponent extends DataPlotDirective<Array<RegisterPlotMetaData>> {
  @HostBinding('class.list-group')
  protected listStyle = true;

  selection: 'multi' | 'single' | 'none' = 'single';
  override state = model<Array<RegisterPlotMetaData>>([]);
  protected plots: Array<RegisterPlotMetaData> = PlotRegisterService.getCmpList();
  protected selected: Array<RegisterPlotMetaData> = [];

  protected sendSelection(plot: RegisterPlotMetaData): void {
    if (this.isSelected(plot)) {
      this.state.set(this.state().filter(i => i !== plot));
    } else {
      if (this.selection === 'single') {
        this.state.set([plot]);
      }

      if (this.selection === 'multi') {
        this.state.set([...this.state(), plot]);
      }
    }
  }

  protected isSelected(plot: RegisterPlotMetaData): boolean {
    return this.state().includes(plot);
  }
}
