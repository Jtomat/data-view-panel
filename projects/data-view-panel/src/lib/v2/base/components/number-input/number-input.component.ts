import { Component } from '@angular/core';
import { Widget } from '../../../core/services/widget-repository';
import { MatFormField, MatInput, MatLabel } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { WidgetInputComponent } from '../../../core/widget-input/widget-input';

export const NUMBER_INPUT = 'NUMBER_INPUT';

@Widget({
  token: NUMBER_INPUT,
  name: 'Числовое поле',
})
@Component({
  selector: 'dvp-number-input',
  imports: [MatFormField, MatInput, MatLabel, MatFormField, FormsModule],
  templateUrl: './number-input.component.html',
  styleUrl: './number-input.component.scss',
})
export class NumberInputComponent extends WidgetInputComponent<number> {}
