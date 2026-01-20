import type { OnInit } from '@angular/core';
import { Component, input, viewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import type { Sort } from '@angular/material/sort';
import { MatSort } from '@angular/material/sort';
import type { WidgetMetadata } from '../../services/widget-repository';
import { WidgetRepositoryService } from '../../services/widget-repository';

import { MatInput } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { SelectionModel } from '@angular/cdk/collections';
import type { PickerTable } from '../../../base/components/object-picker-input/types';
import { MAT_TABLE } from '../../utils/modules';

@Component({
  selector: 'dvp-widget-repository-table',
  imports: [MAT_TABLE, MatFormField, MatLabel, MatInput, FormsModule],
  templateUrl: './widget-repository-table.component.html',
  styleUrl: './widget-repository-table.component.scss',
})
export class WidgetRepositoryTableComponent implements PickerTable<WidgetMetadata>, OnInit {
  public get selected(): WidgetMetadata {
    return this.selection.selected[0];
  }

  public initialSelect = input<WidgetMetadata>(null);

  protected sort = viewChild(MatSort);
  protected displayedColumns = ['select', 'name', 'info'];
  protected initList = WidgetRepositoryService.widgets;
  protected dataSource: MatTableDataSource<WidgetMetadata> = new MatTableDataSource<WidgetMetadata>(this.initList);
  protected selection = new SelectionModel<WidgetMetadata>(false, []);

  public ngOnInit(): void {
    const selected = this.initialSelect();

    if (selected) {
      this.selection.select(this.dataSource.data.find(i => i.token === selected?.token));
    }
  }

  protected sortData(sort: Sort): void {
    this.dataSource.data = this.dataSource.sortData(this.dataSource.data, this.sort());
  }

  protected filter(value: any): void {
    this.dataSource.filter = (value as string).trim().toLowerCase();
  }
}
