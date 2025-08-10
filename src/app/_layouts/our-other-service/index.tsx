import Image from "next/image";
import { type FC } from "react";

import { Container } from "@/shared/design-system/container";
import { cn, join } from "@/shared/design-system/lib/cn";
import { createImgSizes } from "@/shared/design-system/lib/create-img-sizes";

import { WansieTextLogo } from "./wansie-text-logo";
import { WansieUniformTextLogo } from "./wansie-uniform-text-logo";

interface ImageLinkCardProps {
  href: string;
  labelClassName: string;
  srOnlyLabel: string;
  LogoComponent: FC<{ className?: string }>;
  imgSrc: string;
  children: string;
}

function ImageLinkCard({
  href,
  labelClassName,
  srOnlyLabel,
  LogoComponent,
  imgSrc,
  children,
}: ImageLinkCardProps) {
  return (
    <div className="max-w-[457px]">
      <a
        target="_blank"
        className="group block text-white outline-white"
        href={href}
      >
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
        <div className="relative h-[150px] overflow-hidden sm:h-[200px]">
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
      <p className="typography-body-md mt-3.5 text-white">{children}</p>
    </div>
  );
}

export function OurOtherService() {
  return (
    <div className="bg-foreground py-12 md:py-28">
      <Container>
        <h2 className="typography-headline-2 text-center text-white uppercase">
          Our other service
        </h2>
        <div
          className={join(
            "mx-auto mt-6 flex flex-col items-center gap-y-8",
            "md:mt-11 md:max-w-[968px] md:flex-row md:justify-between md:gap-x-8 md:gap-y-0",
          )}
        >
          <ImageLinkCard
            href="https://store.wansie.tokyo/"
            labelClassName="bg-white"
            srOnlyLabel="Wansie Design"
            LogoComponent={WansieTextLogo}
            imgSrc="/images/wansie-link-thumbnail@2x.png"
          >
            ワークウェアやユニフォームの機能性・耐久性・仕立ての技術をベースに、日本ならではの丁寧なものづくり（クラフトマンシップ）を掛け合わせたアパレルブランドです。
          </ImageLinkCard>
          <ImageLinkCard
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
