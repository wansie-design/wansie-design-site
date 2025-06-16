import { type ComponentPropsWithRef } from "react";

import { cn } from "../design-system/lib/cn";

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
        "flex items-center justify-center bg-gray-300 text-gray-600",
        className,
      )}
      {...rest}
    />
  );
}

export function PlaceholderList({
  className,
  ...rest
}: ComponentPropsWithRef<"div">) {
  return <div className={cn("flex flex-col gap-y-1", className)} {...rest} />;
}
