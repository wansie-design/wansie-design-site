import { Hash as HashIcon, Tag as TagIcon } from "lucide-react";
import { type ElementType, type FC } from "react";

import { type ComponentPropsWithAs } from "@/shared/design-system/lib/as-prop";
import { cn } from "@/shared/design-system/lib/cn";

type Variant = "keyword" | "category";

const Icons = {
  category: TagIcon,
  keyword: HashIcon,
} as const satisfies Record<Variant, FC>;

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

  const Icon = Icons[variant];

  return (
    <Comp
      data-checked={checked}
      className={cn(
        "border-foreground inline-flex h-6 min-w-auto cursor-pointer items-center gap-x-1.5 rounded-full border bg-white px-2 text-[0.625rem] font-bold tracking-[0.1em] transition-colors",
        "hover:bg-gray-light active:bg-gray-light",
        "data-[checked=true]:bg-foreground data-[checked=true]:text-white",
        className,
      )}
      {...rest}
    >
      <Icon className="size-3 [&>*]:stroke-current" />
      {children}
    </Comp>
  );
}
