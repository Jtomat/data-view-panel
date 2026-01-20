import type { ModelSignal, OnChanges, OnDestroy, OnInit, SimpleChanges } from '@angular/core';
import { HostBinding } from '@angular/core';
import { Input } from '@angular/core';
import { computed } from '@angular/core';
import { Output } from '@angular/core';
import { EventEmitter } from '@angular/core';
import { inject } from '@angular/core';
import { ElementRef } from '@angular/core';
import { effect } from '@angular/core';
import { Directive, input, model } from '@angular/core';
import type { DataPlotViewCfg } from './data-plot-meta-data';
import type { DataPlot, ServerSource } from '../../models';
import * as _ from 'lodash';
import type { InputMapType } from '../input-map';
import { resolveStyles } from '../../css-configs/utils';
import { StateStreamGatewayService } from '../services/state-stream-gateway.service';

@Directive({
  standalone: true,
})
export abstract class DataPlotDirective<T extends any = any, TConf extends DataPlot = DataPlot>
  implements OnInit, OnChanges, OnDestroy, InputMapType<Omit<DataPlot, 'id' | 'token' | 'listeners'>>
{
  @HostBinding('class.position-absolute')
  protected isPlot = true;
  @Input() public configuration: TConf = {} as TConf;

  @Output() public stateChanged = new EventEmitter<T>();

  /* public get dragZone(): HTMLDivElement {
       return this.dragHand()?.nativeElement ?? this.host.nativeElement;
     } */

  public title = model<string>(null);

  public source = input({} as ServerSource);

  public state = model<T>(null);

  public self: ElementRef<HTMLDivElement> = inject(ElementRef, { self: true });

  protected titleComputed = computed(() => (!_.isEmpty(this.title()) ? this.title() : this.configuration.title));

  protected host: ElementRef<HTMLDivElement> = inject(ElementRef, { host: true });
  // protected dragHand = viewChild<ElementRef<HTMLDivElement>>('dragHandle');
  protected resizeObserver = new ResizeObserver(() => this.onResize());
  protected stateService = inject(StateStreamGatewayService) ?? new StateStreamGatewayService();

  /* Разбито на две части из-за проблем с достижением состояния stable у сигнала
     Из-за этого toObservable не высылает значение */
  protected stateChange = effect(() => {
    this.stateService.emit(this.configuration.id, this.state());
    this.stateChanged.emit(this.state());
  });

  ngOnInit(): void {
    this.resizeObserver.observe(this.host.nativeElement);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if ('configuration' in changes) {
      this.updateStyles(this.configuration.view);

      if (!this.configuration.id) {
        this.configuration.id = _.uniqueId('plot_');
      }

      this.stateService.registerListener(this.configuration.id, this);

      if (this.configuration.inputs) {
        this.acceptConfigInputs();
      }

      if (this.configuration.listeners) {
        this.bindListeners();
      }
    }
  }

  ngOnDestroy(): void {
    this.unbindListeners();
    this.resizeObserver.unobserve(this.host.nativeElement);
  }

  protected acceptConfigInputs(): void {
    Object.keys(this.configuration.inputs).forEach(k => {
      const field = _.get(this, k) as ModelSignal<any>;

      field.set(this.configuration.inputs[k]);
    });
  }

  protected bindListeners(): void {
    // this.stateService.unregisterListener(this.configuration.id);
    Object.keys(this.configuration.listeners).forEach(k => {
      this.stateService.bindDirection(this.configuration.id, k, this.configuration.listeners[k]);
    });
  }

  protected unbindListeners(): void {
    this.stateService.unregisterListener(this.configuration.id);
  }

  protected onResize(): void {
    // empty
  }

  protected updateStyles(styles: DataPlotViewCfg): void {
    const styleMap = resolveStyles(styles);

    Object.keys(styleMap).forEach(k => {
      _.set(this.host.nativeElement.style, k, _.get(styleMap, k));
    });
  }
}
