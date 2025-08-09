import { useId } from "react";

import {
  WorkTagGroup,
  type WorkTagGroupProps,
} from "@/features/works/work-tag-group";

export function WorkTagToggleGroup(
  props: Pick<
    WorkTagGroupProps,
    "children" | "className" | "label" | "tagGridClassName" | "tagGridRef"
  >,
) {
  const id = useId();

  return (
    <WorkTagGroup
      role="group"
      dir="ltr"
      aria-labelledby={id}
      labelAs="label"
      labelId={id}
      {...props}
    />
  );
}
