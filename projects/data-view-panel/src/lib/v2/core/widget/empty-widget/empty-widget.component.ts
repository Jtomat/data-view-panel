import { Component } from '@angular/core';
import { Widget } from '../../services/widget-repository';
import { WidgetComponent } from '../widget';

export const EMPTY_WIDGET = 'EMPTY_WIDGET';

@Widget({
  token: EMPTY_WIDGET,
  name: 'Пусто',
})
@Component({
  selector: 'dvp-empty-widget',
  imports: [],
  templateUrl: './empty-widget.component.html',
  styleUrl: './empty-widget.component.scss',
})
export class EmptyWidgetComponent extends WidgetComponent {}
