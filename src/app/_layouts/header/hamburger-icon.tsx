import { type ComponentPropsWithRef } from "react";

export function HamburgerIcon(
  props: Omit<ComponentPropsWithRef<"svg">, "children">,
) {
  return (
    <svg
      width="32"
      height="12"
      viewBox="0 0 32 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <rect x="12" width="20" height="2" fill="#111111" />
      <rect y="10" width="32" height="2" fill="#111111" />
    </svg>
  );
}
