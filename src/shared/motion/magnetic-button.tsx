import Link from "next/link";

import { cn } from "@/shared/design-system/lib/cn";

// 「相談する」などの主要ボタン。細い枠線の四角で、触れると白黒が反転するだけ（MVの相談ボタンと同じ見た目）。
// （ファイル名は以前の名残り）
export function MagneticButton({
  href,
  children,
  className,
  widthClassName = "w-[280px]",
}: {
  href: string;
  children: string;
  className?: string;
  widthClassName?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "border-foreground bg-background text-foreground hover:bg-foreground focus-visible:bg-foreground inline-flex h-14 items-center justify-center gap-x-3 border px-6 text-sm font-bold tracking-[0.12em] transition-colors duration-300 hover:text-white focus-visible:text-white",
        widthClassName,
        className,
      )}
    >
      {children}
      <span aria-hidden>→</span>
    </Link>
  );
}
