"use client";

import { ChevronDown } from "lucide-react";
import { type ComponentPropsWithRef, useState } from "react";

import { cn, join } from "@/shared/design-system/lib/cn";

export function FieldLabel(props: ComponentPropsWithRef<"label">) {
  const { className, ...rest } = props;

  return (
    <label
      className={cn(
        "inline-block text-sm font-medium tracking-[0.25em]",
        className,
      )}
      {...rest}
    />
  );
}

// ----------------------------------------

// TODO: デザイントークンを利用する
const FIELD_BASE_CLASSES = join(
  "border border-[#B6B6B6] text-sm tracking-[0.25em] transition-colors [[aria-invalid='true']]:border-red-600 [[aria-invalid='true']]:bg-red-50",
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
        // TODO: デザイントークンを利用する
        "h-[3.125rem] rounded-full px-6 placeholder:text-[#848484]",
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
        // TODO: デザイントークンを利用する
        "block rounded-[1.25rem] px-6 py-4 placeholder:text-[#848484]",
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
          // TODO: デザイントークンを利用する
          FIELD_BASE_CLASSES,
          "h-[3.125rem] appearance-none rounded-full px-6 [-webkit-appearance:none] data-[placeholder-visible='true']:text-[#848484]",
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
      {/* TODO: デザイントークンを利用する */}
      <ChevronDown className="absolute top-[50%] right-4 translate-y-[-50%] text-[#808080]" />
    </div>
  );
}

// ----------------------------------------

export function FieldDescription(props: ComponentPropsWithRef<"p">) {
  const { className, ...rest } = props;

  return (
    <p
      // TODO: デザイントークンを利用する
      className={cn("text-xs tracking-[0.15em] text-[#808080]", className)}
      {...rest}
    />
  );
}

// ----------------------------------------

export function FieldErrorText(props: ComponentPropsWithRef<"p">) {
  const { className, ...rest } = props;

  return (
    <p
      className={cn("text-xs tracking-[0.15em] text-red-600", className)}
      {...rest}
    />
  );
}
