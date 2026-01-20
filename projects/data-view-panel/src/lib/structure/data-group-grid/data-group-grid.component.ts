import { Component, computed, model } from '@angular/core';
import type { DataGroup, DataGroupItem } from '../../models';
import { DataGroupDirective } from '../data-group';
import { DvpPlot, DvpPlotInput } from '../data-plot/data-plot-meta-data';
import type { Bbox } from '../../css-configs/utils';
import type { DraggableOptions } from '../../typed-plain-draggable/plain-draggable';
import * as _ from 'lodash';
import { PlainNumberControlToken, PlainTextControlToken } from '../../editors';
import { provideStateGateway } from '../services/state-stream-gateway.service';
import { PlotRegisterService } from '../services/plot-register.service';

export type DataGridGroupItem = DataGroupItem & { size: Bbox };

export type DataGridGroup = DataGroup & {
  rows: number;
  cols: number;
  items: Array<DataGridGroupItem>;
};

export const DataGroupGridToken = 'dvp-data-grid-group';

const PlotOptions = { token: DataGroupGridToken, title: 'Группа-сетка' };

@DvpPlot(PlotOptions)
@Component({
  selector: 'dvp-data-group-grid',
  standalone: true,
  templateUrl: './data-group-grid.component.html',
  providers: [provideStateGateway()],
  styleUrl: './data-group-grid.component.scss',
})
export class DataGroupGridComponent<
  T extends object = object,
  TConf extends DataGridGroup = DataGridGroup,
> extends DataGroupDirective<T, TConf> {
  @DvpPlotInput({ title: 'Количество строк', token: PlainNumberControlToken }, PlotOptions)
  public rows = model<number>();
  @DvpPlotInput({ title: 'Количество столбцов', token: PlainNumberControlToken }, PlotOptions)
  public cols = model<number>();
  @DvpPlotInput({ title: 'Заголовок', token: PlainTextControlToken }, PlotOptions)
  public override title = model<string>(null);

  protected rowProxy = computed(() => Array.from({ length: this.rows() }));
  protected colProxy = computed(() => Array.from({ length: this.cols() }));

  // protected gridChange = effect(() => {
  /* this.configuration.items.forEach(i => {
         const dragInstance = this.itemDragList[i.id];
       
         if (dragInstance && this.rows() && this.cols()) {
           dragInstance.setOptions(this.draggableOptions(i as DataGridGroupItem));
         }
       }); */
  // });

  protected override itemStyleCfg(item: DataGridGroupItem): Partial<CSSStyleDeclaration> {
    const colInt = 100 / this.cols();
    const rowInt = 100 / this.rows();

    const base: Partial<CSSStyleDeclaration> = {
      width: `${colInt * item.size.width}%`,
      height: `${rowInt * item.size.height}%`,
      left: `${colInt * item.size.x}%`,
      top: `${rowInt * item.size.y}%`,
    };

    if (PlotRegisterService.getComponent(item.token) instanceof DataGroupDirective) {
      base.position = 'absolute !important';
    }

    return base;
  }

  protected override draggableOptions(item: DataGridGroupItem): Partial<DraggableOptions> {
    return {
      onDragEnd: a => this.bindDragEnd(item, a),
      onDragStart: () => this.bindDragStart(item),
      snap: {
        gravity: 5,
        x: { step: `${100 / this.cols()}%` },
        y: { step: `${100 / this.rows()}%` },
      },
    };
  }

  protected override onResize(): void {
    this.configuration.items.forEach(i => {
      this.draggableOptions(i as DataGridGroupItem);
      this.updateStylesFor(i as DataGridGroupItem);
    });
  }

  protected bindDragEnd(item: DataGridGroupItem, bbox: { left: number; top: number }): void {
    const rect = this.host.nativeElement.getBoundingClientRect();
    const el = this.itemRec[item.id];
    const gridWidthUnit = rect.width / this.cols();
    const gridHeightUnit = rect.height / this.rows();

    item.size.y = _.round(el.instance['host'].nativeElement.offsetTop / gridHeightUnit);
    item.size.x = _.round(el.instance['host'].nativeElement.offsetLeft / gridWidthUnit);

    this.updateStylesFor(item);
  }

  protected bindDragStart(item: DataGridGroupItem): void {
    const rect = this.host.nativeElement.getBoundingClientRect();

    const gridWidthUnit = rect.width / this.cols();
    const gridHeightUnit = rect.height / this.rows();

    const el = this.itemRec[item.id];

    el.instance['host'].nativeElement.style.top = `${item.size.y * gridHeightUnit}px`;
    el.instance['host'].nativeElement.style.left = `${item.size.x * gridWidthUnit}px`;
  }

  protected calculatePosition(item: DataGridGroupItem): Bbox {
    const rect = this.host.nativeElement.getBoundingClientRect();

    const gridWidthUnit = rect.width / this.cols();
    const gridHeightUnit = rect.height / this.rows();

    return { x: item.size.x * gridWidthUnit, y: item.size.y * gridHeightUnit };
  }
}
