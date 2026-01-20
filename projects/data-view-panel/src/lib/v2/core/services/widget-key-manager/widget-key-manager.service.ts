import * as _ from 'lodash';
import type { WidgetModel } from '../../widget';

export abstract class WidgetKeyManagerService {
  /* маппа ТИП-[НОМЕР-ИСПОЛЬУЕМОСТЬ В ТЕКУЩЕЙ СЕССИИ]
     protected usedKeys: Record<string, Array<number>> = {}; */

  public static validateWidgetId(model: WidgetModel): string {
    if (!model.id) {
      return _.uniqueId(`${model.contentToken}_`);
    } else {
      const [token, key] = model.id.split('_');

      if (key && token !== model.contentToken) {
        return _.uniqueId(`${model.contentToken}_`);
      }
    }

    return model.id;
  }

  public optimizeWidget(model: WidgetModel): void {
    // todo: check widget tree and set id based on counter
  }
}
