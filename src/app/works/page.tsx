import { type Metadata } from "next";

import { AppContainer } from "@/shared/layouts/app-container";

export const metadata: Metadata = {
  title: "WORKS | WANSIE DESIGN",
};

export default function Page() {
  return (
    <AppContainer className="py-10">
      <h1>WORKS一覧</h1>
    </AppContainer>
  );
}
