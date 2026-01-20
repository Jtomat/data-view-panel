import { Component, model } from '@angular/core';
import { NumberInputComponent } from '../number-input/number-input.component';
import { UnitEnum } from '../../../core/utils/css-styling/utils';
import type { DashboardGrid } from '../../../core/widget-group/dashboard/dashboard.model';

@Component({
  selector: 'dvp-grid-input',
  imports: [NumberInputComponent],
  templateUrl: './grid-input.component.html',
  styleUrl: './grid-input.component.scss',
})
export class GridInputComponent {
  public data = model<DashboardGrid>({ rows: 1, columns: 1, gap: { value: 0, unit: UnitEnum.Rem } });
}
