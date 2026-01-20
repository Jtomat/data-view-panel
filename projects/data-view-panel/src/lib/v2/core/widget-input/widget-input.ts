import { Directive, input, model } from '@angular/core';
import { Widget, WidgetSetting } from '../services/widget-repository/decorators';
import type { ValidatorFn } from '@angular/forms';
import { WidgetComponent } from '../widget';

export const WIDGET_INPUT = 'WIDGET_INPUT';

@Directive()
export class WidgetInputComponent<TValue> extends WidgetComponent<TValue> {
  /** Заголовок поля */
  @WidgetSetting({
    name: 'Заголовок поля',
    inputCmp: 'TEXT_INPUT',
  })
  public fieldLabel = input<string>('');
  /** Список функций валидаторов */
  public validators = model<Array<ValidatorFn>>();
  /** Является обязательным для заполнения */
  public required = model<boolean>(false);
}
