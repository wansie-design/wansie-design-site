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

export interface RadioOption {
  label: string;
  value: string;
}

export interface RadioGroupProps
  extends Omit<ComponentPropsWithRef<"div">, "onChange" | "onBlur"> {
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
      {options.map((option) => {
        const checked = value === option.value;

        return (
          <label
            key={option.value}
            className="flex h-8 cursor-pointer items-center gap-x-2"
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={checked}
              onChange={() => onChange?.(option.value)}
              onBlur={onBlur}
              className="peer sr-only"
            />
            <span
              data-checked={checked || undefined}
              data-invalid={ariaInvalid || undefined}
              className={join(
                "border-gray-dark flex size-4 items-center justify-center rounded-full border",
                "data-checked:border-foreground data-invalid:border-error-foreground data-invalid:bg-error-background",
                "peer-focus-visible:outline-out peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2",
              )}
            >
              <CircleIcon
                className={join(
                  "fill-foreground text-primary size-2.5",
                  !checked && "hidden",
                )}
              />
            </span>
            <span className="typography-body-md block">{option.label}</span>
          </label>
        );
      })}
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
