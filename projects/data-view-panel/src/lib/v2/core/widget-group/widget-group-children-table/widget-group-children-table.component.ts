import { ChangeDetectionStrategy, Component, effect, input } from '@angular/core';
import { MAT_TABLE } from '../../utils/modules';
import { MatTableDataSource } from '@angular/material/table';
import { SelectionModel } from '@angular/cdk/collections';
import type { PickerTable } from '../../../base/components/object-picker-input/types';
import type { WidgetGroupElement } from '../widget-group.model';
import type { WidgetMetadata } from '@dvp';
import { TextInputComponent, Widget, WidgetComponent, WidgetRepositoryService } from '@dvp';
import { MatButton } from '@angular/material/button';
import { MatToolbar } from '@angular/material/toolbar';
import { WidgetKeyManagerService } from '../../services/widget-key-manager/widget-key-manager.service';
import { EMPTY_WIDGET } from '../../widget/empty-widget/empty-widget.component';
import * as _ from 'lodash';
import { DropdownInputComponent } from '../../../base/components/dropdown-input/dropdown-input.component';

interface WidgetGroupChild {
  id: string;
  name: string;
  type: WidgetMetadata;
}

export const WIDGET_CHILDREN_INPUT = 'WIDGET_CHILDREN_INPUT';

@Widget({
  token: WIDGET_CHILDREN_INPUT,
  name: 'Настройка дочерних элементов',
})
@Component({
  selector: 'dvp-widget-group-children-table',
  imports: [MAT_TABLE, MatButton, MatToolbar, TextInputComponent, DropdownInputComponent],
  templateUrl: './widget-group-children-table.component.html',
  styleUrl: './widget-group-children-table.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WidgetGroupChildrenTableComponent
  extends WidgetComponent<Array<WidgetGroupElement>>
  implements PickerTable<WidgetGroupElement>
{
  public initialSelect = input<WidgetGroupElement>();

  public selected: WidgetGroupElement;
  protected displayedColumns = ['select', 'commands', 'name', 'type'];
  protected dataSource: MatTableDataSource<WidgetGroupChild> = new MatTableDataSource<WidgetGroupChild>([]);
  protected selection = new SelectionModel<WidgetGroupElement>(false, []);
  protected allowedWidgets = WidgetRepositoryService.widgets;

  protected override dataChange = effect(() => {
    this.dataChanged().emit(this.data());

    const widgets = this.data() ?? [];

    this.dataSource.data = widgets.map(i => {
      const meta = WidgetRepositoryService.getWidgetMetadata(i.contentToken);

      return {
        id: i.id,
        name: i.container?.label,
        type: meta,
      };
    });
  });

  protected openLinkWindow(): void {
    // d =0
  }

  protected addChild(): void {
    const oldData = this.data() ?? [];

    this.data.set([
      { id: WidgetKeyManagerService.validateWidgetId({ contentToken: EMPTY_WIDGET }), contentToken: EMPTY_WIDGET },
      ...oldData,
    ]);
  }

  protected removeChild(child: WidgetGroupElement): void {
    this.data.set(this.data().filter(i => i.id !== child.id));
    this.selection.clear();
  }

  protected updateField(item: WidgetGroupChild, field: string, value: any): void {
    this.data.update(data => {
      const rec = data.find(i => i.id === item.id);

      _.set(rec, field, value);
      return data;
    });
  }
}
