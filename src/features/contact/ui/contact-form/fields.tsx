"use client";

import { CircleIcon } from "lucide-react";
import { type ComponentProps, type ComponentPropsWithRef } from "react";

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
  "border-gray-dark typography-body-md aria-invalid:border-error-foreground aria-invalid:bg-error-background placeholder:text-gray-darkest border px-6 transition-colors",
);

// ----------------------------------------

export function TextField({
  className,
  ...rest
}: ComponentPropsWithRef<"input">) {
  return (
    <input
      type="text"
      className={cn(FIELD_BASE_CLASSES, "h-[3.125rem] rounded-full", className)}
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
        "block rounded-[1.25rem] py-4",
        className,
      )}
      {...rest}
    />
  );
}

// ----------------------------------------

export interface RadioOption<T extends string = string> {
  label: string;
  value: T;
}

export interface RadioGroupProps
  extends Omit<
    ComponentPropsWithRef<"div">,
    "onChange" | "onBlur" | "children"
  > {
  name?: string;
  options: RadioOption[];
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: ComponentProps<"input">["onBlur"];
}

export function RadioGroup(props: RadioGroupProps) {
  const {
    name,
    options,
    value,
    onChange,
    onBlur,
    "aria-invalid": ariaInvalid,
    ...rest
  } = props;

  return (
    <div {...rest}>
      {options.map((option) => (
        <label
          key={option.value}
          className="flex h-8 cursor-pointer items-center gap-x-2"
        >
          <input
            type="radio"
            name={name}
            value={option.value}
            checked={value === option.value}
            onChange={() => onChange?.(option.value)}
            onBlur={onBlur}
            className="peer sr-only"
          />
          <span
            data-invalid={ariaInvalid || undefined}
            className={join(
              "border-gray-dark flex size-4 items-center justify-center rounded-full border",
              "peer-checked:border-foreground peer-checked:[&>svg]:visible",
              "data-invalid:border-error-foreground data-invalid:bg-error-background",
              "peer-focus-visible:outline-foreground peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2",
            )}
          >
            <CircleIcon className="fill-foreground text-primary invisible size-2.5" />
          </span>
          <span className="typography-body-md block">{option.label}</span>
        </label>
      ))}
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
