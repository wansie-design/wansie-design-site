import Link from "next/link";

import { cn } from "@/shared/design-system/lib/cn";

// 「相談する」などの主要ボタン。細い枠線の四角で、触れると白黒が反転するだけ（MVの相談ボタンと同じ見た目）。
// （ファイル名は以前の名残り）
export function MagneticButton({
  href,
  children,
  className,
  widthClassName = "w-[280px]",
  tone = "light",
}: {
  href: string;
  children: string;
  className?: string;
  widthClassName?: string;
  // dark：黒い面の上で使う（白地・黒文字）
  tone?: "light" | "dark";
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex h-14 items-center justify-center gap-x-3 border px-6 text-sm font-bold tracking-[0.12em] transition-colors duration-300",
        tone === "dark"
          ? "text-foreground border-white bg-white hover:bg-transparent hover:text-white focus-visible:bg-transparent focus-visible:text-white"
          : "border-foreground bg-background text-foreground hover:bg-foreground focus-visible:bg-foreground hover:text-white focus-visible:text-white",
        widthClassName,
        className,
      )}
    >
      {children}
      <span aria-hidden>→</span>
    </Link>
  );
}
