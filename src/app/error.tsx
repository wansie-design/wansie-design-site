"use client";

import { CircleAlert } from "lucide-react";

import { BackToTop } from "@/shared/design-system/back-to-top";
import { Container } from "@/shared/design-system/container";

export default function Error() {
  return (
    <Container className="h-[calc(100svh_-_var(--height-header))] pt-12 pb-24 md:pt-24 md:pb-48">
      <div className="flex flex-col items-center justify-center">
        <CircleAlert
          aria-hidden="true"
          className="size-40"
          color="var(--color-gray-natural)"
          strokeWidth={1.5}
        />
        <h1 className="mt-10 text-2xl font-bold sm:text-4xl">エラー</h1>
        <div className="mt-8 space-y-2.5 sm:text-center">
          <p className="typography-body-md sm:indent-[0.1em]">
            申し訳ありませんが、予期せぬエラーが発生しました。
          </p>
        </div>
        <div className="mt-8 flex items-center">
          <BackToTop as="a" />
        </div>
      </div>
    </Container>
  );
}
