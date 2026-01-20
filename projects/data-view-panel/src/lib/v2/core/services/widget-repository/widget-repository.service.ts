import type { SettingMetadata, WidgetMetadata } from './types';
import * as _ from 'lodash';
import type { Type } from '@angular/core';
import type { WidgetComponent } from '../../widget';

type ExtendedWidgetMetadata = WidgetMetadata & { cmpClass: Type<WidgetComponent> };

interface ExtendedInputMetadata {
  hostClass: Type<WidgetComponent>;
  inputs: Record<string, SettingMetadata>;
}

// TODO: заменить any на тип класса компонента
/** Статичный класс хранения и управления компонентами {@link WidgetComponent Widget}. */

export abstract class WidgetRepositoryService {
  /**
   * Список зарегистрированных виджетов
   */
  public static get widgets(): Array<WidgetMetadata> {
    return Object.values(this.registered).map(meta => _.omit(meta, 'cmpClass'));
  }

  /** Зарегистрированные компоненты представители Виджета,
   *  в том числе группы. Заполняется при сборке. */
  protected static registered: Record<string, ExtendedWidgetMetadata> = {};
  /** Привязки доступных для внешней привязки полей Input к Виджету. */
  protected static registeredInputs: Record<string, ExtendedInputMetadata> = {};

  /** Регистрация компонента Виджета в системе. */
  public static registerWidget(metadata: WidgetMetadata, cmpClass: Type<any>): void {
    // позволяем переопределять для расширения возможности кастомизации
    this.registered[metadata.token] = { ...metadata, cmpClass };

    this.getPrototypesByClass(cmpClass).forEach(meta => {
      Object.entries(meta.inputs).forEach(([field, metadata]) => {
        this.registerInputFor(cmpClass, field, metadata);
      });
    });
  }

  public static getWidgetCmp(alias: string): Type<WidgetComponent> {
    return this.registered[alias].cmpClass;
  }

  public static getWidgetMetadata(alias: string): WidgetMetadata {
    return _.omit(this.registered[alias], 'cmpClass');
  }

  /** Регистрация доступного для внешней привязки Input поля к
   * Виджету по его токену. */
  public static registerInputFor(host: Type<WidgetComponent>, fieldName: string, metadata: SettingMetadata): void {
    const name = host.name ?? host.constructor.name;
    if (!this.registeredInputs[name]) {
      this.registeredInputs[name] = {
        hostClass: host,
        inputs: {},
      };
    }

    this.registeredInputs[name] = _.merge(this.registeredInputs[name], { inputs: { [fieldName]: metadata } });
  }

  /** Получить зарегистрированные настройки виджета. */
  public static getInputsMetadataOfToken(token: string): Array<SettingMetadata & {field: string}> {
    return Object.entries(this.registeredInputs[this.registered[token]?.cmpClass.name]?.inputs ?? {}).map(([field, data])=> ({...data, field}));
  }

  /** Список виджетов на основе класса */
  private static getPrototypesByClass(cmp: Type<any>): ExtendedInputMetadata[] {
    return Object.values(this.registeredInputs).filter(i => cmp.prototype instanceof i.hostClass['constructor']);
  }
}
