import { type ComponentPropsWithRef } from "react";

import { Container } from "@/shared/design-system/container";
import { cn } from "@/shared/design-system/lib/cn";

export type FooterProps = Omit<ComponentPropsWithRef<"footer">, "children">;

export function Footer(props: FooterProps) {
  const { className, ...rest } = props;

  return (
    <footer
      className={cn("flex bg-gray-700 py-10 text-white", className)}
      {...rest}
    >
      <Container>
        <p>&copy; mid inc. All rights reserved.</p>
      </Container>
    </footer>
  );
}
