import { EventEmitter, Injectable } from '@angular/core';

/** Примитивный сервис, выступающий в качестве шины данных для {@link PlotGroupDirective группы}
 * и элементов одного уровня.
 * <p> Необходимо выполнить inject для любого элемента {@link PlotElementDirective элемента}, но как
 * опциональный параметр. При наличии синхронизировать все значения через него.
 * <p> В {@link PlotGroupDirective группе} создается дополнительная собственная шина для вложенных элементов.
 * Родительская выступает связующим звеном с иерархией. */
@Injectable()
export class ValueStreamManagerService<TV = any> {
  /** Событие изменения значения в шине. */
  public readonly stateChange = new EventEmitter<TV>();
  /** Суммарна значение шины данных. */
  public readonly state = {} as TV;
  /** Отправить изменения в шину. Вызывает срабатывание {@link stateChange события изменения}.
   * @param key - ключ поле
   * @param value - значение для установки */
  emit<TK extends keyof TV = keyof TV>(key: TK, value: TV[TK]): void {
    this.state[key] = value;
    this.stateChange.emit(this.state);
  }
}
