import { type ComponentPropsWithRef } from "react";

import { cn } from "@/shared/design-system/lib/cn";

export interface TextAnchorProps extends ComponentPropsWithRef<"a"> {
  /**
   * @default false
   */
  external?: boolean;
}

export function TextAnchor(props: TextAnchorProps) {
  const { external = false, className, ...rest } = props;

  return (
    <a
      className={cn(
        "underline decoration-1 underline-offset-4 hover:decoration-2",
        external &&
          "mr-0.5 bg-[url('/icons/external-icon.svg')] bg-[length:14px_14px] bg-position-[right_center] bg-no-repeat pr-4",
        className,
      )}
      {...rest}
    />
  );
}
