import { type Metadata } from "next";

import { Container } from "@/shared/design-system/container";

export const metadata: Metadata = {
  title: "PRIVACY POLICY | WANSIE DESIGN",
};

export default function Page() {
  return (
    <Container className="py-10">
      <h1>PRIVACY POLICY</h1>
    </Container>
  );
}
