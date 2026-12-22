"use client";

import { useEffect, useRef } from "react";

import { WansieLogo } from "@/app/_layouts/header/wansie-logo";

import { WorksFilm, type WorksFilmItem } from "./works-film";
import styles from "./works-reel.module.css";

export type WorksReelItem = WorksFilmItem;

// 映像が始まるまでの、四角が広がる区間（スクロール全体に対する割合。CSS の animation-range と揃える）
const EXPAND_END = 0.14;

// 実績のリール：HTML・CSS・JSだけで作る「動画風」の帯（動画ファイルは使わないので軽い）。
// ページに固定されたまま、スクロールで進む。
// 最初は画面中央の小さな四角（ロゴ入り）。広がると映像になり、キャッチコピー → 実績の壁 → 実績1件ずつ → ロゴ、の順に進む。
// 動きを減らす設定のときは、スクロールで進めず、実績の1カットを静止して見せる。
export function WorksReel({ items }: { items: WorksReelItem[] }) {
  const reelRef = useRef<HTMLElement>(null);
  const progress = useRef(0);

  useEffect(() => {
    const reel = reelRef.current;
    if (!reel) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const update = () => {
      const rect = reel.getBoundingClientRect();
      const travel = rect.height - window.innerHeight;
      const whole =
        travel > 0 ? Math.min(1, Math.max(0, -rect.top / travel)) : 0;
      progress.current = Math.min(
        1,
        Math.max(0, (whole - EXPAND_END) / (1 - EXPAND_END)),
      );
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  if (items.length === 0) return null;

  return (
    <section ref={reelRef} className={styles.reel}>
      <div className={styles.stage}>
        <WorksFilm items={items} progress={progress} />

        {/* 最初に中央の四角の中にいるロゴ。広がるあいだに消える */}
        <div aria-hidden className={styles.logo}>
          <WansieLogo
            aria-hidden="true"
            className="size-[clamp(2.25rem,5vw,3.5rem)] [&>g>path]:fill-white"
          />
          <span className="text-[clamp(0.9rem,2vw,1.4rem)] font-bold tracking-[0.02em] whitespace-nowrap uppercase">
            Wansie design
          </span>
        </div>
      </div>
    </section>
  );
}
