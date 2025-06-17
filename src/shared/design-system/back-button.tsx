"use client";

import { useRouter } from "next/navigation";

import { cn } from "./lib/cn";
import { OutlinedButton } from "./outlined-button";

export function BackButton({ className }: { className?: string }) {
  const router = useRouter();

  return (
    <OutlinedButton
      onClick={() => router.back()}
      alignType="center"
      rightIcon="arrow-right"
      className={cn("w-[100px]", className)}
    >
      戻る
    </OutlinedButton>
  );
}
