import { type ElementType } from "react";

import { cn } from "@/shared/design-system/lib/cn";

import { type ComponentPropsWithAs } from "./lib/as-prop";

export type UnderlineButtonProps<T extends ElementType> = ComponentPropsWithAs<
  T,
  "button"
>;

export function UnderlineButton<T extends ElementType>(
  props: UnderlineButtonProps<T>,
) {
  const { as: Comp = "button", className, ...rest } = props;

  return (
    <Comp
      className={cn(
        "text-foreground active:text-foreground/70 relative h-8 cursor-pointer text-xs font-medium tracking-[0.05em] transition-colors",
        // before要素は、transition-colorsを指定しただけでは何故かdurationが効かない
        "before:bg-foreground active:before:bg-foreground/70 before:absolute before:bottom-0 before:h-[1px] before:w-full before:transition-colors before:duration-150 hover:before:h-[2px]",
        className,
      )}
      {...rest}
    />
  );
}
