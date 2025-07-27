import { type ComponentPropsWithRef } from "react";

import { cn } from "@/shared/design-system/lib/cn";

export interface TagToggleProps
  extends Omit<
    ComponentPropsWithRef<"button">,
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
        "aria-checked:text-foreground aria-checked:border-foreground aria-checked:bg-gray-natural aria-checked:[transition:filter_200ms] aria-checked:hover:brightness-95",
        className,
      )}
      {...rest}
    />
  );
}
