"use client";

import { ChevronDown } from "lucide-react";
import { type ComponentPropsWithRef, useState } from "react";

import { cn } from "@/shared/design-system/lib/cn";

export function FormLabel(props: ComponentPropsWithRef<"label">) {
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

export interface TextFieldProps extends ComponentPropsWithRef<"input"> {
  isError?: boolean;
}

export function TextField(props: TextFieldProps) {
  const { isError, className, ...rest } = props;

  return (
    <input
      type="text"
      className={cn(
        // TODO: デザイントークンを利用する
        "h-[3.125rem] rounded-full border border-[#B6B6B6] px-6 text-sm tracking-[0.25em] transition-[color,box-shadow] placeholder:text-[#848484]",
        isError && "border-red-600 bg-red-50",
        className,
      )}
      {...rest}
    />
  );
}

// ----------------------------------------

export interface TextareaFieldProps extends ComponentPropsWithRef<"textarea"> {
  isError?: boolean;
}

export function TextareaField(props: TextareaFieldProps) {
  const { isError, className, ...rest } = props;

  return (
    <textarea
      className={cn(
        // TODO: デザイントークンを利用する
        "block rounded-[1.25rem] border border-[#B6B6B6] px-6 py-4 text-sm leading-[1.6] tracking-[0.25em] transition-colors placeholder:text-[#848484]",
        isError && "border-red-600 bg-red-50",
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
  options: SelectOption[];
  placeholder?: string;
  isError?: boolean;
}

export function SelectField(props: SelectFieldProps) {
  const { options, placeholder, isError, value, onChange, className, ...rest } =
    props;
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
          !initialValue && !changed && "text-[#848484]",
          isError && "border-red-600 bg-red-50",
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

export function FormErrorText(props: ComponentPropsWithRef<"p">) {
  const { className, ...rest } = props;

  return (
    <p
      className={cn("text-xs tracking-[0.15em] text-red-600", className)}
      {...rest}
    />
  );
}
