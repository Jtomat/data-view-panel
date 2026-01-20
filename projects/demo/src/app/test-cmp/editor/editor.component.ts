import {ChangeDetectionStrategy, Component, computed, effect, model, output} from '@angular/core';

import {
  BorderBaseControlComponent,
  BorderStyleControlComponent,
  BorderStyleControlToken,
  ColorPickerControlToken,
  DataGroup,
  DataGroupBlockComponent,
  DataGroupBlockToken, DataPlot, PlainNumberControlComponent,
  PlainTextControlComponent,
  PlainTextControlToken,
  PlotListComponent,
  PlotRegisterService, PlotTreeViewComponent,
  SizeControlToken
} from "@dvp";
import {BorderControlGroupComponent} from "../border-control-group/border-control-group.component";
import {JsonPipe} from "@angular/common";
import {SelectionMode, UnitEnum} from "../../../../../data-view-panel/src/lib/css-configs/utils";
import {BorderStyleEnum} from "../../../../../data-view-panel/src/lib/css-configs/border";
import {PlainNumberControlToken} from "../../../../../data-view-panel/src/lib/editors/plain/plain-number-control";


@Component({
  selector: 'app-editor',
  standalone: true,
  imports: [BorderControlGroupComponent, PlainNumberControlComponent, BorderBaseControlComponent, DataGroupBlockComponent, JsonPipe, PlotListComponent, PlotTreeViewComponent],
  templateUrl: './editor.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './editor.component.scss'
})
export class EditorComponent {
  public state = model({})
  // описание группы со всеми настройками
  public plotConf = model<DataGroup>({})

  public activeConfigs = model<DataGroup[]>([])
  public active = computed(()=> {
    return this.activeConfigs()[0] ? PlotRegisterService.getInputsForToken(this.activeConfigs()[0]?.token) : null
  })
  public activeInputs = computed(()=> {
    return this.activeConfigs()[0]?.inputs
  })

  public inputs = computed(()=> this.activeInputs())

  // public activeChanged = effect(()=> {
  //   if(this.active()) {
  //     this.inputs.set(this.active().inputs)
  //   }
  // })

  // public inputsChanged = effect(()=> {
  //   if(this.active()) {
  //     this.active().inputs = this.inputs()
  //   }
  // })

  public styles = output<any>({})
  public stateChange = output<any>({})


  protected border: DataGroup = {
    title: 'Группа',
    token: DataGroupBlockToken,
    view: {
      padding: {
        value: 0.4,
        unit: UnitEnum.Rem,
      },
      border: {
        size: {
          value: 1,
          unit: UnitEnum.Px,
        },
        style: BorderStyleEnum.Solid,
        color: ''
      }
    },
    items: [{
      token: SizeControlToken,
      title: 'Ширина',
      argument: 'size',
      view: {
        margin: {
          bottom: {value: 2, unit: UnitEnum.Rem}
        }
      }
    }, {
      token: ColorPickerControlToken,
      title: 'Цвет',
      argument: 'color'
    },
      {
        token: BorderStyleControlToken,
        title: 'Стиль',
        argument: 'style'
      },      {
        token: PlainTextControlToken,
        title: 'Стиль',
        argument: 'style'
      },
    ]
  }

  protected config: DataGroup =
          {
        // token: DataGroupBlockToken,
        // view: {
        //   margin: {
        //     bottom: {value: 1, unit: UnitEnum.Rem}
        //   }
        // }, items: [PlotRegisterService.getInputsForComponent(PlainNumberControlToken)]
          }
  //     {
  //   token: DataGroupBlockToken,
  //   view: {
  //     margin: {
  //       bottom: {value: 1, unit: UnitEnum.Rem}
  //     }
  //   },
  //   items: [{...this.border, argument: 'border'}, {
  //     token: SizeControlToken,
  //     title: 'Отступ',
  //     argument: 'padding',
  //     view: {
  //       margin: {
  //         bottom: {value: 1, unit: UnitEnum.Rem}
  //       }
  //     }
  //   }]
  // }

  upd(e: any) {
    this.plotConf.update((value: DataGroup) => {
      const list = this.toArray(value)
      if(this.activeConfigs()[0]?.id) {
        const sel = list.find(i => i.id === this.activeConfigs()[0]?.id)
        sel.inputs = e;
      }
      return value
    })

    this.state.set(e)
    this.stateChange.emit( this.state())
  }


  protected toArray(node: DataGroup | DataPlot): Array<DataGroup | DataPlot> {
    if('items' in node) {
      return [node, ...node.items.map(i => this.toArray(i))].flat()
    }
    return [node]
  }

    protected readonly SelectionMode = SelectionMode;
}
