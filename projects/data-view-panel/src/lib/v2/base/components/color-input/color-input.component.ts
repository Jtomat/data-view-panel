import { Component } from '@angular/core';
import { MatFormField, MatInput, MatLabel } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { Widget } from '../../../core/services/widget-repository';
import { WidgetInputComponent } from '../../../core/widget-input/widget-input';

export const COLOR_INPUT = 'COLOR_INPUT';

@Widget({
  token: COLOR_INPUT,
  name: 'Выбор цвета',
})
@Component({
  selector: 'dvp-color-input',
  imports: [MatFormField, MatInput, MatLabel, MatFormField, FormsModule],
  templateUrl: './color-input.component.html',
  styleUrl: './color-input.component.scss',
  standalone: true,
})
export class ColorInputComponent extends WidgetInputComponent<string> {}
