"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { OUTLINED_BUTTON_BASE_CLASS } from "./outlined-button";

export function BackToHomeButton() {
  return (
    <Link
      href="/"
      className={`${OUTLINED_BUTTON_BASE_CLASS} relative inline-flex w-40 items-center justify-center`}
    >
      <span>トップページへ</span>
      <ArrowRight
        className="absolute top-[50%] right-0 translate-y-[-50%]"
        width={16}
        height={16}
      />
    </Link>
  );
}
