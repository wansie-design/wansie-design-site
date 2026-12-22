"use client";

import { usePathname } from "next/navigation";
import { type ReactNode, useEffect, useState } from "react";

import { cn } from "@/shared/design-system/lib/cn";

// トップページのMVの間だけ、ヘッダーを透明にして白い文字で見せる。MVを抜けたら、白い帯に切り替わる。
// 他のページでは、最初から白い帯。
export function HeaderShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isTop = pathname === "/";
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    if (!isTop) return;
    const update = () => setPastHero(window.scrollY > window.innerHeight * 0.8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [isTop]);

  const overHero = isTop && !pastHero;

  return (
    <header
      data-hero={overHero}
      className={cn(
        "group/header sticky top-0 z-(--z-header) border-b transition-colors duration-500",
        // トップでは、MVをヘッダーの下まで潜り込ませる
        isTop && "-mb-(--height-header)",
        overHero
          ? "border-b-transparent bg-transparent text-white"
          : "border-b-foreground/15 bg-white",
      )}
    >
      {children}
    </header>
  );
}
