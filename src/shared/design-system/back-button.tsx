"use client";

import { useRouter } from "next/navigation";

import { OutlinedButton } from "./outlined-button";

export function BackButton() {
  const router = useRouter();

  return (
    <OutlinedButton
      type="button"
      onClick={() => router.back()}
      alignType="center"
      rightIcon="arrow-right"
      className="w-28"
    >
      Back
    </OutlinedButton>
  );
}
