import type { ComponentRef, ElementRef, OnChanges, SimpleChanges } from '@angular/core';
import { Component, effect, inject, viewChild, ViewContainerRef } from '@angular/core';

import { DvpPlot } from '../../structure/data-plot/data-plot-meta-data';
import { PlotRegisterService } from '../../structure/services/plot-register.service';
import { PlotFormComponent } from '../plot-form/plot-form.component';
import { DataPlotDirective } from '../../structure/data-plot';
import * as _ from 'lodash';
import { DataGroupBlockComponent, DataGroupBlockToken, DataGroupDirective } from '../../structure';
import { DataTabToken } from '../../structure/data-tab-group';
import type { DataGroup, DataPlot } from '../../models';
import { provideStateGateway } from '../../structure/services/state-stream-gateway.service';
import { PlotListToken } from '../plot-list/plot-list.component';
import { UnitEnum } from '../../css-configs/utils';

const PlotEditor = { token: 'plot-editor-token', title: 'Редактор панели' };

@DvpPlot(PlotEditor)
@Component({
  selector: 'dvp-plot-editor',
  imports: [PlotFormComponent, DataGroupBlockComponent],
  standalone: true,
  providers: [provideStateGateway()],
  templateUrl: './plot-editor.component.html',
  styleUrl: './plot-editor.component.scss',
})
export class PlotEditorComponent extends DataPlotDirective<DataPlot> implements OnChanges {
  form: DataGroup = {
    token: DataGroupBlockToken,
    items: [
      {
        token: DataTabToken,
        argument: 'configuration',
        items: [
          {
            title: 'Структура',
            token: DataGroupBlockToken,
            items: [],
            argument: 'structura',
          },
          {
            title: 'Библиотека',
            token: PlotListToken,
            argument: 'selected',
            view: {
              boundaries: {
                maxHeight: {
                  value: 400,
                  unit: UnitEnum.Px,
                },
              },
              padding: {
                value: 0.5,
                unit: UnitEnum.Rem,
              },
            },
          },
        ],
      },
    ],
  };
  protected formRec: ComponentRef<DataPlotDirective>;
  protected container = viewChild<ElementRef<HTMLDivElement>>('container');
  protected vcr = inject(ViewContainerRef);
  /* Разбито на две части из-за проблем с достижением состояния stable у сигнала
   Из-за этого toObservable не высылает значение */
  protected override stateChange = effect(() => {
    this.updateForm();
    this.stateService.emit(this.configuration.id, this.state());
    this.stateChanged.emit(this.state());
  });

  override ngOnChanges(changes: SimpleChanges): void {
    super.ngOnChanges(changes);

    if ('state' in changes) {
      this.updateForm();
    }
  }

  protected updateState(): void {
    this.state.set(this.formRec.instance.configuration);
  }

  protected updateForm(): void {
    while (this.container().nativeElement.firstChild) {
      this.container().nativeElement.removeChild(this.container().nativeElement.firstChild);
    }

    if (this.formRec) {
      this.formRec.destroy();
    }

    if (this.state().token) {
      const cmpClass = PlotRegisterService.getComponent(this.state().token);
      // const form = PlotRegisterService.getInputsForComponent(cmpClass);
      const cmp = this.vcr.createComponent<DataPlotDirective>(cmpClass);

      cmp.setInput('configuration', this.state());
      Object.keys(this.state().inputs).forEach(k => {
        cmp.setInput(k, _.get(this.state().inputs, k));
      });
      this.formRec = cmp;

      if (cmp.instance instanceof DataGroupDirective) {
        // todo: найти способ понять когда все подгрузилось, может флаг на onInit, И через него onChanges проверять
        setTimeout(() => {
          cmp.setInput('allowDragChildren', true);
        }, 100);
      }

      this.container().nativeElement.append(cmp.location.nativeElement);
    }
  }
}
