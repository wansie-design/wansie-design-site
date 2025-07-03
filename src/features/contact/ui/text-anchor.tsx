import { type ComponentPropsWithRef } from "react";

import { cn, join } from "@/shared/design-system/lib/cn";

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
        "underline decoration-1 underline-offset-4 transition-opacity hover:decoration-2",
        external &&
          join(
            "bg-[url('/icons/external-icon.svg')]",
            "bg-[length:14px_14px]",
            "bg-[position:4px_40%]",
            "bg-no-repeat",
            "pl-5",
          ),
        className,
      )}
      {...rest}
    />
  );
}
