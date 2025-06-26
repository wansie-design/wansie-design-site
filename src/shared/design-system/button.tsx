import Link from "next/link";
import { type ComponentPropsWithRef } from "react";

import { cn } from "./lib/cn";

type SomeRequired<T, K extends keyof T> = Omit<T, K> & Required<Pick<T, K>>;

const BASE_CLASS = cn(
  "h-16 cursor-pointer rounded-full border border-foreground bg-foreground px-6 text-lg font-medium text-white transition-colors",
);

export type ButtonProps = SomeRequired<ComponentPropsWithRef<"button">, "type">;

export function Button(props: ButtonProps) {
  const { className, ...rest } = props;

  return (
    // eslint-disable-next-line react/button-has-type
    <button
      className={cn(
        BASE_CLASS,
        "hover:not-disabled:text-foreground hover:not-disabled:bg-white disabled:cursor-not-allowed disabled:opacity-30",
        className,
      )}
      {...rest}
    />
  );
}

export function ButtonLink(props: ComponentPropsWithRef<typeof Link>) {
  const { className, ...rest } = props;

  return (
    <Link
      className={cn(
        BASE_CLASS,
        "hover:text-foreground inline-flex items-center justify-center hover:bg-white",
        className,
      )}
      {...rest}
    />
  );
}
