import { type ComponentProps, type ComponentPropsWithRef } from "react";

import { cn, join } from "@/shared/design-system/lib/cn";

export function FieldLabel(props: ComponentPropsWithRef<"label">) {
  const { className, children, ...rest } = props;

  return (
    <label
      className={cn(
        "flex items-baseline gap-x-3 text-sm font-bold tracking-[0.06em]",
        className,
      )}
      {...rest}
    >
      {children}
      <span className="text-error-foreground -ml-1.5" aria-label="必須の項目">
        *
      </span>
    </label>
  );
}

// ----------------------------------------

// 枠で囲まず、下線だけの入力欄。触れると、下線が濃く太くなる。
const fieldBaseClassName =
  "border-b-foreground/40 focus:border-b-foreground aria-invalid:border-b-error-foreground placeholder:text-foreground/30 block w-full rounded-none border-0 border-b bg-transparent px-0 py-3 text-base outline-none transition-[border-color,box-shadow] focus:shadow-[0_1px_0_0_var(--color-foreground)] md:text-lg";

// ----------------------------------------

export function TextField({
  className,
  ...rest
}: ComponentPropsWithRef<"input">) {
  return (
    <input
      type="text"
      className={cn(fieldBaseClassName, className)}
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
      className={cn(fieldBaseClassName, "resize-y", className)}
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
        <label key={option.value} className="cursor-pointer">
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
              "border-foreground/40 block border px-4 py-2.5 text-sm transition-colors",
              "hover:border-foreground",
              "peer-checked:border-foreground peer-checked:bg-foreground peer-checked:text-white",
              "data-invalid:border-error-foreground",
              "peer-focus-visible:outline-foreground peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2",
            )}
          >
            {option.label}
          </span>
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
