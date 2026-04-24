import { ComputedRef } from 'vue';

import { FormItemLayout, FormItemType } from '../enums';
import { NestedKeyOf, TypeAtPath } from './utils';

export type ActionPossibleValue = string | number;

export type FormComponentCommonPropsValue = {
  disabled?: boolean;
  loading?: boolean;
};

export type FormCommonPropsValue = FormComponentCommonPropsValue & {
  compact?: boolean;
  editable?: boolean;
  creating?: boolean;
  insideGroup?: boolean;
  insideColumn?: boolean;
  filtering?: boolean;
};

export type FormCommonOptionsProps<T> = {
  options?: T;
};

export type FormGeneralPropsValue<T> = {
  data?: T | undefined;
  source?: string;
  modelValue?: unknown;
} & FormCommonPropsValue;

export type FormGeneralPropsWithOptionsValue<T, G> =
  FormGeneralPropsValue<T> & { options: G };

export type FormItemEmitsValue = {
  action: [unknown];
};

export type FormItemFieldValueFunction = () => unknown;

export type FormItemFieldValue<
  T,
  P extends string,
  K extends Record<string, unknown> = Record<string, unknown>,
> = {
  key?: string;
  component: object;
  dataTestId?: string;
  description?: string;
  initial?: TypeAtPath<T, P> | FormItemFieldValueFunction;
  type: string;
  disabled?: boolean | ComputedRef<boolean>;
  validate: unknown;
  title?: string;
  withErrorTooltip?: boolean;
} & FormCommonOptionsProps<K>;

export interface FormItemGroupValue<T> {
  isOpen?: boolean;
  items: Array<FormItemValue<T, keyof T & string>>;
  required?: boolean;
  title?: string;
}

export interface FormItemColumnsValue<T> {
  columns: Array<Array<FormItemValue<T, keyof T & string>>>;
  layout?: FormItemLayout;
}

export type FormItemFieldPossibleValue<T, P extends string = NestedKeyOf<T>> =
  | FormItemFieldValue<T, P>
  | FormItemGroupValue<P extends keyof T ? NonNullable<T[P]> : never>
  | Array<FormItemFieldValue<T, P>>
  | FormItemColumnsValue<T>;

export type FormItemErrorValue = { code: number; message: string };

export interface FormItemValue<T, P extends string = NestedKeyOf<T>> {
  error?: FormItemErrorValue;
  key?: P;
  label?: string;
  layout?: FormItemLayout;
  required: boolean;
  type: FormItemType;
  value: P extends keyof T
    ? T[P] extends object | undefined
      ? FormItemFieldPossibleValue<T, P>
      : FormItemFieldValue<T, P>
    : FormItemFieldValue<T, P>;
}
