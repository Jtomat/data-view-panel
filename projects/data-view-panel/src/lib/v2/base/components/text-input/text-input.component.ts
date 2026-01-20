import { Component, input } from '@angular/core';
import { MatFormField, MatInput, MatLabel } from '@angular/material/input';

import { FormsModule } from '@angular/forms';
import { Widget, WidgetSetting } from '../../../core/services/widget-repository/decorators';
import { WidgetInputComponent } from '../../../core/widget-input/widget-input';

export const TEXT_INPUT = 'TEXT_INPUT';

@Widget({
  token: TEXT_INPUT,
  name: 'Текстовое поле',
})
@Component({
  selector: 'dvp-text-input',
  imports: [MatFormField, MatInput, MatLabel, MatFormField, FormsModule],
  templateUrl: './text-input.component.html',
  styleUrl: './text-input.component.scss',
})
export class TextInputComponent extends WidgetInputComponent<string> {
  @WidgetSetting({
    name: 'Плейсхолдер',
    inputCmp: TEXT_INPUT,
  })
  public placeHolder = input<string>('');
  // Только на чтение
  public readonly = input<boolean>(false);
}
