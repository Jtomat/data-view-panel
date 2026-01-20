import { Component, computed, effect, Input, model } from '@angular/core';
import { DataPlotDirective, PlotRegisterService } from '../../structure';
import type { DataGroup, DataGroupItem } from '../../models';
import * as _ from 'lodash';
import { SelectionMode } from '../../css-configs/utils';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'dvp-plot-tree-view',
  standalone: true,
  templateUrl: './plot-tree-view.component.html',
  styleUrl: './plot-tree-view.component.scss',
  imports: [JsonPipe],
})
export class PlotTreeViewComponent extends DataPlotDirective<Array<DataGroup>> {
  // TODO input: add selection-mode-control or dropdown-list-control

  @Input()
  public selectable: SelectionMode = SelectionMode.None;
  // output \ input
  public selected = model<Array<DataGroup>>([]);
  protected nodes = computed<Array<DataGroupItem | DataGroup>>(() => this.state());
  protected expandMap: Record<string | number, boolean> = {};

  protected selectedChanged = effect(() => {
    // console.log(this, this.selected());
  });

  protected isGroup(node: DataGroupItem | DataGroup): boolean {
    return 'items' in node && !_.isEmpty(node.items);
  }

  protected getItems(node: DataGroupItem | DataGroupItem[]): DataGroupItem[] {
    return 'items' in node ? node?.items : [];
  }

  protected toggleState(node: DataGroup | DataGroupItem, event: MouseEvent): void {
    this.expandMap[node.id] = !this.expandMap[node.id];
    event.stopPropagation();
  }

  protected preventSelect(event: MouseEvent): void {
    if (event.detail > 1) {
      event.preventDefault();
    }
  }

  protected getName(node: DataGroup | DataGroupItem): string {
    return node.title ?? PlotRegisterService.getTitle(node.token);
  }

  protected isExpanded(node: DataGroup | DataGroupItem): boolean {
    return this.expandMap[node.id];
  }

  protected isSelected(node: DataGroup | DataGroupItem): boolean {
    return !!this.selected().find(i => i.id === node.id);
  }

  protected select(node: DataGroup | DataGroupItem): void {
    switch (this.selectable) {
      case SelectionMode.Single:
        if (this.selected()[0]?.id !== node.id) {
          this.selected.set([node]);
        } else {
          this.selected.set([]);
        }

        break;

      case SelectionMode.Multi:
        this.selected.update(value => {
          if (!value.find(i => i.id === node.id)) {
            value.push(node);
          } else {
            value = value.filter(i => i.id !== node.id);
          }

          return value;
        });
        break;
      case SelectionMode.None:
        return;
    }
  }
}
