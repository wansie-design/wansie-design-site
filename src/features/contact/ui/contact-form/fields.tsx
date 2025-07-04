"use client";

import { ChevronDown } from "lucide-react";
import { type ComponentPropsWithRef, useState } from "react";

import { cn, join } from "@/shared/design-system/lib/cn";

export function FieldLabel(props: ComponentPropsWithRef<"label">) {
  const { className, children, ...rest } = props;

  return (
    <label
      className={cn("typography-body-md inline-block font-medium", className)}
      {...rest}
    >
      {children}
      <span
        className="ml-1.5 inline-block text-red-600"
        aria-label="必須の項目"
      >
        *
      </span>
    </label>
  );
}

// ----------------------------------------

const FIELD_BASE_CLASSES = join(
  "border border-gray-dark typography-body-md transition-colors [[aria-invalid='true']]:border-error-foreground [[aria-invalid='true']]:bg-error-background",
);

// ----------------------------------------

export function TextField({
  className,
  ...rest
}: ComponentPropsWithRef<"input">) {
  return (
    <input
      type="text"
      className={cn(
        FIELD_BASE_CLASSES,
        "placeholder:text-gray-darkest h-[3.125rem] rounded-full px-6",
        className,
      )}
      {...rest}
    />
  );
}

// ----------------------------------------

export function TextareaField({
  className,
  ...rest
}: ComponentPropsWithRef<"textarea">) {
  return (
    <textarea
      className={cn(
        FIELD_BASE_CLASSES,
        "placeholder:text-gray-darkest block rounded-[1.25rem] px-6 py-4",
        className,
      )}
      {...rest}
    />
  );
}

// ----------------------------------------

function useInitialValue<T>(value: T) {
  return useState(value)[0];
}

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectFieldProps
  extends Omit<ComponentPropsWithRef<"select">, "children"> {
  options: readonly SelectOption[];
  placeholder?: string;
  selectClassName?: string;
}

export function SelectField(props: SelectFieldProps) {
  const {
    options,
    placeholder,
    selectClassName,
    value,
    onChange,
    className,
    ...rest
  } = props;
  const initialValue = useInitialValue(value);
  const [changed, setChanged] = useState(false);

  const placeholderVisible = placeholder && !initialValue && !changed;

  return (
    <div className={cn("relative", className)}>
      <select
        value={value}
        onChange={(event) => {
          if (!changed) {
            setChanged(true);
          }
          onChange?.(event);
        }}
        data-placeholder-visible={placeholderVisible}
        className={cn(
          FIELD_BASE_CLASSES,
          "data-[placeholder-visible='true']:text-gray-darkest h-[3.125rem] appearance-none rounded-full px-6 [-webkit-appearance:none]",
          selectClassName,
        )}
        {...rest}
      >
        {placeholder && (
          <option value="" disabled={changed}>
            {placeholder}
          </option>
        )}
        {options.map(({ value, label }) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
      <ChevronDown className="text-gray-darkest absolute top-[50%] right-4 translate-y-[-50%]" />
    </div>
  );
}

// ----------------------------------------

export function FieldDescription(props: ComponentPropsWithRef<"p">) {
  const { className, ...rest } = props;

  return (
    <p
      className={cn("typography-body-sm text-gray-darkest", className)}
      {...rest}
    />
  );
}

// ----------------------------------------

export function FieldErrorText(props: ComponentPropsWithRef<"p">) {
  const { className, ...rest } = props;

  return (
    <p
      className={cn("typography-body-sm text-error-foreground", className)}
      {...rest}
    />
  );
}
