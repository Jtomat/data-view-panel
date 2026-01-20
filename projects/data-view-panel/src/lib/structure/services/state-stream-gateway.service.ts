import type { ModelSignal, OnDestroy, StaticProvider } from '@angular/core';
import { inject } from '@angular/core';
import { EventEmitter, Injectable } from '@angular/core';
import type { DataPlotDirective } from '../data-plot/data-plot.directive';
import type { DirectionBind, StateStreamMsg } from '../../models/plot-param-listener';
import * as _ from 'lodash';

@Injectable()
export class StateStreamGatewayService implements OnDestroy {
  readonly stateStream = new EventEmitter<StateStreamMsg>();
  // Направления связей :: Список слушателей
  directionRegister: Record<string, Array<DirectionBind>> = {};
  // Слушатели
  listenersRegister: Record<string, DataPlotDirective> = {};
  static count = 0;
  static list: Record<number, any> = {};
  protected index = 0;
  constructor() {
    // todo: delete after tracking
    this.index = StateStreamGatewayService.count++;
    StateStreamGatewayService.list[this.index] = this;
    console.log(StateStreamGatewayService.list);
  }

  /**
   * todo: add full destroy event based on empty connections list
   */
  ngOnDestroy(): void {
    StateStreamGatewayService.list[this.index] = undefined;
  }

  emit<T = any>(sender: string, state: T): void {
    // todo: need stable state check
    this.directionRegister[sender]?.forEach(i => {
      (_.get(this.listenersRegister[i.name], i.inputName) as ModelSignal<any>)?.set(state);
      console.log(sender, i.inputName, state);
    });

    // this.stateStream.emit({ sender, state });
  }

  registerListener(name: string, listener: DataPlotDirective): void {
    this.listenersRegister[name] = listener;
  }

  bindDirection(name: string, inputName: string, sourceName: string): void {
    if (!this.directionRegister[sourceName]) {
      this.directionRegister[sourceName] = [];
    }

    this.directionRegister[sourceName].push({ name, inputName });
  }

  unbindDirection(name: string, inputName: string, sourceName: string): void {
    this.directionRegister[sourceName] = this.directionRegister[sourceName].filter(
      i => i.name !== name && i.inputName !== inputName,
    );
  }

  unregisterListener(name: string): void {
    this.listenersRegister[name] = undefined;
  }
}

export function provideStateGateway(): StaticProvider {
  return {
    provide: StateStreamGatewayService,
    useFactory: () => {
      const service = inject(StateStreamGatewayService, { skipSelf: true, optional: true });

      return service || new StateStreamGatewayService();
    },
  };
}
