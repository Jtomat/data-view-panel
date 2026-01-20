import { Component } from '@angular/core';
import { DataGroupDirective } from '../data-group/data-group.directive';
import { NgComponentOutlet } from '@angular/common';
import { DvpPlot } from '../data-plot/data-plot-meta-data';
import type { DataGroupItem } from '../../models';
import type { Bbox } from '../../css-configs/utils';
import { provideStateGateway } from '../services/state-stream-gateway.service';

export const DataGroupBlockToken = 'dvp-group-block';
@DvpPlot({ token: DataGroupBlockToken, title: 'Группа панелей' })
@Component({
  selector: 'dvp-data-group-block',
  standalone: true,
  providers: [provideStateGateway()],
  templateUrl: './data-group-block.component.html',
  styleUrl: './data-group-block.component.scss',
  imports: [NgComponentOutlet],
})
export class DataGroupBlockComponent extends DataGroupDirective {
  protected calculatePosition(item: DataGroupItem): Bbox {
    const ind = this.configuration.items.indexOf(item);
    const height = this.host.nativeElement.offsetHeight / this.configuration.items.length;

    return { x: 0, y: 0 };
  }

  protected override itemStyleCfg(item: DataGroupItem): Partial<CSSStyleDeclaration> {
    return {
      top: '0',
      left: '0',
      position: 'relative',
    };
  }

  protected override onResize(): void {
    super.onResize();
    /* this.configuration.items.forEach(i => {
         this.setItemPosition(i);
       }); */
  }
}
