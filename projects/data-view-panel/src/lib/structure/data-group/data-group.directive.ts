import type { ComponentRef, ElementRef, Signal, SimpleChanges, OnChanges, OnDestroy } from '@angular/core';
import { model } from '@angular/core';
import { Injector } from '@angular/core';
import { viewChild } from '@angular/core';
import { ViewContainerRef } from '@angular/core';
import { inject } from '@angular/core';
import { Directive } from '@angular/core';
import type { DataGroup, DataGroupItem } from '../../models';
import { PlotRegisterService } from '../services/plot-register.service';
import { DataPlotDirective } from '../data-plot';
import type { Observable } from 'rxjs';
import { merge, Subscription, tap } from 'rxjs';
import * as _ from 'lodash';
import type { DraggableOptions } from '../../typed-plain-draggable/plain-draggable';
import type { Bbox } from '../../css-configs/utils';

@Directive({
  standalone: true,
})
export abstract class DataGroupDirective<T extends object = object, TConf extends DataGroup = DataGroup>
  extends DataPlotDirective<T, TConf>
  implements OnChanges, OnDestroy
{
  public get items(): Array<DataPlotDirective> {
    return Object.keys(this.itemRec).map(i => this.itemRec[i].instance);
  }

  /* @Input() public allowDragSelf = false;
     @Input() public allowDragChildren = false; */
  public override state = model<T>({} as T);

  protected signalMap: Record<string | number, Signal<any>> = {};

  protected override isPlot = false;
  protected container = viewChild<ElementRef<HTMLDivElement>>('container');
  protected vcr = inject(ViewContainerRef);
  protected injector = inject(Injector);
  protected childrenEvents = new Subscription();
  // protected itemDragList: Record<string | number, PlainDraggable> = {};
  protected itemRec: Record<string | number, ComponentRef<DataPlotDirective>> = {};

  override ngOnChanges(changes: SimpleChanges): void {
    super.ngOnChanges(changes);

    if ('configuration' in changes) {
      this.buildItems(this.configuration.items);
    }
  }

  override ngOnDestroy(): void {
    super.ngOnDestroy();
    Object.keys(this.itemRec).forEach(k => this.itemRec[k].destroy());
  }

  protected draggableOptions(item: DataGroupItem): Partial<DraggableOptions> {
    return {};
  }

  protected buildItems(items: Array<DataGroupItem>): void {
    this.signalMap = {};

    while (this.container().nativeElement.firstChild) {
      const child = this.container().nativeElement.firstChild;

      this.container().nativeElement.removeChild(child);
      child.remove();
    }

    if (!items) {
      return;
    }

    const listeners: Array<Observable<any>> = [];

    items.forEach(item => {
      let cmp: ComponentRef<DataPlotDirective>;

      item.id ??= _.uniqueId('plot_');

      if (!this.itemRec[item.id]) {
        cmp = this.vcr.createComponent(PlotRegisterService.getComponent(item.token), { injector: this.injector });
      } else {
        cmp = this.itemRec[item.id];
      }

      cmp.setInput('configuration', { ...item });

      const state = _.get(this.state(), item.argument);

      if (!_.isNil(state)) {
        cmp.setInput('state', state);
      }

      this.itemRec[item.id] = cmp;

      listeners.push(cmp.instance.stateChanged.pipe(tap(value => this.updateStateField(item.argument, value))));
      this.container().nativeElement.append(cmp.location.nativeElement);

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

      this.updateStylesFor(item);
    });
    this.childrenEvents.add(merge(...listeners).subscribe());
  }

  protected updateStateField(field: keyof T | string, value: T[keyof T]): void {
    this.state.update(state => {
      state ??= {} as T;
      _.set(state as object, field, value);
      return state;
    });
    this.stateChanged.emit(this.state());
  }

  protected updateStylesFor(item: DataGroupItem): void {
    const style = this.itemStyleCfg(item);

    Object.keys(style).forEach(k => {
      if (this.itemRec[item.id]) {
        _.set(this.itemRec[item.id].instance['host'].nativeElement.style, k, _.get(style, k));
      }
    });
  }

  protected setItemPosition(item: DataGroupItem): void {
    /* const drag = this.itemDragList[item.id];
       
       if (drag) {
         const position = this.calculatePosition(item);
       
         drag.setOptions({ left: position?.x, top: position?.y });
       } */
  }

  protected abstract calculatePosition(item: DataGroupItem): Bbox;

  protected itemStyleCfg(item: DataGroupItem): Partial<CSSStyleDeclaration> {
    return {};
  }
}
