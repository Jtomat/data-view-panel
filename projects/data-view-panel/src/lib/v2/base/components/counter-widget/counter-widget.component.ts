import { Component } from '@angular/core';
import { WidgetComponent } from '../../../core/widget';
import { Widget } from '../../../core/services/widget-repository';

export const COUNTER_WIDGET = 'counter';

@Widget({
  token: COUNTER_WIDGET,
  name: 'Счётчик',
})
@Component({
  selector: 'dvp-counter-widget',
  imports: [],
  templateUrl: './counter-widget.component.html',
  styleUrl: './counter-widget.component.scss',
  standalone: true,
})
export class CounterWidgetComponent extends WidgetComponent {}
