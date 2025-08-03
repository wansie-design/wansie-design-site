import { useId } from "react";

import { TagGroup, type TagGroupProps } from "@/features/works/tag-group";

export type TagToggleGroupProps = Pick<
  TagGroupProps,
  "children" | "className" | "label" | "tagGridClassName" | "tagGridRef"
>;

export function TagToggleGroup(props: TagToggleGroupProps) {
  const id = useId();

  return (
    <TagGroup
      role="group"
      dir="ltr"
      aria-labelledby={id}
      labelAs="label"
      labelId={id}
      {...props}
    />
  );
}
