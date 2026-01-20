import type { SimpleChanges, OnChanges } from '@angular/core';
import { inject, ChangeDetectorRef } from '@angular/core';
import { Component } from '@angular/core';
import type { DataGroupItem } from '../../models/data-group';
import { DataGroupDirective } from '../data-group';
import type { Bbox } from '../../css-configs/utils';
import type { DataTabGroup } from '../types';
import { provideStateGateway } from '../services/state-stream-gateway.service';
import { DvpPlot } from '@dvp';

export const DataTabToken = 'dvp-data-tab-group';

const PlotOptions = { token: DataTabToken, title: 'Группа-сетка' };

@DvpPlot(PlotOptions)
@Component({
  selector: 'dvp-data-tab-group',
  imports: [],
  standalone: true,
  providers: [provideStateGateway()],
  templateUrl: './data-tab-group.component.html',
  styleUrl: './data-tab-group.component.scss',
})
export class DataTabGroupComponent extends DataGroupDirective<object, DataTabGroup> implements OnChanges {
  protected get selected(): number {
    return this.configuration?.tab ?? 0;
  }

  protected cd = inject(ChangeDetectorRef);
  override ngOnChanges(changes: SimpleChanges): void {
    super.ngOnChanges(changes);

    if ('configuration' in changes) {
      this.configuration.items.forEach(i => this.updateStylesFor(i));
      this.cd.markForCheck();
    }
  }

  protected calculatePosition(item: DataGroupItem): Bbox {
    return { x: 0, y: 0 };
  }

  protected isSelected(item: DataGroupItem): boolean {
    return this.configuration.items.indexOf(item) === this.selected;
  }

  protected select(item: DataGroupItem): void {
    this.configuration.tab = this.configuration.items.indexOf(item);
    this.configuration.items.forEach(i => this.updateStylesFor(i));
  }

  protected override itemStyleCfg(item: DataGroupItem): Partial<CSSStyleDeclaration> {
    const index = this.configuration.items.indexOf(item);

    return { display: index === this.selected ? null : 'none' };
  }
}
