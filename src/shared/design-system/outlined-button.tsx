import { ArrowDown, ArrowRight } from "lucide-react";
import { type ElementType, type FC } from "react";

import { cn, join } from "@/shared/design-system/lib/cn";

import { type ComponentPropsWithAs } from "./lib/as-prop";

export type OutlinedButtonProps<T extends ElementType = ElementType> =
  ComponentPropsWithAs<T, "button"> & {
    rightIcon: "arrow-right" | "arrow-down";
    alignType: "left" | "center";
  };

const icons = {
  "arrow-right": ArrowRight,
  "arrow-down": ArrowDown,
} as const satisfies Record<OutlinedButtonProps["rightIcon"], FC>;

const baseClassName = join(
  "relative h-8 cursor-pointer text-xs font-medium tracking-[0.1em] text-foreground transition-colors active:text-foreground/70",
  // before要素は、transition-colorsを指定しただけでは何故かdurationが効かない
  "before:absolute before:bottom-0 before:h-[1px] before:w-full before:bg-foreground before:transition-colors before:duration-150 hover:before:h-[2px] active:before:bg-foreground/70",
);

export function OutlinedButton<T extends ElementType>(
  props: OutlinedButtonProps<T>,
) {
  const {
    as: Comp = "button",
    rightIcon,
    alignType,
    className,
    children,
    ...rest
  } = props;
  const Icon = icons[rightIcon];

  if (alignType === "left") {
    return (
      <Comp
        className={cn(
          baseClassName,
          "inline-flex items-center justify-between",
          className,
        )}
        {...rest}
      >
        <span>{children}</span>
        <Icon width={16} height={16} />
      </Comp>
    );
  }

  if (alignType === "center") {
    return (
      <Comp
        className={cn(
          baseClassName,
          "inline-flex items-center justify-center",
          className,
        )}
        {...rest}
      >
        <span>{children}</span>
        <Icon
          className="absolute top-[50%] right-0 translate-y-[-50%]"
          width={16}
          height={16}
        />
      </Comp>
    );
  }

  throw new Error(`Unexpected alignType: ${alignType}`);
}
