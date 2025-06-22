import { ArrowDown, ArrowRight } from "lucide-react";
import Link from "next/link";
import { type FC, type MouseEvent } from "react";

import { cn } from "@/shared/design-system/lib/cn";

export interface OutlinedButtonProps {
  className?: string;
  children: string;
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  rightIcon: "arrow-right" | "arrow-down";
  alignType: "left" | "center";
}

const icons = {
  "arrow-right": ArrowRight,
  "arrow-down": ArrowDown,
} as const satisfies Record<OutlinedButtonProps["rightIcon"], FC>;

// TODO: デザイントークンを利用する

export const OUTLINED_BUTTON_BASE_CLASS = cn(
  "relative h-8 cursor-pointer text-xs font-semibold tracking-[0.1em] text-[#000000] transition-colors before:absolute before:bottom-0 before:h-[1px] before:w-full before:bg-[#000000] hover:before:h-[2px]",
);

export function OutlinedButton(props: OutlinedButtonProps) {
  const { rightIcon, alignType, className, children, onClick } = props;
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
        onClick={onClick}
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
        onClick={onClick}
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

export interface OutlinedButtonLinkProps
  extends Omit<OutlinedButtonProps, "onClick"> {
  href: string;
}

export function OutlinedButtonLink(props: OutlinedButtonLinkProps) {
  const { rightIcon, alignType, className, children, href } = props;
  const Icon = icons[rightIcon];

  if (alignType === "left") {
    return (
      <Link
        className={cn(
          OUTLINED_BUTTON_BASE_CLASS,
          "inline-flex items-center justify-between",
          className,
        )}
        href={href}
      >
        <span>{children}</span>
        <Icon width={16} height={16} />
      </Link>
    );
  }

  if (alignType === "center") {
    return (
      <Link
        className={cn(
          OUTLINED_BUTTON_BASE_CLASS,
          "relative inline-flex items-center justify-center",
          className,
        )}
        href={href}
      >
        <span>{children}</span>
        <Icon
          className="absolute top-[50%] right-0 translate-y-[-50%]"
          width={16}
          height={16}
        />
      </Link>
    );
  }

  throw new Error(`Unexpected alignType: ${alignType}`);
}
