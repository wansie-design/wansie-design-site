import { type ComponentProps, type ComponentPropsWithRef } from "react";

import { cn, join } from "@/shared/design-system/lib/cn";

export function FieldLabel(props: ComponentPropsWithRef<"label">) {
  const { className, ...rest } = props;

  return <label className={cn("block", className)} {...rest} />;
}

// 大きな英字の見出しと、下に小さく日本語の項目名
export function LabelText({
  no,
  en,
  ja,
}: {
  no: string;
  en: string;
  ja: string;
}) {
  return (
    <>
      <span className="text-foreground/40 block text-[0.625rem] tracking-[0.2em] tabular-nums">
        {no}
      </span>
      <span className="mt-1 block text-lg leading-none font-bold tracking-[-0.01em] uppercase md:text-xl">
        {en}
      </span>
      <span className="text-foreground/60 mt-2 block text-xs tracking-[0.08em]">
        {ja}
        <span className="text-error-foreground ml-1" aria-label="必須の項目">
          *
        </span>
      </span>
    </>
  );
}

// ----------------------------------------

// 枠で囲まず、行の罫線の間に書き込む。触れると、下の濃い線が出る。
const fieldBaseClassName =
  "block w-full rounded-none border-0 border-b border-b-transparent bg-transparent px-0 py-2 text-base text-foreground outline-none transition-colors placeholder:text-foreground/30 focus:border-b-foreground focus-visible:outline-none aria-invalid:border-b-error-foreground md:text-lg";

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
              "border-foreground/30 -mt-px -ml-px flex h-full items-center justify-center border px-1.5 py-3.5 text-center text-[0.8125rem] font-bold tracking-[0.02em] transition-colors",
              "hover:bg-foreground/5",
              "peer-checked:border-foreground peer-checked:bg-foreground peer-checked:text-white",
              "data-invalid:border-error-foreground",
              "peer-focus-visible:outline-foreground peer-focus-visible:outline-2 peer-focus-visible:-outline-offset-4",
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
