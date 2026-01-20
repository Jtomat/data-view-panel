import type { ModelSignal, Signal, Type } from '@angular/core';

export type GetInputType<TS> = TS extends Signal<infer T> ? T : TS;

export interface FieldChanges<T> {
  currentValue: GetInputType<T>;
  previousValue: GetInputType<T>;
  firstChange: boolean;
  isFirstChange(): boolean;
}

export type ComponentChanges<T, TK extends keyof T = keyof T> = {
  [K in TK]: FieldChanges<T[K]>;
};

export type InputSignalMap<T, TK extends keyof T = keyof T> = {
  [K in TK]: ModelSignal<T[K]>;
};

export type ComponentInputs<T, TK extends keyof T = keyof T> = {
  [K in TK]: GetInputType<T[K]>;
};

export interface WindowData<T = any> {
  content: Type<T>;
  label?: string;
  inputs?: InputSignalMap<T>;
}
