"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";

// フッターを、画面の下に固定しておき、ページ本体が上へスクロールで抜けていくにつれて、下から現れるようにする。
// 動きを減らす設定のとき、フッターが画面より高いとき（小さな画面など）は、ふつうに並べる。
export function FooterReveal({ children }: { children: ReactNode }) {
  const innerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number | null>(null);

  useEffect(() => {
    const inner = innerRef.current;
    if (!inner) return;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const measure = () => {
      const h = inner.offsetHeight;
      setHeight(motion.matches && h <= window.innerHeight * 0.95 ? h : null);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(inner);
    window.addEventListener("resize", measure);
    motion.addEventListener("change", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      motion.removeEventListener("change", measure);
    };
  }, []);

  const reveal = height !== null;

  return (
    <div
      className={reveal ? "relative" : undefined}
      style={reveal ? { height, clipPath: "inset(0)" } : undefined}
    >
      <div
        ref={innerRef}
        className={reveal ? "fixed inset-x-0 bottom-0" : undefined}
      >
        {children}
      </div>
    </div>
  );
}
