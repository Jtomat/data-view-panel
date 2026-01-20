import { Directive, model } from '@angular/core';

import type { WidgetGroupElement, WidgetGroupSettings } from './widget-group.model';
import * as _ from 'lodash';
import type { InputSignalMap } from '../utils/types';
import { WidgetComponent, WidgetStatus } from '../widget/widget';
import { WidgetRepositoryService } from '../services/widget-repository';

/** Базовый класс виджетов-группы. Реализует логику управления состояниями детей. */
@Directive()
export abstract class WidgetGroupComponent<T extends object = any>
  extends WidgetComponent<T>
  implements InputSignalMap<WidgetGroupSettings>
{
  /** Модели дочерних виджетов */
  public children = model<WidgetGroupElement[]>([]);
  /** Отдельном поле для хранения данных группы */
  public isIsolatedIn = model<string>(null);
  /** Доступно ли перемещение блоков. По умолчанию true */
  public allowReorder = model<boolean>(true);
  /** Перечень статусов состояния дочерних элементов. */
  protected childrenState: Record<string, WidgetStatus> = {};

  /** Обновить состояния дочернего элемента */
  protected updateChildState(child: WidgetGroupElement, status: WidgetStatus): void {
    this.childrenState[child.id] = status;
    if(this.checkStateByChildren(WidgetStatus.Loading)) {
      this._status.set(WidgetStatus.Loading)
    } else {
      if (this.checkStateByChildren(WidgetStatus.Invalid)) {
        this._status.set(WidgetStatus.Invalid)
      } else {
        if (this.checkStateByChildren(WidgetStatus.Stable)) {
          this._status.set(WidgetStatus.Stable)
        }
      }
    }
  }

  /** Проверка несоответствия текущего статуса и его наличия в дочерних */
  protected checkStateByChildren(state: WidgetStatus): boolean {
    return Object.values(this.childrenState).some(s=> s === state) && this._status() !== state;
  }

  /** Получение данных дочернего виджета на основе его параметров */
  protected getChildData(child: WidgetGroupElement): any {
    // Хранится ли в отдельном поле
    const isolateField = this.isIsolatedIn();
    // Является ли элемент тоже группой
    const childIsGroup =
      WidgetRepositoryService.getWidgetCmp(child.contentToken).prototype instanceof WidgetGroupComponent;

    // если поле изоляции нет, то для группы отдаем все данные, а для примитива только его данные
    if (_.isEmpty(isolateField)) {
      return childIsGroup ? this.data() : _.get(this.data(), child.id);
    }

    // если поле изоляции есть, то повторяем вышестоящее, но только с его данными
    const isolatedData = _.get(this.data(), isolateField);

    return childIsGroup ? isolatedData : _.get(isolatedData, child.id);
  }

  /** Обновление данных дочернего виджета на основе его параметров */
  protected updateData(value: any, child: WidgetGroupElement): void {
    // Хранится ли в отдельном поле
    const isolateField = this.isIsolatedIn();
    // Является ли элемент тоже группой
    const childIsGroup =
      WidgetRepositoryService.getWidgetCmp(child.contentToken).prototype instanceof WidgetGroupComponent;

    this.data.update(data => {
      if (_.isEmpty(isolateField)) {
        if (childIsGroup) {
          data = _.merge(data, value);
        } else {
          _.set(data, child.id, value);
        }
      } else {
        if (childIsGroup) {
          _.set(data, isolateField, _.merge(_.get(data, isolateField) ?? {}, value));
        } else {
          _.set(data, `${isolateField}.${child.id}`, value);
        }
      }

      return data;
    });
    // todo: понять почему сам не тригерится
    this.dataChanged().emit(this.data());
  }
}
