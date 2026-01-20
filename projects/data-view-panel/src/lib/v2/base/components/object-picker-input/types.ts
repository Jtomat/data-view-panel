import type { InputSignal, Type } from '@angular/core';

export type StringifyFunction<T> = (value: T) => string;

export interface PickerTable<T> {
  selected: T;
  initialSelect: InputSignal<T>;
}

/**
 * TODO: а надо ли?
 */
export interface PickerOptions<T> {
  component: Type<PickerTable<T>>;
  title?: string;
  width?: number;
  height?: number;
}
