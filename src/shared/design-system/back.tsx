"use client";

import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";

import { UnderlineButton } from "./underline-button";

export function Back() {
  const router = useRouter();

  return (
    <UnderlineButton
      type="button"
      onClick={() => router.back()}
      className="relative inline-flex w-[112px] items-center justify-center"
      aria-label="戻る"
    >
      <ArrowRight
        className="absolute top-1/2 right-0 -translate-y-1/2"
        size={16}
      />
      <span>BACK</span>
    </UnderlineButton>
  );
}
