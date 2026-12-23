"use client";

import { usePathname } from "next/navigation";
import { type ReactNode, useEffect, useState } from "react";

import { cn } from "@/shared/design-system/lib/cn";

// 暗い面（トップのMV、実績ギャラリー）の上にあるあいだは、ヘッダーを透明にして白い文字で見せる（色の反転）。
// 明るい面に出たら、白い帯に切り替わる。他のページでは、最初から白い帯。
export function HeaderShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isTop = pathname === "/";
  const [overHero, setOverHero] = useState(isTop);
  const [overGallery, setOverGallery] = useState(false);

  useEffect(() => {
    if (!isTop) return;
    const update = () => {
      const vh = window.innerHeight;
      setOverHero(window.scrollY <= vh * 0.8);
      // 実績ギャラリー：四角が全面に広がったあと、次の面へ抜け始めるまで
      const gallery = document.querySelector("[data-header-dark]");
      if (!gallery) return setOverGallery(false);
      const rect = gallery.getBoundingClientRect();
      const travel = rect.height - vh;
      const progress = travel > 0 ? -rect.top / travel : 0;
      setOverGallery(progress > 0.33 && rect.bottom > vh * 0.92);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [isTop]);

  const dark = isTop && (overHero || overGallery);

  return (
    <header
      data-hero={dark}
      style={{ viewTransitionName: "site-header" }}
      className={cn(
        "group/header sticky top-0 z-(--z-header) border-b transition-colors duration-500",
        // トップでは、MVをヘッダーの下まで潜り込ませる
        isTop && "-mb-(--height-header)",
        dark
          ? "border-b-transparent bg-transparent text-white"
          : "border-b-foreground/15 bg-white",
      )}
    >
      {children}
    </header>
  );
}
