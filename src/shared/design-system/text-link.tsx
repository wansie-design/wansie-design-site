import { type ComponentPropsWithRef } from "react";

import { cn } from "@/shared/design-system/lib/cn";

export interface TextLinkProps extends ComponentPropsWithRef<"a"> {
  /**
   * @default false
   */
  externalIcon?: boolean;
}

export function TextLink(props: TextLinkProps) {
  const { externalIcon = false, className, ...rest } = props;

  return (
    <a
      className={cn(
        "underline decoration-1 underline-offset-4 hover:decoration-2",
        externalIcon &&
          "mr-0.5 bg-[url('/icons/external-icon.svg')] bg-[length:14px_14px] bg-position-[right_center] bg-no-repeat pr-4",
        className,
      )}
      {...rest}
    />
  );
}
