import { Component, effect, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DataPlotDirective } from '../../structure/data-plot/data-plot.directive';
import type { BorderBase } from '../../css-configs/border';
import { BorderStyleEnum } from '../../css-configs/border';
import type { DataPlotMetaData } from '../../structure/data-plot/data-plot-meta-data';
import { DvpPlot } from '../../structure/data-plot/data-plot-meta-data';
import { JsonPipe } from '@angular/common';
import type { Unit } from '../../css-configs/utils';
import { ColorPickerControlComponent } from '../plain/color-picker-control/color-picker-control.component';
import { BorderStyleControlComponent } from '../border-style-control/border-style-control.component';
import { SizeControlComponent } from '../plain/size-control/size-control.component';
import { PlainTextControlComponent } from '../plain/plain-text-control';

export interface MetaData extends DataPlotMetaData {
  dataType: BorderBase;
}

@DvpPlot({ token: 'border-base-control', title: 'Базовый блок границы' })
@Component({
  selector: 'dvp-border-base-control',
  standalone: true,
  imports: [
    FormsModule,
    JsonPipe,
    ColorPickerControlComponent,
    BorderStyleControlComponent,
    SizeControlComponent,
    PlainTextControlComponent,
  ],
  templateUrl: './border-base-control.component.html',
  styleUrl: './border-base-control.component.scss',
})
export class BorderBaseControlComponent extends DataPlotDirective<BorderBase> {
  protected color = signal('');
  protected style = signal(BorderStyleEnum.Solid);
  protected size = signal({} as Unit);

  protected colorChanged = effect(() =>
    this.state.update(value => {
      value.color = this.color();
      return value;
    }),
  );
  protected styleChanged = effect(() =>
    this.state.update(value => {
      value.style = this.style();
      return value;
    }),
  );
  protected sizeChanged = effect(() =>
    this.state.update(value => {
      value.size = this.size();
      return value;
    }),
  );
}
