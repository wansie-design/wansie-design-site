"use client";

import { usePathname } from "next/navigation";
import { type ReactNode, useState } from "react";

// ページを移るたびに、新しい内容を下からふわっと出す。
// 最初の読み込みでは動かさない（表示を遅く感じさせないため）。クリックは、動いている間もできる。
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [previous, setPrevious] = useState(pathname);
  const [navigated, setNavigated] = useState(false);

  if (previous !== pathname) {
    setPrevious(pathname);
    setNavigated(true);
  }

  return (
    <div key={pathname} className={navigated ? "m-page" : undefined}>
      {children}
    </div>
  );
}
