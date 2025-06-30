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
        "bg-foreground inline-flex h-16 cursor-pointer items-center justify-center rounded-full px-6 text-lg font-medium text-white transition-colors",
        "hover:not-disabled:bg-foreground/85 active:not-disabled:bg-foreground/85",
        "disabled:cursor-not-allowed disabled:opacity-30",
        className,
      )}
      {...rest}
    />
  );
}
