import { type ComponentPropsWithRef } from "react";

import { cn } from "@/shared/design-system/lib/cn";

/**
 * UIを実装するまで適当にレイアウトを埋めるためのコンポーネント
 */
export function Placeholder({
  className,
  ...rest
}: ComponentPropsWithRef<"div">) {
  return (
    <div
      className={cn(
        "bg-gray-natural text-foreground flex items-center justify-center",
        className,
      )}
      {...rest}
    />
  );
}
