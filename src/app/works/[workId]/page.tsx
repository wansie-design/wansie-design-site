import { type Metadata } from "next";

import { AppContainer } from "@/shared/layouts/app-container";

interface Props {
  params: Promise<{ workId: string }>;
}
export const metadata: Metadata = {
  title: "WORKS | WANSIE DESIGN",
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { workId } = await params;

  // TODO: APIからタイトルを取得

  return {
    title: "{WORKのタイトル} | WANSIE DESIGN",
  };
}

export default function Page() {
  return (
    <AppContainer className="py-10">
      <h1>{`{WORKのタイトル}`}</h1>
    </AppContainer>
  );
}
