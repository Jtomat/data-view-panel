import type { SerializableField } from './types';
import { parseObject, serializeModel } from './functions';
import * as _ from 'lodash';

/** Конфигурация полей */
export type SerializationSchema<T extends object = any> = Partial<Record<keyof T, SerializableField<T>>>;

/** Класс статики моделей, требующих сериализации из и в JSON. */
// eslint-disable-next-line @typescript-eslint/no-extraneous-class
export abstract class StaticSerializableModel {
  /** Конфигурация полей модели */
  static readonly schema: SerializationSchema = {};

  /** Парсить значение объекта JSON на основе схемы модели.
   * @param json - объект JSON
   * */
  public static parse<T extends object = any>(json: object): T {
    return parseObject(json, this.schema);
  }

  /** Сериализовать модель на основе схемы модели.
   * @param model - модель для сериализации
   * */
  public static serialize<T extends object = any>(model: T): object {
    return serializeModel(model, this.schema);
  }
}

/** Базовый класс для моделей, требующих сериализации из и в JSON */
export abstract class SerializableModel<T extends object = any> extends StaticSerializableModel {
  /** Плоское представление данных */
  public get plain(): Partial<T> {
    const base = {} as T;

    Object.keys(this.value).forEach(key => {
      // TODO: решить проблему с возможной циклической зависимостью

      // Если это модель то превращаем в плоскую
      if (this.value[key] instanceof SerializableModel) {
        base[key] = this.value[key].plain;
      } else {
        base[key] = _.clone(this.value[key]);
      }
    });

    return base;
  }

  /** Статичная часть класса. */
  protected get static(): typeof StaticSerializableModel {
    return this.constructor.prototype;
  }

  /** Кэшированное значение состояния */
  protected value: Partial<T> = {};

  public constructor(model?: Partial<T>) {
    super();
    this.value = model;
  }

  /** Получить значение поля.
   * @param field - поле
   * */
  public get<TF extends keyof T = keyof T>(field: TF): T[TF] {
    return this.value[field];
  }

  /** Установить значение для поля
   * @param field - поле
   * @param value - значение
   * */
  public set<TF extends keyof T = keyof T>(field: TF, value: T[TF]): void {
    this.value[field] = value;
  }

  /** Превратить текущую модель в JSON. */
  public serialize(): object {
    return this.static.serialize(this.value);
  }

  /** Перенести значение JSON в модель. */
  public parse(json: object): void {
    this.value = this.static.parse(json);
  }
}
