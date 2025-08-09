import { WorkTag, type WorkTagProps } from "@/features/works/work-tag";

export function WorkTagToggle({
  checked,
  ...rest
}: Omit<WorkTagProps<"button">, "as" | "type" | "role" | "aria-checked">) {
  return (
    <WorkTag
      as="button"
      type="button"
      role="radio"
      checked={checked}
      aria-checked={checked}
      {...rest}
    />
  );
}
