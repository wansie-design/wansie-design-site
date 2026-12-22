"use client";

import { type CSSProperties, useEffect, useRef } from "react";

import { WansieLogo } from "@/app/_layouts/header/wansie-logo";

import styles from "./works-film.module.css";

export interface WorksFilmItem {
  id: string;
  title: string;
  companyName: string;
  imageSrc: string;
}

// 画像は、Next.js の画像最適化を通した軽い版を使う（壁は小さく、1枚ずつ見せるカットは大きめ）
const optimized = (src: string, width: number) =>
  `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=75`;

const CUT_COUNT = 6;
const CUT_LENGTH = 2.3;
const FADE = 0.7;
const WALL_COLUMNS = 6;
const WALL_ROWS = 10;

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const p = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const eo = (x: number) => 1 - Math.pow(1 - x, 3);
const eio = (x: number) =>
  x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const sine = (x: number) => -(Math.cos(Math.PI * x) - 1) / 2;
const fio = (t: number, a: number, b: number, c: number, d: number) =>
  sine(p(t, a, b)) * (1 - sine(p(t, c, d)));

// 実績の動画風の映像。時間の関数として描く（再生ではなく、スクロールの位置に合わせて進める）。
// 流れ：キャッチコピー → 実績の壁（斜めに流れる）→ 実績を1件ずつ → ロゴ
export function WorksFilm({
  items,
  progress,
}: {
  items: WorksFilmItem[];
  /** 0〜1。親（スクロール）が決める進み具合 */
  progress: { current: number };
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const cuts = items.slice(0, CUT_COUNT);

  const timeline = (() => {
    const cutsAt = 10.4;
    const cutsEnd = cutsAt + CUT_LENGTH * Math.max(cuts.length, 1);
    const logoAt = cutsEnd - 0.2;
    return { cutsAt, logoAt, duration: logoAt + 4.2 };
  })();

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const find = (scope: ParentNode, k: string) => {
      const el = scope.querySelector<HTMLElement>(`[data-k="${k}"]`);
      if (!el) throw new Error(`WorksFilm: [data-k="${k}"] not found`);
      return el;
    };
    const q = (k: string) => find(root, k);
    const qa = <T extends HTMLElement>(k: string) => [
      ...root.querySelectorAll<T>(`[data-k="${k}"]`),
    ];

    const grid = q("grid");
    const s1 = q("s1");
    const tag = q("tag");
    const rows = qa("row");
    const line = q("line");
    const wall = q("wall");
    const wallInner = q("wallInner");
    const wallText = q("wallText");
    const wt1 = q("wt1");
    const wt2 = q("wt2");
    const cols = qa("col");
    const cutEls = qa("cut");
    const s5 = q("s5");
    const logoMark = q("logoMark");
    const logoSub = q("logoSub");

    let W = 1;
    let H = 1;
    let portrait = false;
    let u = 1;
    let still = false;

    const layout = () => {
      W = root.clientWidth || 1;
      H = root.clientHeight || 1;
      portrait = H > W;
      u = portrait
        ? Math.min(W / 1080, H / 1920)
        : Math.min(W / 1920, H / 1080);
      root.style.setProperty("--u", `${u}px`);
      root.dataset.portrait = String(portrait);
    };

    const T = {
      s1End: 5.2,
      wallStart: 4.4,
      wallEnd: 11.0,
      cuts: timeline.cutsAt,
      logo: timeline.logoAt,
      duration: timeline.duration,
    };

    const render = (t: number) => {
      grid.style.backgroundPosition = `${-t * 12 * u}px ${-t * 12 * u}px`;

      // ① キャッチコピー
      const s1on = t < T.s1End;
      s1.style.display = s1on ? "" : "none";
      if (s1on) {
        const a = sine(p(t, 0.3, 1.5));
        tag.style.opacity = String(a);
        tag.style.transform = `translateX(${(1 - a) * -24 * u}px)`;
        rows.forEach((row, i) => {
          const x = eo(p(t, 0.5 + i * 0.4, 2.1 + i * 0.4));
          const inner = row.firstElementChild as HTMLElement;
          inner.style.transform = `translateY(${(1 - x) * 190 * u}px)`;
          inner.style.opacity = String(x);
        });
        line.style.width = `${eio(p(t, 1.8, 3.4)) * (portrait ? 900 : 1150) * u}px`;
        const out = sine(p(t, 4.0, T.s1End));
        s1.style.transform = `translateY(${-out * 60 * u}px)`;
        s1.style.opacity = String(1 - out);
      }

      // ② 実績の壁（斜めに傾いて流れ、最後に正面へ）
      const wOn = t >= T.wallStart && t < T.wallEnd;
      wall.style.display = wOn ? "" : "none";
      wallText.style.display = wOn ? "" : "none";
      if (wOn) {
        const lt = t - T.wallStart;
        const len = T.wallEnd - T.wallStart;
        const flat = eio(p(lt, len - 2.2, len - 0.4));
        const k = Math.max(W, H) / 1920;
        wallInner.style.transform = `scale(${k}) translateZ(${-260 + lt * 40 + flat * 500}px) rotateX(${20 * (1 - flat)}deg) rotateZ(${-12 * (1 - flat)}deg)`;
        wall.style.opacity = String(
          fio(t, T.wallStart, T.wallStart + 1.0, T.wallEnd - 0.7, T.wallEnd),
        );
        cols.forEach((col, i) => {
          const dir = i % 2 ? 1 : -1;
          col.style.transform = `translateY(${-700 + dir * lt * 70 + (i % 3) * 60}px)`;
        });
        const ti = sine(p(lt, 1.0, 2.4));
        const tt = ti * (1 - sine(p(lt, len - 2.6, len - 1.6)));
        wt1.style.opacity = String(tt);
        wt2.style.opacity = String(tt);
        wt1.style.transform = `translateX(${(1 - ti) * -50 * u}px)`;
        wallText.style.background = portrait
          ? `linear-gradient(0deg, rgba(10,10,10,${0.9 * tt}) 0%, rgba(10,10,10,0) 50%)`
          : `linear-gradient(90deg, rgba(10,10,10,${0.85 * tt}) 0%, rgba(10,10,10,0) 55%)`;
      }

      // ③ 実績を1件ずつ
      cutEls.forEach((d, n) => {
        const a = T.cuts + n * CUT_LENGTH;
        const b = a + CUT_LENGTH;
        const op = fio(
          t,
          a - FADE / 2,
          a + FADE / 2,
          b - FADE / 2,
          b + FADE / 2,
        );
        d.style.display = op > 0 ? "block" : "none";
        if (op <= 0) return;
        d.style.opacity = String(op);
        const lt = p(t, a - FADE / 2, b + FADE / 2);
        const right = n % 2 === 0;
        const screen = find(d, "screen");
        screen.style.transform = `scale(${1.04 - 0.04 * sine(lt)})`;
        screen.style.backgroundPosition = `center ${-sine(lt) * 60 * u}px`;
        const label = find(d, "label");
        const la = eo(p(lt, 0.15, 0.55));
        label.style.transform = `translateX(${(1 - la) * (right ? -30 : 30) * u}px)`;
        label.style.opacity = String(la);
      });

      // ④ ロゴ
      const s5on = t >= T.logo;
      s5.style.display = s5on ? "block" : "none";
      if (s5on) {
        const lt = t - T.logo;
        const a = sine(p(lt, 0.2, 1.8));
        logoMark.style.opacity = String(a);
        logoMark.style.filter = `blur(${(1 - a) * 8 * u}px)`;
        logoMark.style.letterSpacing = `${-0.02 + (1 - a) * 0.06}em`;
        const b = sine(p(lt, 1.2, 2.4));
        logoSub.style.opacity = String(b);
        logoSub.style.transform = `translateY(${(1 - b) * 12 * u}px)`;
      }
    };

    layout();
    const resizeObserver = new ResizeObserver(() => {
      layout();
      render(current);
    });
    resizeObserver.observe(root);

    still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // スクロールの位置（progress）に、なめらかに追従する
    let current = still ? T.cuts + 0.9 : 0;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const target = progress.current * T.duration;
      current += (target - current) * (1 - Math.exp(-dt * 9));
      if (Math.abs(target - current) < 0.004) current = target;
      render(current);
      raf = requestAnimationFrame(tick);
    };

    if (still) {
      render(current);
    } else {
      raf = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
    };
  }, [progress, timeline.cutsAt, timeline.logoAt, timeline.duration]);

  const columns = Array.from({ length: WALL_COLUMNS }, (_, c) =>
    Array.from(
      { length: WALL_ROWS },
      (_, r) => items[(c * 2 + r) % items.length],
    ),
  );

  return (
    <div ref={rootRef} className={styles.film} aria-hidden>
      <div data-k="grid" className={styles.grid} />

      <div data-k="s1" className={styles.layer}>
        <div data-k="tag" className={`${styles.small} ${styles.en}`}>
          WANSIE DESIGN ／ WORKS
        </div>
        <div className={styles.rows}>
          <div data-k="row" className={styles.mask}>
            <div className={styles.copy}>
              <span className={styles.landscape}>ブランドの“らしさ”を</span>
              <span className={styles.portrait}>ブランドの</span>
            </div>
          </div>
          <div data-k="row" className={styles.mask}>
            <div className={styles.copy}>
              <span className={styles.landscape}>届ける、</span>
              <span className={styles.portrait}>“らしさ”を</span>
            </div>
          </div>
          <div data-k="row" className={`${styles.mask} ${styles.portrait}`}>
            <div className={styles.copy}>届ける、</div>
          </div>
          <div data-k="row" className={styles.mask}>
            <div className={styles.copy}>
              <span className={styles.inv}>ワンストップ</span>支援。
            </div>
          </div>
        </div>
        <div data-k="line" className={styles.rule} />
      </div>

      <div data-k="wall" className={styles.wall}>
        <div data-k="wallInner" className={styles.wallInner}>
          {columns.map((col, c) => (
            <div
              key={c}
              data-k="col"
              className={styles.col}
              style={{ left: `${c * 560}px` }}
            >
              {col.map((item, r) => (
                <div
                  key={r}
                  className={styles.card}
                  style={
                    {
                      backgroundImage: `url("${optimized(item.imageSrc, 640)}")`,
                    } as CSSProperties
                  }
                />
              ))}
            </div>
          ))}
        </div>
      </div>
      <div data-k="wallText" className={styles.layer}>
        <div
          data-k="wt1"
          className={`${styles.big} ${styles.en} ${styles.wt1}`}
        >
          WORKS
        </div>
        <div
          data-k="wt2"
          className={`${styles.small} ${styles.en} ${styles.wt2}`}
        >
          ALL BUILT BY WANSIE DESIGN
        </div>
      </div>

      {cuts.map((item, n) => (
        <div key={item.id} data-k="cut" className={styles.cut}>
          <div
            data-k="screen"
            className={styles.screen}
            style={
              {
                backgroundImage: `url("${optimized(item.imageSrc, 1920)}")`,
              } as CSSProperties
            }
          />
          <div
            data-k="label"
            className={`${styles.label} ${n % 2 === 0 ? styles.labelLeft : styles.labelRight}`}
          >
            <small className={styles.en}>
              WORKS {String(n + 1).padStart(2, "0")}
            </small>
            {item.title}
          </div>
          <div className={`${styles.num} ${styles.en}`}>
            {String(n + 1).padStart(2, "0")} /{" "}
            {String(cuts.length).padStart(2, "0")}
          </div>
        </div>
      ))}

      <div data-k="s5" className={styles.end}>
        <div data-k="logoMark" className={styles.logoMark}>
          <WansieLogo
            aria-hidden="true"
            className={`${styles.logoSvg} [&>g>path]:fill-white`}
          />
          <span className={`${styles.en} ${styles.logoText}`}>
            Wansie design
          </span>
        </div>
        <div
          data-k="logoSub"
          className={`${styles.small} ${styles.en} ${styles.logoSub}`}
        >
          bring power to your brands.
        </div>
      </div>
    </div>
  );
}
