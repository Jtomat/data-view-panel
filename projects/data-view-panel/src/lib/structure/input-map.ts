import type { InputSignal } from '@angular/core';

export type InputMapType<T> = {
  [Properties in keyof T]: InputSignal<T[Properties]>;
};
