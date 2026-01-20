import { Component, computed, effect, inject, model, untracked } from '@angular/core';
import type { MatDialogRef } from '@angular/material/dialog';
import { MatDialog } from '@angular/material/dialog';
import type { FormGroup } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { WidgetRepositoryTableComponent } from '../widget-repository-table/widget-repository-table.component';
import type { WindowWrapperComponent } from '../../utils/window-wrapper/window-wrapper.component';
import type { WidgetModel } from '../widget.model';
import { WidgetContainerComponent } from '../widget-container/widget-container.component';
import { JsonPipe } from '@angular/common';
import { buildSettingsFormFor } from '../../services/widget-repository/utils';
import { ObjectPickerInputComponent } from '../../../base/components/object-picker-input/object-picker-input.component';
import type { WidgetMetadata } from '../../services/widget-repository/';
import { WidgetRepositoryService } from '../../services/widget-repository';

/**
 * todo: создать полноценный контейнер окна
 */
@Component({
  selector: 'dvp-widget-settings-form',
  imports: [ReactiveFormsModule, WidgetContainerComponent, JsonPipe, ObjectPickerInputComponent],
  templateUrl: './widget-settings-form.component.html',
  styleUrl: './widget-settings-form.component.scss',
  standalone: true,
})
export class WidgetSettingsFormComponent {
  protected readonly repoTable = WidgetRepositoryTableComponent;

  public widget = model<WidgetModel>(null);
  protected formGroup: FormGroup;
  protected selectWinRef: MatDialogRef<WindowWrapperComponent>;
  protected formChanges = new Subscription();

  protected contentMeta = model<WidgetMetadata>();
  protected form = computed(() => buildSettingsFormFor(this.widget()?.contentToken));
  protected contentChanged = effect(() => {
    const widget = untracked(this.widget);

    if (this.contentMeta()?.token && this.contentMeta()?.token !== widget.contentToken) {
      this.widget.set({ ...widget, contentToken: this.contentMeta()?.token });
    }
  });
  protected widgetChanged = effect(() => {
    if (this.widget().contentToken !== untracked(this.contentMeta)?.token) {
      this.contentMeta.set(WidgetRepositoryService.getWidgetMetadata(this.widget().contentToken));
    }
  });

  // менеджер диалогового окна
  protected dialogRef = inject(MatDialog);
}
