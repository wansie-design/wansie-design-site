import Image from "next/image";
import Link from "next/link";

import { Container } from "@/shared/design-system/container";
import { join } from "@/shared/design-system/lib/cn";

import { BringPowerToYourBrandsLogo } from "./bring-power-to-your-brands-logo";
import styles from "./index.module.css";

// MV：写真を画面いっぱいに見せ、巨大な見出しを写真の下端に重ねる（A24・burocratik を参考にした構成）。
// 小さな説明文と、細い枠線の相談ボタンを右下に添える。見出しは実際の文字（h1）なので、検索にも読み上げにも伝わる。
export function HeroSection() {
  return (
    <div
      data-dark
      className={join(
        "sticky top-0 overflow-hidden text-white",
        "min-h-[26rem]",
        "h-svh",
      )}
    >
      <div className={join("absolute inset-0", styles.recede)}>
        {/* 背景写真 */}
        <div aria-hidden className="absolute inset-0">
          {/* next/image：表示サイズに合わせた軽い画像（AVIF/WebP）を配信し、最初に先読みする */}
          {/* 2枚の写真を、もやっとぼかしながら交互に見せる。下が1枚目、上に2枚目が重なる */}
          <div className={join("absolute inset-0", styles.drift)}>
            <div className="absolute inset-0">
              <Image
                src="/images/main-visual-look.jpg"
                alt=""
                fill
                priority
                fetchPriority="high"
                quality={70}
                sizes="100vw"
                className={join(
                  // 横長の画面では、人物の顔から膝が入る位置で切り抜く
                  "object-cover object-[50%_50%] sm:object-[50%_36%]",
                  styles.bgMotion,
                )}
              />
            </div>
            {/* 切り替えの「もや」は、先にぼかした小さい画像を重ねて、濃さだけを変える（軽くするため） */}
            <div className={join("absolute inset-0", styles.hazeFirst)}>
              <Image
                src="/images/main-visual-look-blur.jpg"
                alt=""
                fill
                unoptimized
                className="object-cover object-[50%_50%] sm:object-[50%_36%]"
              />
            </div>
            <div className={join("absolute inset-0", styles.hazeSecond)}>
              <Image
                src="/images/main-visual-new-blur.jpg"
                alt=""
                fill
                unoptimized
                className="object-cover object-[50%_0%] sm:object-[50%_24%]"
              />
            </div>
            <div className={join("absolute inset-0", styles.second)}>
              <Image
                src="/images/main-visual-new.jpg"
                alt=""
                fill
                quality={70}
                sizes="100vw"
                className="object-cover object-[50%_0%] sm:object-[50%_24%]"
              />
            </div>
          </div>
          {/* 文字が読みやすいよう、下だけ少し暗くする */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
          {/* 最初は白い画面。写真が、白からじわっと色づいていく */}
          <div className={styles.veil} />
        </div>

        {/* 設計図のような細い枠線。最初に1辺ずつ描かれる */}
        <div
          aria-hidden
          className={join(
            "pointer-events-none absolute inset-x-[clamp(0.6rem,1.4vw,1.4rem)] top-[calc(var(--height-header)+0.25rem)] bottom-[clamp(0.6rem,1.4vw,1.4rem)]",
            styles.frame,
          )}
        >
          <i />
          <i />
          <i />
          <i />
        </div>
        {/* 枠線の分身。スクロールすると、何重にも重なって、順に内側へ小さくなっていく */}
        <div aria-hidden className={styles.echoes}>
          {Array.from({ length: 5 }, (_, i) => (
            <i key={i} />
          ))}
        </div>
        <Container
          wide
          className={join(
            "relative flex h-full flex-col justify-end pb-[clamp(1rem,2.2vw,2.25rem)]",
            styles.content,
          )}
        >
          <div className="flex flex-col gap-y-6 sm:flex-row sm:items-end sm:justify-between sm:gap-x-10">
            {/* 元のロゴ。同じ内容の文字を、読み上げ・検索用に添える（h1は、ヘッダーのロゴがすでに担っている） */}
            <div className="w-[82vw] sm:w-[min(62vw,1040px)]">
              <span className="sr-only">Bring Power to your Brands.</span>
              <BringPowerToYourBrandsLogo
                aria-hidden
                className="block h-auto w-full"
              />
            </div>

            <div className="flex flex-col items-stretch gap-y-4 sm:items-end sm:pb-[0.4vw]">
              <p className="text-[0.9375rem] leading-relaxed tracking-[0.06em] sm:text-base sm:tracking-[0.08em]">
                <span className="inline-block">
                  ブランドの“らしさ”を届ける、
                </span>
                <span className="inline-block">ワンストップ支援。</span>
              </p>
              {/* スマホ：親指で押しやすい大きさのボタンを2つ並べる。PC：相談ボタンだけ */}
              <div className="grid grid-cols-2 gap-x-2 sm:flex">
                <Link
                  href="/contact"
                  className="flex h-13 items-center justify-center border border-white bg-white px-2 text-[0.8125rem] font-bold tracking-[0.08em] text-[#111] sm:h-auto sm:bg-transparent sm:px-3.5 sm:py-2 sm:text-xs sm:tracking-[0.12em] sm:text-white sm:transition-colors sm:duration-300 sm:hover:bg-white sm:hover:text-[#111] sm:focus-visible:bg-white sm:focus-visible:text-[#111]"
                >
                  制作・運用を相談 →
                </Link>
                <Link
                  href="/works"
                  className="flex h-13 items-center justify-center border border-white/70 px-2 text-[0.8125rem] font-bold tracking-[0.08em] sm:hidden"
                >
                  実績を見る →
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
}
