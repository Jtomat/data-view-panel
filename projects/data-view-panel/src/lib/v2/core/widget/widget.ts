import { computed, Directive, effect, EventEmitter, HostBinding, input, model, output } from '@angular/core';

export enum WidgetStatus {
  Stable = 'STABLE',
  Loading = 'LOADING',
  Invalid = 'INVALID',
}

/** Директива базового функционала виджета */
@Directive()
export abstract class WidgetComponent<TValue = any> {
  @HostBinding('class.dvp-widget')
  // Применять ли базовые стили виджетов
  protected defaultClass = true;
  // Данные виджета
  public data = model<TValue>(null);
  // Поток событий изменения значений. Возможна замены иным потоком.
  public dataChanged = input(new EventEmitter<TValue>());
  // Статус состояния виджета
  public status = computed(() => this._status());
  // Поток событий изменения статуса состояния. Возможна замены иным потоком.
  public statusChanged = input(new EventEmitter<WidgetStatus>());
  protected dataChange = effect(() => {
    this.dataChanged().emit(this.data());
  });
  protected statusChange = effect(() => {
    this.statusChanged().emit(this._status());
  });
  // Внутренний статус, изолирован во избежание внешней установки
  protected _status = model<WidgetStatus>(WidgetStatus.Stable);
}
