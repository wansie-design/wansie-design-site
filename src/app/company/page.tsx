import { type Metadata } from "next";

import { AppContainer } from "@/shared/layouts/app-container";

export const metadata: Metadata = {
  title: "COMPANY | WANSIE DESIGN",
};

export default function Page() {
  return (
    <AppContainer className="py-10">
      <h1>COMPANY</h1>
    </AppContainer>
  );
}
