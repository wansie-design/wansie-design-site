import { MailCheck } from "lucide-react";
import { type Metadata } from "next";

import { BackToHomeButton } from "@/shared/design-system/back-to-home-button";
import { Container } from "@/shared/design-system/container";

export const metadata: Metadata = {
  title: "THANK YOU | WANSIE DESIGN",
};

export default function Page() {
  return (
    <Container className="pt-12 pb-24 md:pt-24 md:pb-48">
      <div className="flex flex-col items-center justify-center">
        <MailCheck
          aria-hidden="true"
          className="size-40"
          strokeWidth={1.5}
          color="var(--color-gray-300)"
        />
        <h1 className="mt-10 text-xl font-bold sm:text-4xl">
          お問い合わせありがとうございます
        </h1>
        <div className="mt-8 space-y-2.5 sm:text-center">
          <p>内容を確認のうえ、担当より2〜3営業日以内にご連絡いたします。</p>
        </div>
        <div className="mt-8 flex items-center">
          <BackToHomeButton />
        </div>
      </div>
    </Container>
  );
}
