import { type ElementType } from "react";

import { type ComponentPropsWithAs } from "./lib/as-prop";
import { cn } from "./lib/cn";

export type ButtonProps<T extends ElementType> = ComponentPropsWithAs<
  T,
  "button"
>;

export function Button<T extends ElementType>(props: ButtonProps<T>) {
  const { as: Comp = "button", className, ...rest } = props;

  return (
    <Comp
      className={cn(
        "bg-foreground border-foreground inline-flex h-16 cursor-pointer items-center justify-center border px-6 text-sm font-bold tracking-[0.12em] text-white transition-colors",
        "hover:not-disabled:text-foreground active:not-disabled:text-foreground hover:not-disabled:bg-white active:not-disabled:bg-white",
        "disabled:cursor-not-allowed disabled:opacity-30",
        className,
      )}
      {...rest}
    />
  );
}
