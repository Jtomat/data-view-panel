import type { Type, TypeDecorator } from '@angular/core';
import { WidgetRepositoryService } from './widget-repository.service';
import type { WidgetComponent } from '../../widget';
import type { SettingMetadata, WidgetMetadata } from './types';

// eslint-disable-next-line @typescript-eslint/naming-convention
export function Widget(metadata: WidgetMetadata): TypeDecorator {
  // eslint-disable-next-line prefer-arrow/prefer-arrow-functions
  return function (target: Type<WidgetComponent>, propertyName: string, descriptor: PropertyDescriptor): void {
    WidgetRepositoryService.registerWidget(metadata, target);
  } as TypeDecorator;
}

// eslint-disable-next-line @typescript-eslint/naming-convention
export function WidgetSetting(metadata: SettingMetadata): TypeDecorator {
  // eslint-disable-next-line prefer-arrow/prefer-arrow-functions
  return function (target: Type<WidgetComponent>, propertyName: string, descriptor: PropertyDescriptor): void {
    WidgetRepositoryService.registerInputFor(target, propertyName, metadata);
  } as TypeDecorator;
}
