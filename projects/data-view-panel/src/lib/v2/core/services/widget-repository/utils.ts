import { TEXT_INPUT } from '../../../base/components/text-input/text-input.component';
import { DASHBOARD } from '../../widget-group/dashboard/dashboard.component';
import type { WidgetGroupElement, WidgetGroupModel } from '../../widget-group/widget-group.model';
import { UNIT_INPUT } from '../../../base/components/unit-input/unit-input.component';
import { COLOR_INPUT } from '../../../base/components/color-input/color-input.component';
import type { WidgetContainerSettings } from '../../widget/widget.model';

import { UnitEnum } from '../../utils/css-styling/utils';
import * as _ from 'lodash';
import { WidgetRepositoryService } from './widget-repository.service';

/** Создать описание группы виджетов для настройки контейнера. */
export function buildContainerForm(): WidgetGroupModel {
  return {
    id: 'container',
    contentToken: DASHBOARD,
    container: {
      label: 'Контейнер',
      allowSettings: false,
      padding: {
        left: { unit: UnitEnum.Rem, value: 1 },
      },
    },
    settings: {
      isIsolatedIn: 'container',
      allowReorder: false,
      children: [
        {
          id: 'label',
          contentToken: TEXT_INPUT,
          container: { allowSettings: false },
          settings: {
            fieldLabel: 'Заголовок',
          },
        },
        {
          id: 'padding',
          contentToken: UNIT_INPUT,
          container: { allowSettings: false },
          settings: {
            fieldLabel: 'Отступы',
          },
        },
        {
          id: 'border',
          contentToken: DASHBOARD,
          container: {
            allowSettings: false,
            label: 'Рамка',
            padding: {
              left: { unit: UnitEnum.Rem, value: 1 },
            },
          },
          settings: {
            isIsolatedIn: 'border',
            allowReorder: false,
            children: [
              {
                contentToken: UNIT_INPUT,
                id: 'size',
                container: { allowSettings: false },
                settings: {
                  fieldLabel: 'Ширина',
                },
              },
              {
                contentToken: COLOR_INPUT,
                id: 'color',
                container: { allowSettings: false },
                settings: {
                  fieldLabel: 'Цвет',
                },
              },
              {
                contentToken: UNIT_INPUT,
                id: 'radius',
                container: { allowSettings: false },

                settings: {
                  fieldLabel: 'Скругление краев',
                },
              },
            ],
          },
        },
      ],
      /* label?: string;
               padding?: PaddingComplex;
               border?: BorderComplex;
               allowSettings?: boolean; */
    },
  };
}

/** Создать описание группы виджетов для настройки выбранного. */
export function buildSettingsFormFor(token: string, styling?: Partial<WidgetContainerSettings>): WidgetGroupModel {
  return {
    id: 'model',
    contentToken: DASHBOARD,
    container: { allowSettings: false },
    settings: {
      allowReorder: false,
      children: [buildContainerForm(), buildInputFormFor(token)].filter(i => !!i),
    },
  };
}

/** Создать описание группы виджетов для настройки Input-параметров выбранного. */
export function buildInputFormFor(token: string, styling?: Partial<WidgetContainerSettings>): WidgetGroupModel {
  const children: Array<WidgetGroupElement> = [];

  WidgetRepositoryService.getInputsMetadataOfToken(token).forEach(input => {
    children.push({
      id: input.field,
      contentToken: input.inputCmp,
      container: { allowSettings: false },
      settings: {
        fieldLabel: input.name,
      },
    });
  });

  if (_.isEmpty(children)) {
    return null;
  }

  return {
    id: 'settings',
    contentToken: DASHBOARD,
    container: {
      allowSettings: false,
      padding: {
        left: { unit: UnitEnum.Rem, value: 1 },
      },
      label: 'Параметры',
    },
    settings: {
      allowReorder: false,
      isIsolatedIn: 'settings',
      children,
    },
  };
}
