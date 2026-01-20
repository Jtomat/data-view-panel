import type { Type } from '@angular/core';
import { Component, effect, inject, model, viewChild } from '@angular/core';
import { CdkDrag, CdkDragHandle } from '@angular/cdk/drag-drop';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogTitle } from '@angular/material/dialog';
import { MatToolbarRow } from '@angular/material/toolbar';
import { NgComponentOutlet } from '@angular/common';
import type { InputMapType } from '../../../../structure/input-map';
import type { WindowData } from '../types';
import { MatButton } from '@angular/material/button';

/**
 * todo: create resize
 */
@Component({
  selector: 'dvp-window-wrapper',
  imports: [CdkDrag, CdkDragHandle, MatDialogTitle, MatToolbarRow, NgComponentOutlet, MatButton],
  templateUrl: './window-wrapper.component.html',
  styleUrl: './window-wrapper.component.scss',
})
export class WindowWrapperComponent<T = any> {
  // заголовок окна
  public label = model<string>('');
  // компонент-содержимое
  public content = model<Type<T>>(null);
  // входные параметры компонента-содержимого
  public contentInputs = model<InputMapType<T>>(null);
  // ссылка на имеющиеся контейнер
  protected contentRef = viewChild(NgComponentOutlet);
  // ссылка на данные окна
  protected windowData = model<WindowData<T>>(inject(MAT_DIALOG_DATA));
  // ссылка на текущее окно
  protected winRef = inject(MatDialogRef);
  // обновление содержимого согласно переданной модели данных
  protected windowDataChanged = effect(() => {
    const data = this.windowData();

    this.content.set(data.content);
    this.contentInputs.set(data.inputs);
    this.label.set(data.label);
  });

  /** Закрыть окно.
   * @param emit - сообщить состояние контента.
   * */
  protected closeWin(emit = false): void {
    if (emit) {
      this.winRef.close(this.contentRef().componentInstance);
    } else {
      this.winRef.close();
    }
  }
}
