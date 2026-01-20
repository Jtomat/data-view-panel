import type { OnDestroy } from '@angular/core';
import { Component, computed, inject, input, type Type } from '@angular/core';

import { FormsModule } from '@angular/forms';
import { MatFormField } from '@angular/material/form-field';
import { MatInput, MatLabel } from '@angular/material/input';
import { MatButton } from '@angular/material/button';
import type { PickerTable, StringifyFunction } from './types';
import type { MatDialogRef } from '@angular/material/dialog';
import { MatDialog } from '@angular/material/dialog';
import { WindowWrapperComponent } from '../../../core/utils/window-wrapper/window-wrapper.component';
import * as _ from 'lodash';
import { Widget } from '../../../core/services/widget-repository';
import { WidgetInputComponent } from '../../../core/widget-input/widget-input';

export const OBJECT_PICKER_INPUT = 'OBJECT_PICKER_INPUT';

@Widget({
  token: OBJECT_PICKER_INPUT,
  name: 'Выбор объекта',
})
@Component({
  selector: 'dvp-object-picker-input',
  imports: [FormsModule, MatFormField, MatLabel, MatInput, MatButton],
  standalone: true,
  templateUrl: './object-picker-input.component.html',
  styleUrl: './object-picker-input.component.scss',
})
export class ObjectPickerInputComponent<T> extends WidgetInputComponent<T> implements OnDestroy {
  // TODO: расширить поддержка по строке-токену
  /**  Настройки таблицы выбора */
  public pickerOptions = input.required<Type<PickerTable<T>>>();
  /**  Поле текстового представления */
  public textField = input<string>(null);
  /**  Функция формирования текстового представления */
  public textFunction = input<StringifyFunction<T>>(null);
  /**  Текстовое представление */
  protected stringify = computed(() => {
    const data = this.data();
    const fn = this.textFunction();
    let value: string;

    if (fn) {
      value = fn(data);
    } else {
      const field = this.textField();

      if (field) {
        value = _.get(data, field);
      } else {
        value = data?.toString();
      }
    }

    return _.isNil(value) ? '' : value;
  });
  /**  Менеджер диалогового окна */
  protected dialogRef = inject(MatDialog);
  /**  Ссылка на активное окно */
  protected selectWinRef: MatDialogRef<WindowWrapperComponent>;
  /**
   * Обработчик разрушения
   */
  ngOnDestroy(): void {
    this.selectWinRef?.close(null);
  }

  /**
   * Выбрать объект
   */
  protected select(): void {
    this.selectWinRef = this.dialogRef.open(WindowWrapperComponent, {
      width: '600px',
      height: '600px',
      closeOnNavigation: true,
      disableClose: true,
      hasBackdrop: true,
      role: 'dialog',
      panelClass: 'dvp-mat-dialog-resize',
      data: {
        content: this.pickerOptions(),
        label: `Доступные - ${this.fieldLabel()}`,
        inputs: {
          initialSelect: this.data(),
        },
      },
    });
    // следим за закрытием окна
    this.selectWinRef.afterClosed().subscribe((e: PickerTable<T>) => {
      if (e?.selected) {
        this.data.set(e.selected);
      }
    });
  }
}
