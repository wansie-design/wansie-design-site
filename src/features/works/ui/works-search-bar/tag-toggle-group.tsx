"use client";

import {
  type ComponentPropsWithoutRef,
  type ReactNode,
  useEffect,
  useId,
  useState,
} from "react";

import { cn } from "@/shared/design-system/lib/cn";

function isTouchable() {
  return (
    "ontouchstart" in window ||
    navigator.maxTouchPoints > 0 ||
    window.matchMedia("(pointer:coarse)").matches
  );
}

export interface TagToggleGroupProps {
  label: string;
  children: ReactNode;
  className?: string;
  toggleContainerClassName?: string;
}

export function TagToggleGroup({
  label,
  children,
  className,
  toggleContainerClassName,
}: TagToggleGroupProps) {
  const id = useId();
  const [notTouchable, setNotTouchable] = useState(true);

  useEffect(() => {
    const touchable = isTouchable();
    setNotTouchable(!touchable);
  }, []);

  return (
    <div
      role="group"
      dir="ltr"
      aria-labelledby={id}
      className={cn("flex", className)}
    >
      <label
        id={id}
        className="sr-only inline-block shrink-0 basis-28 -translate-y-px font-bold sm:not-sr-only"
      >
        {label}
      </label>
      <div
        className={cn(
          "space-x-1.5 overflow-x-auto whitespace-nowrap lg:space-x-2.5",
          "sm:flex sm:flex-wrap sm:gap-y-1.5 sm:overflow-x-visible sm:whitespace-normal",
          !notTouchable && "scroll-hidden",
          toggleContainerClassName,
        )}
      >
        {children}
      </div>
    </div>
  );
}

export interface TagToggleProps
  extends Omit<
    ComponentPropsWithoutRef<"button">,
    "type" | "value" | "role" | "aria-checked"
  > {
  checked: boolean;
}

export function TagToggle({ checked, className, ...rest }: TagToggleProps) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={checked}
      className={cn(
        "inline-flex h-6 min-w-24 cursor-pointer items-center justify-center rounded-full px-2.5 indent-[0.1em] text-[0.625rem] font-bold tracking-[0.1em] transition-colors",
        "border-gray-darkest text-gray-darkest hover:bg-gray-light border bg-white",
        "[[aria-checked='true']]:text-foreground [[aria-checked='true']]:bg-gray-natural [[aria-checked='true']]:[transition:filter_200ms] [[aria-checked='true']]:hover:brightness-95",
        className,
      )}
      {...rest}
    />
  );
}
