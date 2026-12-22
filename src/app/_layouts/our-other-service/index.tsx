import Image from "next/image";
import { type FC } from "react";

import { Container } from "@/shared/design-system/container";
import { cn, join } from "@/shared/design-system/lib/cn";
import { createImgSizes } from "@/shared/design-system/lib/create-img-sizes";

import { WansieTextLogo } from "./wansie-text-logo";
import { WansieUniformTextLogo } from "./wansie-uniform-text-logo";

interface ImageLinkCardProps {
  index: string;
  href: string;
  labelClassName: string;
  srOnlyLabel: string;
  LogoComponent: FC<{ className?: string }>;
  imgSrc: string;
  children: string;
}

function ImageLinkCard({
  index,
  href,
  labelClassName,
  srOnlyLabel,
  LogoComponent,
  imgSrc,
  children,
}: ImageLinkCardProps) {
  return (
    <div className="border-t border-t-white/50 pt-4">
      <a
        target="_blank"
        className="group block text-white outline-white"
        href={href}
      >
        <div className="mb-6 flex items-baseline justify-between text-xs tracking-[0.12em] uppercase md:mb-8">
          <span className="tabular-nums">{index}</span>
          <span
            aria-hidden
            className="text-base transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
          >
            ↗
          </span>
        </div>
        <div
          className={cn(
            "flex h-[70px] items-center justify-center sm:h-[90px]",
            labelClassName,
          )}
        >
          <div className="sr-only">{srOnlyLabel}</div>
          <LogoComponent
            className="[transform:scaleX(0.7)_scaleY(0.7))] lg:[transform:scaleX(1)_scaleY(1))]"
            aria-hidden="true"
          />
        </div>
        <div className="relative aspect-[16/9] overflow-hidden">
          <Image
            className={join(
              "object-cover",
              "transition-transform duration-500 ease-out group-hover:transform-[scale(1.08)]",
            )}
            alt=""
            src={imgSrc}
            fill
            sizes={createImgSizes({
              minWidthSizes: {
                "48rem": "50vw", // width >= theme(--breakpoint-md)
                "40rem": "100vw", // width >= theme(--breakpoint-sm)
              },
              fallback: "100vw",
            })}
          />
        </div>
      </a>
      <p className="typography-body-md mt-4 max-w-[36rem] text-white">
        {children}
      </p>
    </div>
  );
}

export function OurOtherService() {
  return (
    <div className="bg-foreground py-16 md:py-32">
      <Container wide>
        <h2 className="m-line m-plus block border-t border-t-white/50 pt-4 text-[clamp(2.5rem,6vw,5.5rem)] leading-none font-medium tracking-[-0.045em] text-white">
          Our other service
        </h2>
        <div className="mt-10 grid gap-x-6 gap-y-14 md:mt-16 md:grid-cols-2">
          <ImageLinkCard
            index="01"
            href="https://store.wansie.tokyo/"
            labelClassName="bg-white"
            srOnlyLabel="Wansie Design"
            LogoComponent={WansieTextLogo}
            imgSrc="/images/wansie-link-thumbnail@2x.png"
          >
            ワークウェアやユニフォームの機能性・耐久性・仕立ての技術をベースに、日本ならではの丁寧なものづくり（クラフトマンシップ）を掛け合わせたアパレルブランドです。
          </ImageLinkCard>
          <ImageLinkCard
            index="02"
            href="https://wansie.tokyo/uniform/"
            labelClassName="bg-[#111]"
            srOnlyLabel="Wansie Uniform"
            LogoComponent={WansieUniformTextLogo}
            imgSrc="/images/wansie-uniform-link-thumbnail@2x.png"
          >
            チームのアイデンティティを可視化する、オリジナルユニフォーム制作サービス。ファッション性と機能性を両立し、現場の士気を高める「着るブランディング」を実現します。
          </ImageLinkCard>
        </div>
      </Container>
    </div>
  );
}
