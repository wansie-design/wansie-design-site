"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";

// フッターを、ページ本体の下に隠しておき、本体が上へスクロールで抜けていくにつれて、下から現れるようにする。
// 画面下への固定（fixed）ではなく sticky を使う（スマホのツールバーが伸び縮みしても、位置がずれず白が出ない）。
// 本体（main）は、フッターより手前に、不透明で置くこと。
// 動きを減らす設定のとき、フッターが画面より高いとき（上が見えなくなるため）は、ふつうに並べる。
export function FooterReveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [reveal, setReveal] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const measure = () => {
      setReveal(motion.matches && el.offsetHeight <= window.innerHeight * 0.95);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    window.addEventListener("resize", measure);
    motion.addEventListener("change", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      motion.removeEventListener("change", measure);
    };
  }, []);

  return (
    <div ref={ref} className={reveal ? "sticky bottom-0 mt-auto" : "mt-auto"}>
      {children}
    </div>
  );
}
