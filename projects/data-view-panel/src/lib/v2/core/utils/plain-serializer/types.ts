export type MapperFunction<T extends object = any, TK extends keyof T = keyof T> = (
  json: object,
  field: TK | string,
  config: SerializableField<T>,
) => any;

/** Описание поля доступного для сериализации. */
export interface SerializableField<T extends object = any> {
  /** Расположение в JSON */
  path?: string;
  /**  */
  serializer?: MapperFunction<T>;
  parser?: MapperFunction<T>;
}
