"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

// 慣性のあるスムーズスクロール（Milena MK・Rekhchand Sahu の両サイトで使われている考え方）。
// GSAP の ScrollTrigger と歩調を合わせる。「動きを減らす」設定では何もしない。
export function SmoothScroll() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const previousPathname = useRef(pathname);
  const isHistoryMove = useRef(false);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ lerp: 0.1, anchors: true });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // リンクを押した時点で、スクロールの勢いを止める（残っていると、次のページが途中から始まる）
    const stopMomentum = (event: MouseEvent) => {
      if (!(event.target as Element).closest("a[href]")) return;
      lenis.scrollTo(window.scrollY, { immediate: true, force: true });
    };
    const handlePopState = () => {
      isHistoryMove.current = true;
    };
    document.addEventListener("click", stopMomentum, true);
    window.addEventListener("popstate", handlePopState);

    return () => {
      document.removeEventListener("click", stopMomentum, true);
      window.removeEventListener("popstate", handlePopState);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // 別のページに移ったら、先頭から始める（戻る・進むと、ページ内の位置指定は除く）
  useEffect(() => {
    if (previousPathname.current === pathname) return;
    previousPathname.current = pathname;
    const lenis = lenisRef.current;
    lenis?.resize();
    if (!isHistoryMove.current && !window.location.hash) {
      lenis?.scrollTo(0, { immediate: true, force: true });
    }
    isHistoryMove.current = false;
  }, [pathname]);

  return null;
}
