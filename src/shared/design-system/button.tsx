import { type ComponentPropsWithRef } from "react";

import { cn } from "./lib/cn";

type SomeRequired<T, K extends keyof T> = Omit<T, K> & Required<Pick<T, K>>;

export type ButtonProps = SomeRequired<ComponentPropsWithRef<"button">, "type">;

export function Button(props: ButtonProps) {
  const { className, ...rest } = props;

  return (
    <button
      className={cn(
        "h-16 cursor-pointer rounded-full border border-[#1F1F1F] bg-[#1F1F1F] px-6 text-lg font-medium text-white outline-offset-2 outline-[#1F1F1F] transition-colors hover:not-disabled:bg-white hover:not-disabled:text-[#1F1F1F] focus-visible:outline-2 disabled:cursor-not-allowed disabled:opacity-30",
        className,
      )}
      {...rest}
    />
  );
}
