"use client";

import { CircleAlert } from "lucide-react";

import { Container } from "@/shared/design-system/container";
import { OutlinedButton } from "@/shared/design-system/outlined-button";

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
          <OutlinedButton
            alignType="center"
            as="a"
            className="w-40"
            href="/"
            rightIcon="arrow-right"
          >
            トップページへ
          </OutlinedButton>
        </div>
      </div>
    </Container>
  );
}
