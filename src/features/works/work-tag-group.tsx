import {
  type ComponentPropsWithRef,
  type ElementType,
  type RefObject,
} from "react";

import { HideScrollbarOnTouchable } from "@/shared/design-system/hide-scrollbar-on-touchable";
import { cn, join } from "@/shared/design-system/lib/cn";

export interface WorkTagGroupProps extends ComponentPropsWithRef<"div"> {
  /**
   * @default "div"
   */
  labelAs?: ElementType;
  labelId?: string;
  label: string;
  tagGridClassName?: string;
  tagGridRef?: RefObject<HTMLDivElement | null>;
}

export function WorkTagGroup(props: WorkTagGroupProps) {
  const {
    labelAs: LabelComp = "div",
    labelId,
    label,
    tagGridClassName,
    tagGridRef,
    className,
    children,
    ...rest
  } = props;

  return (
    <div className={cn("flex", className)} {...rest}>
      <LabelComp
        id={labelId}
        className={join(
          "inline-block shrink-0 basis-28 -translate-y-px font-bold uppercase",
          "sr-only sm:not-sr-only",
        )}
      >
        {label}
      </LabelComp>
      <HideScrollbarOnTouchable
        className={cn(
          "space-x-1.5 overflow-x-auto whitespace-nowrap lg:space-x-2.5",
          "sm:flex sm:flex-wrap sm:gap-y-1.5 sm:overflow-x-visible sm:whitespace-normal",
          tagGridClassName,
        )}
        ref={tagGridRef}
      >
        {children}
      </HideScrollbarOnTouchable>
    </div>
  );
}
