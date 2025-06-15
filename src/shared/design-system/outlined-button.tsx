import { ArrowDown, ArrowRight } from "lucide-react";
import { type ComponentPropsWithRef, type FC } from "react";

import { cn } from "@/shared/design-system/lib/cn";

export interface OutlinedButtonProps
  extends Omit<ComponentPropsWithRef<"button">, "type" | "children"> {
  rightIcon: "arrow-right" | "arrow-down";
  children: string;
  alignType: "left" | "center";
}

const icons = {
  "arrow-right": ArrowRight,
  "arrow-down": ArrowDown,
} as const satisfies Record<OutlinedButtonProps["rightIcon"], FC>;

export function OutlinedButton(props: OutlinedButtonProps) {
  const { rightIcon, children, alignType, className, ...rest } = props;
  const Icon = icons[rightIcon];

  if (alignType === "left") {
    return (
      <button
        type="button"
        className={cn(
          // TODO: デザイントークンを利用する
          // TODO: font familyをMont（あるいはその他）にする
          "inline-flex h-6 cursor-pointer items-start border-b border-b-gray-300 text-xs leading-0 font-semibold transition-colors hover:border-b-[#000000]",
          className,
        )}
        {...rest}
      >
        {/* TODO: デザイントークンを利用する */}
        <span className="flex items-center tracking-[0.1em] text-[#000000]">
          <span>{children}</span>
          <Icon className="ml-4" width={16} height={16} />
        </span>
      </button>
    );
  }

  if (alignType === "center") {
    return (
      <button
        type="button"
        className={cn(
          // TODO: デザイントークンを利用する
          // TODO: font familyをMont（あるいはその他）にする
          "relative inline-flex h-6 cursor-pointer items-start border-b border-b-gray-300 text-xs font-semibold transition-colors hover:border-b-[#000000]",
          className,
        )}
        {...rest}
      >
        {/* TODO: デザイントークンを利用する */}
        <span className="mx-auto tracking-[0.1em] text-[#000000]">
          {children}
        </span>
        <Icon className="absolute top-0 right-0" width={16} height={16} />
      </button>
    );
  }

  return null;
}
