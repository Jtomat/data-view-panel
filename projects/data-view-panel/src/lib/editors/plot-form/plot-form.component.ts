import { Component } from '@angular/core';
import type { DataGroupItem } from '@dvp';
import { DataGroupDirective } from '@dvp';
import { DvpPlot } from '../../structure/data-plot/data-plot-meta-data';
import type { Bbox } from '../../css-configs/utils';
import { DataTabGroupComponent } from '../../structure/data-tab-group/data-tab-group.component';

export const DynamicFormToken = 'dvp-plot-form';

const plotOptions = { token: DynamicFormToken, title: 'Группа форма' };

@DvpPlot(plotOptions)
@Component({
  selector: 'dvp-plot-form',
  imports: [DataTabGroupComponent],
  standalone: true,
  templateUrl: './plot-form.component.html',
  styleUrl: './plot-form.component.scss',
})
export class PlotFormComponent extends DataGroupDirective {
  protected calculatePosition(item: DataGroupItem): Bbox {
    return undefined;
  }
}
