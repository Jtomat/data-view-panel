import {
  Component,
  type ComponentRef,
  effect,
  type ElementRef,
  inject,
  model,
  type OnChanges,
  type SimpleChanges,
  viewChild,
  ViewContainerRef,
} from '@angular/core';
import { provideStateGateway } from '../../structure/services/state-stream-gateway.service';
import { DataGroupDirective, DataPlotDirective, PlotRegisterService } from '../../structure';
import type { DataPlot } from '../../models';
import * as _ from 'lodash';
import { PlainDraggable } from '../../typed-plain-draggable/plain-draggable';
import { JsonPipe } from '@angular/common';

export interface PlotTree {
  cmp: DataPlotDirective;
  items: PlotTree[];
}

@Component({
  selector: 'dvp-editor-plot-zone',
  imports: [JsonPipe],
  standalone: true,
  providers: [provideStateGateway()],
  templateUrl: './editor-plot-zone.component.html',
  styleUrl: './editor-plot-zone.component.scss',
})
export class EditorPlotZoneComponent extends DataPlotDirective<DataPlot> implements OnChanges {
  public allowDragging = model(false);

  protected cmpRec: ComponentRef<DataPlotDirective>;
  protected container = viewChild<ElementRef<HTMLDivElement>>('container');
  protected vcr = inject(ViewContainerRef);
  protected dragReg: Record<string, PlainDraggable> = {};

  /* Разбито на две части из-за проблем с достижением состояния stable у сигнала
 Из-за этого toObservable не высылает значение */
  protected override stateChange = effect(() => {
    this.updateForm();
    this.stateService.emit(this.configuration.id, this.state());
    this.stateChanged.emit(this.state());
  });

  override ngOnChanges(changes: SimpleChanges): void {
    super.ngOnChanges(changes);

    if ('state' in changes) {
      this.updateForm();
    }
  }

  protected updateState(): void {
    this.state.set(this.cmpRec.instance.configuration);
  }

  protected setDrag(item: PlotTree): void {
    const cmp = item.cmp;

    if (!this.dragReg[cmp.configuration.id]) {
      const draggable = new PlainDraggable(cmp.self.nativeElement, { leftTop: true });

      this.dragReg[cmp.configuration.id] = draggable;

      /* draggable.setOptions({
           handle: cmp.instance.dragZone,
           containment: this.container().nativeElement,
           ...this.draggableOptions(item),
         }); */
    }
    /* if (this.allowDragChildren && !this.itemDragList[item.id]) {
         const draggable = new PlainDraggable(cmp.instance['host'].nativeElement, { leftTop: true });

         this.itemDragList[item.id] = draggable;

         draggable.setOptions({
           handle: cmp.instance.dragZone,
           containment: this.container().nativeElement,
           ...this.draggableOptions(item),
         });

         this.setItemPosition(item);
       } */
    /* if (cmp.instance instanceof DataGroupDirective) {
         cmp.setInput('allowDragChildren', this.allowDragChildren);
         cmp.setInput('allowDragSelf', this.allowDragChildren);
       } */
  }

  protected treeStructureOf(cmp: DataPlotDirective): PlotTree {
    if (cmp instanceof DataGroupDirective) {
      return {
        cmp: cmp,
        items: cmp.items.map(i => this.treeStructureOf(i)),
      };
    } else {
      return {
        cmp: cmp,
        items: [],
      };
    }
  }

  protected updateForm(): void {
    while (this.container().nativeElement.firstChild) {
      this.container().nativeElement.removeChild(this.container().nativeElement.firstChild);
    }

    if (this.cmpRec) {
      this.cmpRec.destroy();
    }

    if (this.state().token) {
      const cmpClass = PlotRegisterService.getComponent(this.state().token);

      const cmp = this.vcr.createComponent<DataPlotDirective>(cmpClass);

      cmp.setInput('configuration', this.state());
      Object.keys(this.state().inputs).forEach(k => {
        cmp.setInput(k, _.get(this.state().inputs, k));
      });
      this.cmpRec = cmp;

      if (cmp.instance instanceof DataGroupDirective) {
        // todo: найти способ понять когда все подгрузилось, может флаг на onInit, И через него onChanges проверять
        setTimeout(() => {
          cmp.setInput('allowDragChildren', true);
        }, 100);
      }

      this.container().nativeElement.append(cmp.location.nativeElement);
    }
  }
}
