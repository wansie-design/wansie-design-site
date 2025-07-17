import { type ComponentPropsWithRef } from "react";

import { BottomFooter } from "./bottom-footer";
import { OurOtherService } from "./our-other-service";

export function Footer(
  props: Omit<ComponentPropsWithRef<"footer">, "children">,
) {
  return (
    <footer {...props}>
      <OurOtherService />
      <BottomFooter />
    </footer>
  );
}
