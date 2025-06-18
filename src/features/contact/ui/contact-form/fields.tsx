"use client";

import { ChevronDown } from "lucide-react";
import { type ComponentPropsWithRef, useState } from "react";

import { cn } from "@/shared/design-system/lib/cn";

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

export function TextField({
  className,
  ...rest
}: ComponentPropsWithRef<"input">) {
  return (
    <input
      type="text"
      className={cn(
        // TODO: デザイントークンを利用する
        "h-[3.125rem] rounded-full border border-[#B6B6B6] px-6 text-sm tracking-[0.25em] transition-colors placeholder:text-[#848484]",
        "[[aria-invalid='true']]:border-red-600 [[aria-invalid='true']]:bg-red-50",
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
        // TODO: デザイントークンを利用する
        "block rounded-[1.25rem] border border-[#B6B6B6] px-6 py-4 text-sm leading-[1.6] tracking-[0.25em] transition-colors placeholder:text-[#848484]",
        "[[aria-invalid='true']]:border-red-600 [[aria-invalid='true']]:bg-red-50",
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
}

export function SelectField(props: SelectFieldProps) {
  const { options, placeholder, value, onChange, className, ...rest } = props;
  const initialValue = useInitialValue(value);
  const [changed, setChanged] = useState(false);

  return (
    <div className="relative">
      <select
        value={value}
        onChange={(event) => {
          if (!changed) {
            setChanged(true);
          }
          onChange?.(event);
        }}
        className={cn(
          // TODO: デザイントークンを利用する
          "h-[3.125rem] appearance-none rounded-full border border-[#B6B6B6] px-6 text-sm tracking-[0.25em] transition-colors [-webkit-appearance:none]",
          placeholder && !initialValue && !changed && "text-[#848484]",
          "[[aria-invalid='true']]:border-red-600 [[aria-invalid='true']]:bg-red-50",
          className,
        )}
        {...rest}
      >
        {placeholder && (
          <option value="" className="hidden">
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
      className={cn(
        "text-xs leading-[1.6] tracking-[0.15em] text-[#808080]",
        className,
      )}
      {...rest}
    />
  );
}

// ----------------------------------------

export function FieldErrorText(props: ComponentPropsWithRef<"p">) {
  const { className, ...rest } = props;

  return (
    <p
      className={cn(
        "text-xs leading-[1.6] tracking-[0.15em] text-red-600",
        className,
      )}
      {...rest}
    />
  );
}
