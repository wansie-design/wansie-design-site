import { type ComponentPropsWithRef } from "react";

import { cn } from "@/shared/design-system/lib/cn";

export function TextAnchor(props: ComponentPropsWithRef<"a">) {
  const { className, ...rest } = props;

  return (
    <a
      className={cn(
        "underline underline-offset-2 transition-opacity hover:opacity-70",
        className,
      )}
      {...rest}
    />
  );
}
