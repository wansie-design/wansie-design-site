"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

import { cn } from "@/shared/design-system/lib/cn";

// モーダルの後ろの暗い面。Radix の Overlay は、消える演出の間もスクロールを止め続けるので、
// Overlay は透明にしてすぐ外し、見た目の暗さだけをここで薄くしていく。
export function DialogDim({
  open,
  className,
}: {
  open: boolean;
  className: string;
}) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return createPortal(
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none fixed inset-0 z-(--z-dialog-content) transition-[opacity,visibility] motion-reduce:transition-none",
        open
          ? "visible opacity-100 duration-150"
          : "invisible opacity-0 duration-500",
        className,
      )}
    />,
    document.body,
  );
}
