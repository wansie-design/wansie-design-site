"use client";

import Image from "next/image";
import Link from "next/link";
import { type CSSProperties, useEffect, useRef } from "react";

import { WansieLogo } from "@/app/_layouts/header/wansie-logo";
import { Container } from "@/shared/design-system/container";

import { GridDraw } from "./grid-draw";
import styles from "./works-gallery.module.css";

export interface WorksGalleryItem {
  id: string;
  title: string;
  companyName: string;
  imageSrc: string;
  heading?: string;
  categories: string[];
  publishedAt: string;
  credits: {
    producer?: string;
    artDirector?: string;
    designer?: string;
    engineer?: string;
  };
}

const pad = (n: number) => String(n).padStart(2, "0");

// 日本時間の「2026.01」の形
const monthOf = (iso: string) =>
  new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Tokyo" })
    .format(new Date(iso))
    .slice(0, 7)
    .replace("-", ".");

// 写真の下に出す情報。入力のない項目は出さない。担当者の名前は、広い画面だけ
const infoRows = (item: WorksGalleryItem) =>
  [
    { label: "Client", value: item.companyName },
    { label: "Category", value: item.categories.join(" / ") },
    { label: "Date", value: monthOf(item.publishedAt) },
    { label: "Producer", value: item.credits.producer, wide: true },
    { label: "Art Director", value: item.credits.artDirector, wide: true },
    { label: "Designer", value: item.credits.designer, wide: true },
    { label: "Engineer", value: item.credits.engineer, wide: true },
  ].filter((row) => !!row.value);
const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));

// 最初の小さな四角が広がる区間（スクロール全体に対する割合。CSS の animation-range と揃える）
const EXPAND_END = 0.36;
// 広がる前に左から並ぶ四角。服づくりから運用まで、ひと続きであることを見せる。
// 画像は WANSIE・WANSIE UNIFORM のサイトから（Web はサイトの画面、Operation は WANSIE DESIGN の実績2件）
const TRAIN = [
  { label: "Fashion", ja: "服づくり・OEM", src: "/images/tiles/fashion.jpg" },
  {
    label: "Branding",
    ja: "ブランド設計",
    src: "/images/tiles/branding-team.jpg",
  },
  { label: "Creative", ja: "ロゴ・撮影", src: "/images/tiles/creative.jpg" },
  { label: "Web", ja: "サイト構築", src: "/images/tiles/web.jpg" },
  { label: "SNS", ja: "発信", src: "/images/tiles/sns.jpg" },
  {
    label: "Operation",
    ja: "更新・運用",
    src: "/images/tiles/operation-works.jpg",
  },
] as const;

// 広がったあと・最後に、少し止まる
const HOLD = 0.06;
// 抜けるとき、画面が小さくなる量（1 → 1 - SHRINK）と、角の丸み(px)
const SHRINK = 0.08;

function ViewAllLink({ className }: { className: string }) {
  return (
    <Link
      href="/works"
      className={`inline-flex shrink-0 items-center justify-center gap-x-3 border border-white text-sm font-bold tracking-[0.12em] transition-colors duration-300 hover:bg-white hover:text-black focus-visible:bg-white focus-visible:text-black ${className}`}
    >
      実績をすべて見る
      <span aria-hidden>→</span>
    </Link>
  );
}

// 実績のギャラリー：最初は画面中央の小さな四角（ロゴ入り）。広がると画面に固定され、スクロールで実績が横に進む。
// 中央の実績ほど大きく明るく、両脇は小さく暗く。最後は、画面が少し小さくなりながら次の面へ抜ける。
// 動きを減らす設定のときは、固定せず、横にスワイプして見る並びにする。
export function WorksGallery({ items }: { items: WorksGalleryItem[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  // 写真の下の情報。写真と同じ量だけ横に動かす
  const infoRefs = useRef<Array<HTMLDivElement | null>>([]);
  // 中央に来ている実績の番号と、スマホの進み具合の線
  const numberRef = useRef<HTMLSpanElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);
  const cardRefs = useRef<Array<HTMLLIElement | null>>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const track = trackRef.current;
    if (!section || !stage || !track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const cards = cardRefs.current.filter(
      (c): c is HTMLLIElement => c !== null,
    );
    if (cards.length === 0) return;

    let target = 0;
    let now = 0;
    let exit = 0;
    let raf = 0;
    let visible = false;

    const measure = () => {
      const rect = section.getBoundingClientRect();
      const stuckTop = parseFloat(getComputedStyle(stage).top) || 0;
      const travel = rect.height - stage.offsetHeight;
      const whole = travel > 0 ? clamp((stuckTop - rect.top) / travel) : 0;
      target = clamp((whole - EXPAND_END) / (1 - EXPAND_END));
      // 固定が終わり、次の面へ抜けていくあいだ（section の下端が画面の下から上がる間）
      const vh = window.innerHeight;
      exit = clamp((vh - rect.bottom) / (vh * 0.6));
    };

    const draw = () => {
      now += (target - now) * 0.12;
      if (Math.abs(target - now) < 0.0005) now = target;

      const p = clamp((now - HOLD) / (1 - HOLD * 2));
      const step =
        cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : 0;
      const pos = p * (cards.length - 1);

      track.style.transform = `translate3d(${-pos * step}px,0,0)`;
      cards.forEach((card, i) => {
        const d = Math.min(1, Math.abs(i - pos));
        card.style.transform = `scale(${1 - d * 0.14})`;
        card.style.opacity = String(1 - d * 0.62);
        const info = infoRefs.current[i];
        if (info) {
          info.style.transform = `translate3d(${(i - pos) * step}px,0,0)`;
          info.style.opacity = String(clamp(1 - Math.abs(i - pos) * 1.3));
        }
      });
      const index = Math.round(pos);
      if (numberRef.current) {
        numberRef.current.textContent = pad(index + 1);
      }
      if (lineRef.current) {
        lineRef.current.style.transform = `scaleX(${(index + 1) / cards.length})`;
      }
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;

      stage.style.transform = exit > 0 ? `scale(${1 - SHRINK * exit})` : "";

      raf = visible ? requestAnimationFrame(draw) : 0;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && raf === 0) raf = requestAnimationFrame(draw);
      },
      { rootMargin: "20% 0px" },
    );
    observer.observe(section);

    measure();
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
      cancelAnimationFrame(raf);
    };
  }, [items]);

  if (items.length === 0) return null;

  return (
    <section
      data-header-dark
      ref={sectionRef}
      className={styles.gallery}
      style={{ "--n": items.length } as CSSProperties}
    >
      <GridDraw />
      {/* 左から一列に並ぶ → 中央にまとまる → 6枚が重なって少し大きくなる → 少し遅れてロゴの四角がおおいかぶさって広がる */}
      <div aria-hidden className={styles.trainLayer}>
        <p className={styles.caption}>服づくりから運用まで、ひと続き。</p>
        <span className={styles.thread} />
        <ul className={styles.train}>
          {TRAIN.map(({ label, ja, src }, i) => (
            <li
              key={label}
              className={styles.tile}
              style={{ "--i": i } as CSSProperties}
            >
              <div className={styles.photo}>
                <Image
                  src={src}
                  alt=""
                  fill
                  sizes="(min-width: 48rem) 14vw, 30vw"
                  loading="eager"
                  className="object-cover"
                />
              </div>
              <p className={styles.tileLabel}>
                <b>
                  {pad(i + 1)} {label}
                </b>
                <span>{ja}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
      <div ref={stageRef} className={styles.stage}>
        {/* 最初に、中央の四角の中にいるロゴ。四角が広がるあいだに消える */}
        <div aria-hidden className={styles.logo}>
          <WansieLogo
            aria-hidden="true"
            className="size-[clamp(2.25rem,5vw,3.5rem)] [&>g>path]:fill-white"
          />
          <span className="text-[clamp(0.9rem,2vw,1.4rem)] font-bold tracking-[0.02em] whitespace-nowrap uppercase">
            Wansie design
          </span>
        </div>

        <div className={styles.content}>
          <Container wide className={styles.head}>
            <div className="flex items-center gap-x-8">
              <h2 className="text-2xl font-medium tracking-[0.04em] max-sm:motion-safe:text-[length:min(22vw,11svh)] max-sm:motion-safe:leading-[0.82] max-sm:motion-safe:tracking-[-0.05em] md:text-3xl">
                Works
              </h2>
              {/* 画面が低いPCでも隠れないように、広い画面では見出しの隣に置く */}
              <ViewAllLink className="h-10 px-5 max-sm:hidden" />
            </div>
            <p className="text-sm tracking-[0.12em] tabular-nums">
              <span ref={numberRef} className="text-xl md:text-2xl">
                01
              </span>
              <span className="text-white/50"> / {pad(items.length)}</span>
            </p>
            <span className={styles.headLine} aria-hidden="true">
              <span
                ref={lineRef}
                style={{ transform: `scaleX(${1 / items.length})` }}
              />
            </span>
          </Container>

          <ul ref={trackRef} className={styles.track}>
            {items.map((item, i) => (
              <li
                key={item.id}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                className={styles.card}
              >
                <Link
                  href={`/works/${item.id}`}
                  className="group block outline-current"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-white/10">
                    <Image
                      src={item.imageSrc}
                      alt={item.title}
                      fill
                      sizes="(min-width: 1024px) 60vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="mt-3 flex items-baseline justify-between gap-x-4 text-xs tracking-[0.06em] motion-safe:sr-only md:text-sm">
                    <span className="text-white/50 tabular-nums">
                      {pad(i + 1)}
                    </span>
                    <span className="min-w-0 flex-1 truncate">
                      {item.title}
                    </span>
                    <span className="hidden truncate text-white/50 sm:inline">
                      {item.companyName}
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>

          {/* 中央の実績の情報。写真が替わると、ここが切り替わる（読み上げは、各カードの名前を使う） */}
          <Container wide className={styles.now} aria-hidden="true">
            <div className="grid">
              {items.map((item, i) => (
                <div
                  key={item.id}
                  ref={(el) => {
                    infoRefs.current[i] = el;
                  }}
                  // 動かす前の初期表示は、最初の1件だけ
                  className={`${i === 0 ? "" : "opacity-0"} min-w-0 will-change-transform [grid-area:1/1] lg:grid lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:content-start lg:gap-x-10`}
                >
                  <div className="min-w-0">
                    <p className="line-clamp-2 text-[length:min(7vw,4.2svh)] leading-[1.25] font-bold tracking-[0.01em] lg:line-clamp-1 lg:text-[length:clamp(1.5rem,2.4vw,2.25rem)]">
                      {item.title}
                    </p>
                    {item.heading && (
                      <p
                        className={`${styles.extra} mt-1.5 line-clamp-2 text-[0.8125rem] leading-relaxed text-white/70`}
                      >
                        {item.heading}
                      </p>
                    )}
                  </div>
                  <dl
                    className={`${styles.extra} mt-3 min-w-0 text-xs lg:mt-0 lg:grid lg:grid-cols-3 lg:content-start lg:gap-x-5 lg:gap-y-2`}
                  >
                    {infoRows(item).map(({ label, value, wide }) => (
                      <div
                        key={label}
                        className={`grid grid-cols-[6rem_1fr] border-t border-t-white/20 py-2 lg:block lg:pt-1.5 lg:pb-0 ${wide ? "max-lg:hidden" : ""}`}
                      >
                        <dt className="font-bold tracking-[0.1em] text-white/50 uppercase lg:text-[0.625rem]">
                          {label}
                        </dt>
                        <dd className="truncate lg:mt-0.5">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
          </Container>

          <Container wide className={styles.foot}>
            <span className={styles.bar} aria-hidden="true">
              <span ref={barRef} className={styles.barFill} />
            </span>
            <ViewAllLink className="h-12 px-6 max-sm:motion-safe:h-[4.5rem] max-sm:motion-safe:flex-1 sm:hidden" />
          </Container>
        </div>
      </div>
    </section>
  );
}
