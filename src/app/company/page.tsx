import { type Metadata } from "next";

import { Container } from "@/shared/design-system/container";

export const metadata: Metadata = {
  title: "COMPANY | WANSIE DESIGN",
};

export default function Page() {
  return (
    <Container className="py-10">
      <h1>COMPANY</h1>
    </Container>
  );
}
