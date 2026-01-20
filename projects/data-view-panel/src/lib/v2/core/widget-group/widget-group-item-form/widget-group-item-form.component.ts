import { ChangeDetectionStrategy, Component, model } from '@angular/core';
import type { WidgetGroupElement } from '../widget-group.model';

@Component({
  selector: 'dvp-widget-group-item-form',
  imports: [],
  templateUrl: './widget-group-item-form.component.html',
  styleUrl: './widget-group-item-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WidgetGroupItemFormComponent {
  public model = model<WidgetGroupElement>();
}
