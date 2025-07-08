"use client";

import type * as LabelPrimitive from "@radix-ui/react-label";
import { Slot } from "@radix-ui/react-slot";
import * as React from "react";
import {
  Controller,
  type ControllerProps,
  type FieldPath,
  type FieldValues,
  FormProvider,
  useFormContext,
  useFormState,
} from "react-hook-form";

// https://ui.shadcn.com/docs/components/form を踏襲しつつ、下記の変更を施したもの。
//
// # FormItem, FormLabel, FormDescription, FormMessage
//
// スタイルを完全に抜いて外部から指定可能にする
//
// # FormControl
//
// 問題としてFormDescriptionが常にある前提のaria-describedbyが付与されるので、
// FormDescriptionあり・なしを分別できるよう修正

const Form = FormProvider;

interface FormFieldContextValue<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> {
  name: TName;
}

const FormFieldContext = React.createContext<FormFieldContextValue>(
  {} as FormFieldContextValue,
);

function FormField<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({ ...props }: ControllerProps<TFieldValues, TName>) {
  return (
    <FormFieldContext.Provider value={{ name: props.name }}>
      <Controller {...props} />
    </FormFieldContext.Provider>
  );
}

const useFormField = () => {
  const fieldContext = React.useContext(FormFieldContext);
  const itemContext = React.useContext(FormItemContext);
  const { getFieldState } = useFormContext();
  const formState = useFormState({ name: fieldContext.name });
  const fieldState = getFieldState(fieldContext.name, formState);

  if (!fieldContext) {
    throw new Error("useFormField should be used within <FormField>");
  }

  const { id } = itemContext;

  return {
    id,
    name: fieldContext.name,
    formItemId: `${id}-form-item`,
    formDescriptionId: `${id}-form-item-description`,
    formMessageId: `${id}-form-item-message`,
    ...fieldState,
  };
};

interface FormItemContextValue {
  id: string;
}

const FormItemContext = React.createContext<FormItemContextValue>(
  {} as FormItemContextValue,
);

function FormItem({ ...props }: React.ComponentProps<"div">) {
  const id = React.useId();

  return (
    <FormItemContext.Provider value={{ id }}>
      <div data-slot="form-item" {...props} />
    </FormItemContext.Provider>
  );
}

interface FormLabelProps
  extends React.ComponentProps<typeof LabelPrimitive.Root> {
  as: React.ElementType;
}

function FormLabel({ as: Component, ...props }: FormLabelProps) {
  const { error, formItemId } = useFormField();

  return (
    <Component
      data-slot="form-label"
      data-error={!!error}
      htmlFor={formItemId}
      {...props}
    />
  );
}

interface FormControlProps extends React.ComponentProps<typeof Slot> {
  /**
   * `<FormDescription />`があるか (その場合、`aria-describedby`にそのIDを含める)
   *
   * @default false
   */
  // NOTE: 自動検知させるのが理想
  // しかしshadcnのテンプレートの差分を保守し続けるのも微妙
  hasDescription?: boolean;
}

function FormControl({ hasDescription = false, ...props }: FormControlProps) {
  const { error, formItemId, formDescriptionId, formMessageId } =
    useFormField();

  let ariaDescribedby: string | undefined = undefined;
  if (hasDescription) {
    ariaDescribedby = !error
      ? `${formDescriptionId}`
      : `${formDescriptionId} ${formMessageId}`;
  } else {
    ariaDescribedby = !error ? undefined : formMessageId;
  }

  return (
    <Slot
      data-slot="form-control"
      id={formItemId}
      aria-describedby={ariaDescribedby}
      aria-invalid={!!error}
      {...props}
    />
  );
}

interface FormDescriptionProps extends React.ComponentProps<"p"> {
  as: React.ElementType;
}

function FormDescription({ as: Component, ...props }: FormDescriptionProps) {
  const { formDescriptionId } = useFormField();

  return (
    <Component data-slot="form-description" id={formDescriptionId} {...props} />
  );
}

interface FormMessageProps extends React.ComponentProps<"p"> {
  as: React.ElementType;
}

function FormMessage({ as: Component, ...props }: FormMessageProps) {
  const { error, formMessageId } = useFormField();
  const body = error ? String(error?.message ?? "") : props.children;

  if (!body) {
    return null;
  }

  return (
    <Component data-slot="form-message" id={formMessageId} {...props}>
      {body}
    </Component>
  );
}

export {
  useFormField,
  Form,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
  FormField,
};
