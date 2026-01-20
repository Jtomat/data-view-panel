import { ChangeDetectionStrategy, Component, computed, model } from '@angular/core';
import type { CdkDragDrop } from '@angular/cdk/drag-drop';
import { CdkDrag, CdkDropList, moveItemInArray } from '@angular/cdk/drag-drop';
import { WidgetContainerComponent } from '../../widget';
import { Widget } from '../../services/widget-repository';
import type { WidgetGroupElement } from '../widget-group.model';

import type { InputSignalMap } from '../../utils/types';
import * as _ from 'lodash';
import { resolveUnit } from '../../utils/css-styling/utils';
import type { DashboardGrid, DashboardSettings } from './dashboard.model';
import { WidgetGroupComponent } from '../widget-group';
import { WidgetSetting } from '../../services/widget-repository/decorators';
import { WIDGET_CHILDREN_INPUT } from '../widget-group-children-table/widget-group-children-table.component';

export const DASHBOARD = 'DASHBOARD';

@Widget({
  token: DASHBOARD,
  name: 'Дашборд',
})
@Component({
  selector: 'dvp-dashboard',
  imports: [CdkDropList, CdkDrag, WidgetContainerComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardComponent
  extends WidgetGroupComponent<Record<number | string, any>>
  implements InputSignalMap<DashboardSettings>
{
  @WidgetSetting({
    name: 'Дочерние элементы',
    inputCmp: WIDGET_CHILDREN_INPUT,
  })
  public override children = model<WidgetGroupElement[]>([]);

  public grid = model<DashboardGrid>(null);

  protected sortedChildren = computed(() => _.sortBy(this.children(), ['bbox.row', 'bbox.column']));

  protected rows = computed(() => Math.max(this.grid()?.rows, 1));
  protected columns = computed(() => Math.max(this.grid()?.columns, 1));
  protected gap = computed(() => this.grid()?.gap);

  protected gridStyles = computed<Partial<CSSStyleDeclaration>>(() => {
    return {
      display: 'grid',
      gridTemplateColumns: `repeat(${this.columns()}, minmax(200px, 1fr))`,
      gridTemplateRows: `repeat(${this.rows()}, minmax(200px, 1fr))`,
      gap: this.gap() ? resolveUnit(this.gap()) : `1rem`,
    };
  });

  protected drop(event: CdkDragDrop<number[], any>): void {
    const snapshot = this.sortedChildren();

    moveItemInArray(snapshot, event.previousIndex, event.currentIndex);

    snapshot.forEach((item: WidgetGroupElement, index: number) => {
      item.bbox = {
        height: item.bbox?.height ?? 1,
        width: item.bbox?.width ?? 1,
      };
    });

    this.children.set(snapshot);
  }

  protected calculateStyle(element: WidgetGroupElement): Partial<CSSStyleDeclaration> {
    const cellWidth = element.bbox?.width ?? 1;
    const cellHeight = element.bbox?.height ?? 1;

    return {
      gridArea: `span ${cellHeight} / span ${cellWidth}`,
    };
  }
}
