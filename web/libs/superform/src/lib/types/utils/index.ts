
export type NestedKeyOf<T> = {
  [K in keyof T & (string | number)]: T[K] extends object | undefined
    ? `${K}` | `${K}.${NestedKeyOf<NonNullable<T[K]>>}`
    : `${K}`;
}[keyof T & (string | number)];

type NestedKeyValueObject<K extends string, V> = {
  key: K;
  value: V | NestedKeyValueObject<string, unknown>;
};

export type TypeAtPath<T, P extends string> = P extends keyof T
  ? T[P]
  : P extends `${infer K}.${infer R}`
    ? K extends keyof T
      ? NonNullable<T[K]> extends object
        ? TypeAtPath<NonNullable<T[K]>, R>
        : never
      : never
    : never;

export type ExtractNestedKeyValuesKeys<
  T extends NestedKeyValueObject<string, unknown>,
> =
  | T['key']
  | {
      [K in keyof T]: T[K] extends NestedKeyValueObject<string, unknown>
        ? ExtractNestedKeyValuesKeys<T[K]>
        : never;
    }[keyof T];
