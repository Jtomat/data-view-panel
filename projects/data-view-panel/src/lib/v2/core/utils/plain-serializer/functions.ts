import type { SerializableField } from './types';
import * as _ from 'lodash';
import type { SerializationSchema } from './serializable-model';
import { SerializableModel } from './serializable-model';

export function serializeField<T extends object = any, TK extends keyof T = keyof T>(
  model: T,
  field: TK | string,
  config: SerializableField<T>,
): string | number | object | symbol {
  if (config.serializer) {
    return config.serializer(model, field, config);
  }

  const fieldData = _.get(model, field);

  if (fieldData instanceof SerializableModel) {
    return serializeModel(fieldData.plain, fieldData.schema);
  }

  return fieldData;
}

export function serializeModel<T extends object = any>(model: T, schema: SerializationSchema<T>): object {
  const base = {};

  Object.keys(schema).forEach(key => {
    const cfg = schema[key] as SerializableField<T>;

    const value = serializeField(model, key, cfg);

    _.set(base, cfg.path ?? key, value);
  });

  return base;
}

export function parseField<T extends object = any, TK extends keyof T = keyof T>(
  json: object,
  field: TK,
  config: SerializableField<T>,
): T[TK] {
  if (config.parser) {
    return config.parser(json, field, config);
  }

  if (config.path) {
    return _.get(json, config.path);
  }

  return _.get(json, field);
}

export function parseObject<T extends object = any>(plain: object, schema: SerializationSchema<T>): T {
  const base = {} as T;

  Object.keys(schema).forEach(key => {
    const cfg = schema[key];

    base[key] = parseField(plain, key, cfg);
  });

  return base;
}
