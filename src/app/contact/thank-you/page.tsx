import { MailCheck } from "lucide-react";
import { type Metadata } from "next";
import Link from "next/link";

import { Container } from "@/shared/design-system/container";
import { OutlinedButton } from "@/shared/design-system/outlined-button";
import { DESCRIPTIONS, OGP_IMAGE_PATH } from "@/shared/metadata/constant";

export const metadata: Metadata = {
  title: "THANK YOU | WANSIE DESIGN",
  description: DESCRIPTIONS.base,
  openGraph: {
    type: "website",
    title: "THANK YOU | WANSIE DESIGN",
    description: DESCRIPTIONS.base,
    images: OGP_IMAGE_PATH,
  },
};

export default function Page() {
  return (
    <Container className="h-[calc(100svh_-_var(--height-header))] pt-12 pb-24 md:pt-24 md:pb-48">
      <div className="flex flex-col items-center justify-center">
        <MailCheck
          aria-hidden="true"
          className="size-40"
          strokeWidth={1.5}
          color="var(--color-gray-natural)"
        />
        <h1 className="mt-10 text-xl font-bold sm:text-4xl">
          お問い合わせありがとうございます
        </h1>
        <div className="mt-8 space-y-2.5 sm:text-center">
          <p className="typography-body-md sm:indent-[0.1em]">
            内容を確認のうえ、担当より2〜3営業日以内にご連絡いたします。
          </p>
        </div>
        <div className="mt-8 flex items-center">
          <OutlinedButton
            as={Link}
            href="/"
            alignType="center"
            className="w-40"
            rightIcon="arrow-right"
          >
            トップページへ
          </OutlinedButton>
        </div>
      </div>
    </Container>
  );
}
