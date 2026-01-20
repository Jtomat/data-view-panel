import { Component, computed, effect, HostBinding, HostListener, inject, model, output } from '@angular/core';
import type { WidgetModel } from '../widget.model';
import { WidgetRepositoryService } from '../../services/widget-repository';
import { NgComponentOutlet, NgStyle } from '@angular/common';
import { MatDialog } from '@angular/material/dialog';
import { WindowWrapperComponent } from '../../utils/window-wrapper/window-wrapper.component';
import { WidgetSettingsFormComponent } from '../index';
import { WidgetKeyManagerService } from '../../services/widget-key-manager/widget-key-manager.service';
import { resolveBorderStyle } from '../../utils/css-styling/border';
import { resolvePaddingStyle } from '../../utils/css-styling/padding';
import * as _ from 'lodash';
import type { WidgetStatus } from '../widget';

@Component({
  selector: 'dvp-widget-container',
  imports: [NgComponentOutlet, NgStyle],
  templateUrl: './widget-container.component.html',
  styleUrl: './widget-container.component.scss',
  standalone: true,
  host: {
    '[class.pt-3]': '!!label() || allowSettings()',
  },
})
export class WidgetContainerComponent<TValue = any> {
  // Применять ли базовые стили виджетов
  @HostBinding('class.dvp-widget-container')
  protected defaultClass = true;
  // Данные виджета
  public data = model<TValue>({} as TValue);
  // Модель с настройками виджета
  public model = model<WidgetModel>(null);
  // Поток изменений значения компонента.
  public dataChanged = output<TValue>();
  // Поток изменений статуса состояния.
  public statusChanged = output<WidgetStatus>();
  // Разрешение на применение настроек
  public allowSettings = computed(() =>
    _.isNil(this.containerSettings()?.allowSettings) ? true : this.containerSettings().allowSettings,
  );
  // токен компонента
  protected contentToken = computed(() => this.model().contentToken);
  // настройки компонента
  protected settings = computed(() => this.model()?.settings);
  // настройки компонента
  protected containerSettings = computed(() => this.model()?.container);
  // Заголовок
  protected label = computed(() => this.containerSettings()?.label);
  // класс компонента
  protected componentType = computed(() => WidgetRepositoryService.getWidgetCmp(this.contentToken()));
  // менеджер диалогового окна
  protected dialogRef = inject(MatDialog);
  // параметры компонента
  protected componentInputs = computed(() => ({
    data: this.data(),
    ...this.settings(),
    dataChanged: this.dataChanged,
    statusChanged: this.statusChanged,
  }));
  // Расчетные стили контейнера
  protected containerStyles = computed<Partial<CSSStyleDeclaration>>(() => {
    const settings = this.containerSettings();
    let styles = {};

    // рамка
    if (settings?.border) {
      styles = { ...resolveBorderStyle(settings?.border) };
    }

    // отступы
    if (settings?.padding) {
      styles = { ...resolvePaddingStyle(settings?.padding), ...styles };
    }

    return styles;
  });

  protected validateModel = effect(() => {
    const model = this.model();
    const id = WidgetKeyManagerService.validateWidgetId(model);

    if (id !== model.id) {
      this.model.update(model => {
        model.id = id;
        return model;
      });
    }
  });

  @HostListener('contextmenu', ['$event'])
  protected onContextmenu(event: MouseEvent): void {
    if (this.allowSettings()) {
      event.preventDefault();
    }
  }

  protected openSettings(): void {
    const winRef = this.dialogRef.open(WindowWrapperComponent<WidgetSettingsFormComponent>, {
      width: '1000px',
      height: '600px',
      closeOnNavigation: true,
      disableClose: true,
      hasBackdrop: true,
      role: 'dialog',
      data: {
        content: WidgetSettingsFormComponent,
        label: 'Настройки',
        inputs: {
          // дилемма из-за передачи ссылки
          widget: _.cloneDeep(this.model()),
        },
      },
    });

    winRef.afterClosed().subscribe((result: WidgetSettingsFormComponent) => {
      if (result) {
        console.log(result.widget());
        this.model.set(result.widget());
      }
    });
  }
}
