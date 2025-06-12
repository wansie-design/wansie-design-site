import { type Metadata } from "next";

import { AppContainer } from "@/shared/layouts/app-container";

export const metadata: Metadata = {
  title: "CONTACT | WANSIE DESIGN",
};

export default function Page() {
  return (
    <AppContainer className="py-10">
      <h1>CONTACT</h1>
    </AppContainer>
  );
}
