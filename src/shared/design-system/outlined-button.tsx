import { ArrowDown, ArrowRight } from "lucide-react";
import { type ComponentPropsWithRef, type FC } from "react";

import { cn } from "@/shared/design-system/lib/cn";

export interface OutlinedButtonProps
  extends Omit<ComponentPropsWithRef<"button">, "type"> {
  rightIcon: "arrow-right" | "arrow-down";
  alignType: "left" | "center";
}

const icons = {
  "arrow-right": ArrowRight,
  "arrow-down": ArrowDown,
} as const satisfies Record<OutlinedButtonProps["rightIcon"], FC>;

// TODO: デザイントークンを利用する

export const OUTLINED_BUTTON_BASE_CLASS = cn(
  "h-8 cursor-pointer border-b tracking-[0.1em] text-[#000000] border-b-[#000000] text-xs font-semibold transition-colors",
);

export function OutlinedButton(props: OutlinedButtonProps) {
  const { rightIcon, children, alignType, className, ...rest } = props;
  const Icon = icons[rightIcon];

  if (alignType === "left") {
    return (
      <button
        type="button"
        className={cn(
          OUTLINED_BUTTON_BASE_CLASS,
          "inline-flex items-center justify-between",
          className,
        )}
        {...rest}
      >
        <span>{children}</span>
        <Icon width={16} height={16} />
      </button>
    );
  }

  if (alignType === "center") {
    return (
      <button
        type="button"
        className={cn(
          OUTLINED_BUTTON_BASE_CLASS,
          "relative inline-flex items-center justify-center",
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
      </button>
    );
  }

  throw new Error(`Unexpected alignType: ${alignType}`);
}
