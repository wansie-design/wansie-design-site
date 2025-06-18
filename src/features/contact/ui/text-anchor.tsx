import { type ComponentPropsWithRef } from "react";

import { cn } from "@/shared/design-system/lib/cn";

export function TextAnchor(props: ComponentPropsWithRef<"a">) {
  const { className, ...rest } = props;

  return (
    <a
      className={cn("underline underline-offset-2 hover:opacity-80", className)}
      {...rest}
    />
  );
}
