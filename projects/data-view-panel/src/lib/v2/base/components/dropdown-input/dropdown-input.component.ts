import { Component, model } from '@angular/core';
import { MAT_DROPDOWN } from '../../../core/utils/modules';
import { Widget } from '../../../core/services/widget-repository';
import * as _ from 'lodash';
import { WidgetInputComponent } from '../../../core/widget-input/widget-input';

export const DROPDOWN_INPUT = 'DROPDOWN_INPUT';

@Widget({
  token: DROPDOWN_INPUT,
  name: 'Выпадающий список',
  info: '',
})
@Component({
  selector: 'dvp-dropdown-input',
  imports: [MAT_DROPDOWN],
  templateUrl: './dropdown-input.component.html',
  styleUrl: './dropdown-input.component.scss',
})
export class DropdownInputComponent<T> extends WidgetInputComponent<T> {
  public options = model<Array<T>>([]);

  public textField = model<string>();

  public valueField = model<string>();

  protected getOptionByValue(value: any): T {
    return this.options().find(i => this.optionValue(i) === value);
  }

  protected optionValue(option: T): any {
    if (!_.isEmpty(this.valueField())) {
      return _.get(option, this.valueField());
    }

    return option;
  }

  protected optionText(option: T): any {
    if (!_.isEmpty(this.textField())) {
      return _.get(option, this.textField());
    }

    return _.toString(option);
  }
}
