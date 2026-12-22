"use client";

import Image from "next/image";
import Link from "next/link";
import { type CSSProperties, useEffect, useRef } from "react";

import { WansieLogo } from "@/app/_layouts/header/wansie-logo";
import { Container } from "@/shared/design-system/container";

import styles from "./works-gallery.module.css";

export interface WorksGalleryItem {
  id: string;
  title: string;
  companyName: string;
  imageSrc: string;
}

const pad = (n: number) => String(n).padStart(2, "0");
const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));

// 最初の小さな四角が広がる区間（スクロール全体に対する割合。CSS の animation-range と揃える）
const EXPAND_END = 0.14;
// 広がったあと・最後に、少し止まる
const HOLD = 0.06;
// 抜けるとき、画面が小さくなる量（1 → 1 - SHRINK）と、角の丸み(px)
const SHRINK = 0.08;
const RADIUS = 28;

// 実績のギャラリー：最初は画面中央の小さな四角（ロゴ入り）。広がると画面に固定され、スクロールで実績が横に進む。
// 中央の実績ほど大きく明るく、両脇は小さく暗く。最後は、画面が少し小さくなりながら次の面へ抜ける。
// 動きを減らす設定のときは、固定せず、横にスワイプして見る並びにする。
export function WorksGallery({ items }: { items: WorksGalleryItem[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const numberRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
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
        card.style.transform = `scale(${1.04 - d * 0.16})`;
        card.style.opacity = String(1 - d * 0.62);
      });
      if (numberRef.current) {
        numberRef.current.textContent = pad(Math.round(pos) + 1);
      }
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;

      stage.style.transform = exit > 0 ? `scale(${1 - SHRINK * exit})` : "";
      stage.style.borderRadius = exit > 0 ? `${exit * RADIUS}px` : "";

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
  }, []);

  if (items.length === 0) return null;

  return (
    <section
      ref={sectionRef}
      className={styles.gallery}
      style={{ "--n": items.length } as CSSProperties}
    >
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

        <Container wide className={styles.head}>
          <h2 className="text-2xl font-medium tracking-[0.04em] md:text-3xl">
            Works
          </h2>
          <p className="text-sm tracking-[0.12em] tabular-nums">
            <span ref={numberRef} className="text-xl md:text-2xl">
              01
            </span>
            <span className="text-white/50"> / {pad(items.length)}</span>
          </p>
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
                    sizes="(min-width: 1024px) 50vw, 80vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="mt-3 flex items-baseline justify-between gap-x-4 text-xs tracking-[0.06em] md:text-sm">
                  <span className="text-white/50 tabular-nums">
                    {pad(i + 1)}
                  </span>
                  <span className="min-w-0 flex-1 truncate">{item.title}</span>
                  <span className="hidden truncate text-white/50 sm:inline">
                    {item.companyName}
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <Container wide className={styles.foot}>
          <span className={styles.bar} aria-hidden="true">
            <span ref={barRef} className={styles.barFill} />
          </span>
          <Link
            href="/works"
            className="inline-flex h-12 shrink-0 items-center gap-x-3 border border-white px-6 text-sm font-bold tracking-[0.12em] transition-colors duration-300 hover:bg-white hover:text-black focus-visible:bg-white focus-visible:text-black"
          >
            実績をすべて見る
            <span aria-hidden>→</span>
          </Link>
        </Container>
      </div>
    </section>
  );
}
