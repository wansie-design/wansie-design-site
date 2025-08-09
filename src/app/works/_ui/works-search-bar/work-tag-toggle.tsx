import { WorkTag, type WorkTagProps } from "@/features/works/work-tag";

export function WorkTagToggle({
  variant,
  checked,
  ...rest
}: Omit<WorkTagProps<"button">, "type" | "role" | "aria-checked">) {
  return (
    <WorkTag
      as="button"
      type="button"
      role="radio"
      variant={variant}
      checked={checked}
      aria-checked={checked}
      {...rest}
    />
  );
}
