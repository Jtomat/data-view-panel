import { Component, computed, effect, input } from '@angular/core';
import { WidgetComponent } from '../../../core/widget';
import { Widget } from '../../../core/services/widget-repository';
import type { UnitValue } from '../../../core/utils/css-styling/utils';
import { UnitEnum } from '../../../core/utils/css-styling/utils';
import { FormsModule } from '@angular/forms';
import { MatInput, MatLabel } from '@angular/material/input';
import { MatFormField } from '@angular/material/form-field';
import { MatOption, MatSelect } from '@angular/material/select';

export const UNIT_INPUT = 'UNIT_INPUT';

/**
 * todo: dropdown widget
 */
@Widget({
  token: UNIT_INPUT,
})
@Component({
  selector: 'dvp-unit-input',
  imports: [FormsModule, MatFormField, MatLabel, MatSelect, MatOption, MatInput],
  templateUrl: './unit-input.component.html',
  styleUrl: './unit-input.component.scss',
})
export class UnitInputComponent extends WidgetComponent<UnitValue> {
  // Заголовок в поле
  public fieldLabel = input<string>('');
  // Доступные значения
  public options = input<Array<UnitEnum>>([UnitEnum.Em, UnitEnum.Rem, UnitEnum.Px, UnitEnum.Percent]);
  // Числовое значение
  protected value = computed<number>(() => this.data()?.value);
  // Единицы измерения
  protected unit = computed<UnitEnum>(() => this.data()?.unit);
  // Изменение значения компонента. Перезаписываем обработчик для подключения value и unit
  protected override dataChange = effect(() => {
    this.dataChanged().emit(this.data());
  });

  /** Установить числовое значение  */
  protected setValue(value: number): void {
    if (this.data()?.value !== value) {
      this.data.update(data => ({ value: value, unit: data?.unit }));
    }
  }

  /** Установить единицы измерения */
  protected setUnit(unit: UnitEnum): void {
    if (this.data()?.unit !== unit) {
      this.data.update(data => ({ value: data?.value, unit }));
    }
  }
}
