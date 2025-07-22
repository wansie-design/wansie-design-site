import { CircleAlert } from "lucide-react";
import { type Metadata } from "next";
import Link from "next/link";

import { Container } from "@/shared/design-system/container";
import { OutlinedButton } from "@/shared/design-system/outlined-button";
import { DESCRIPTIONS, OGP_IMAGE_PATH } from "@/shared/metadata/constant";

export const metadata: Metadata = {
  title: "NOT FOUND | WANSIE DESIGN",
  description: DESCRIPTIONS.base,
  openGraph: {
    type: "website",
    title: "NOT FOUND | WANSIE DESIGN",
    description: DESCRIPTIONS.base,
    images: OGP_IMAGE_PATH,
  },
};

export default function NotFound() {
  return (
    <Container className="h-[calc(100svh_-_var(--height-header))] pt-12 pb-24 md:pt-24 md:pb-48">
      <div className="flex flex-col items-center justify-center">
        <CircleAlert
          aria-hidden="true"
          className="size-40"
          strokeWidth={1.5}
          color="var(--color-gray-natural)"
        />
        <h1 className="mt-10 text-2xl font-bold sm:text-4xl">
          ページが見つかりません
        </h1>
        <div className="mt-8 space-y-2.5 sm:text-center">
          <p className="typography-body-md sm:indent-[0.1em]">
            申し訳ありませんが、お探しのページは見つかりませんでした。
          </p>
          <p className="typography-body-md sm:indent-[0.1em]">
            ページが移動・削除されたか、URLが間違っている可能性があります。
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
