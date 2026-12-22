import { type ComponentPropsWithRef } from "react";

import { cn } from "@/shared/design-system/lib/cn";

export function WorkTagGroupsAlign({
  className,
  ...props
}: ComponentPropsWithRef<"div">) {
  return (
    <div className={cn("space-y-1 sm:space-y-2.5", className)} {...props} />
  );
}
