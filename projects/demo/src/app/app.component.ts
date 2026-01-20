import { Component } from '@angular/core';
import { COUNTER_WIDGET, DASHBOARD, NUMBER_INPUT, WidgetContainerComponent } from '@dvp';
import { UnitEnum } from '../../../data-view-panel/src/lib/v2/core/utils/css-styling/utils';
import { IMAGE_VIEW_WIDGET } from './test-cmp/image-view-widget/image-view-widget.component';
import { DashboardModel } from '../../../data-view-panel/src/lib/v2/core/widget-group/dashboard/dashboard.model';


@Component({
  selector: 'app-root',
    imports: [WidgetContainerComponent],
    standalone: true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {

  widget: DashboardModel = {
      contentToken: DASHBOARD,
      container: {
          label: 'Дашборд',
      },
      settings: {
          grid: {
              columns: 2,
              rows: 2,
          },
          children: [{
              container: {
                  label: 'Картинка',
              },
              contentToken: IMAGE_VIEW_WIDGET,
          },{
              container: {
                  label: 'Счетчик 2',
                  border: {
                      size: {value: 1, unit: UnitEnum.Px}
                  }
              },
              contentToken: NUMBER_INPUT,
          },
              {
                  contentToken: DASHBOARD,
                  bbox: {
                      width: 2,
                  },
                  settings: {
                      children: [
                          {           container: {
                                  label: 'Счетчик 3',
                              },
                              contentToken: COUNTER_WIDGET,
                          },
                          {
                              container: {
                                  label: 'Счетчик 4',
                              },
                              contentToken: COUNTER_WIDGET,
                          },
                      ]
                  }
              }
          ]
      }
  }

  // title = 'demo';
  // styleObj = {}
  // st = model({})
  // textState = signal('aaa')
  // style = model<any>({})
  // cd = inject(ChangeDetectorRef)
  // conf = model<any>({
  //   inputs: {
  //     rows: 5,
  //     cols: 5
  //   },
  //   view: {
  //     boundaries: {
  //       maxHeight: {
  //         value: 600,
  //         unit: UnitEnum.Px,
  //       },
  //       maxWidth: {
  //         value: 500,
  //         unit: UnitEnum.Px,
  //       }
  //     }
  //   },
  //   token: DataGroupGridToken,
  //   items: [{
  //     id: 'color-p',
  //     token: ColorPickerControlToken,
  //     argument: 'color',
  //     size: {width: 1, height: 1},
  //     listeners: {title: 'title-p'},
  //   }, {
  //     id: 'title-p',
  //     token: PlainTextControlToken,
  //     argument: 'text',
  //     size: {width: 2, height: 1, x: 2, y: 2}
  //   },
  //     {
  //       token: SizeControlToken,
  //       argument: 'size',
  //       title: 'Размеры',
  //       size: {width: 2, height: 1, x: 2, y: 1}
  //     },
  //     {
  //       token: DataGroupGridToken,
  //       argument: 'group',
  //       view: {
  //         padding: {
  //           unit: UnitEnum.Rem,
  //           value: 0.2
  //         },
  //         border: {
  //           size: {
  //             value: 1,
  //             unit: UnitEnum.Px,
  //           },
  //           style: BorderStyleEnum.Solid,
  //         }
  //       },
  //       inputs: {
  //         rows: 3,
  //         cols: 1
  //       },
  //       size: {width: 2, height: 3, x: 0, y: 1},
  //       items: [{
  //         token: PlainNumberControlToken,
  //         argument: 'text',
  //         size: {width: 1, height: 1, x: 0, y: 0}
  //       },
  //         {
  //           token: SizeControlToken,
  //           argument: 'size',
  //           title: 'Размеры 2',
  //           size: {width: 1, height: 1, x: 0, y: 1}
  //         },]
  //     }
  //   ]
  // })
  //
  // upd(e: any): void {
  //   this.st.set(e)
  // }
  //
  // log(e: any) {
  //   // this.styleObj =  {...e};
  //   this.conf.set({...this.conf()})
  //   this.cd.detectChanges()
  // }
  protected readonly console = console;
}
