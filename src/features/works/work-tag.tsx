import { type ElementType } from "react";

import { type ComponentPropsWithAs } from "@/shared/design-system/lib/as-prop";
import { cn } from "@/shared/design-system/lib/cn";

type Variant = "keyword" | "category";

export type WorkTagProps<T extends ElementType> = ComponentPropsWithAs<
  T,
  "a"
> & {
  variant: Variant;
  checked?: boolean;
};

export function WorkTag<T extends ElementType>(props: WorkTagProps<T>) {
  const {
    as: Comp = "a",
    className,
    variant,
    checked,
    children,
    ...rest
  } = props;

  return (
    <Comp
      data-variant={variant}
      data-checked={checked}
      className={cn(
        "border-foreground/40 inline-flex h-7 min-w-auto cursor-pointer items-center border bg-white px-2.5 text-[0.6875rem] font-bold tracking-[0.1em] uppercase transition-colors",
        "hover:bg-foreground hover:border-foreground active:bg-foreground hover:text-white active:text-white",
        "data-[checked=true]:bg-foreground data-[checked=true]:text-white",
        className,
      )}
      {...rest}
    >
      {children}
    </Comp>
  );
}
