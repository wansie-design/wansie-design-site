import { type ComponentPropsWithRef, type ElementType } from "react";

import { cn } from "../design-system/lib/cn";

export interface AppContainerProps extends ComponentPropsWithRef<"div"> {
  /**
   * @default "div"
   */
  as?: ElementType;
}

export function AppContainer(props: AppContainerProps) {
  const { as: Component = "div", className, ...rest } = props;

  return (
    <Component className={cn("container mx-auto px-4", className)} {...rest} />
  );
}
