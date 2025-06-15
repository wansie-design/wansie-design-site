import { type ComponentPropsWithRef, type ElementType } from "react";

import { cn } from "@/shared/design-system/lib/cn";

export interface ContainerProps extends ComponentPropsWithRef<"div"> {
  /**
   * @default "div"
   */
  as?: ElementType;
}

export function Container(props: ContainerProps) {
  const { as: Component = "div", className, ...rest } = props;

  return (
    <Component className={cn("container mx-auto px-5", className)} {...rest} />
  );
}
