import Image from "next/image";
import { type ReactNode } from "react";

import { HeadingLv1 } from "../_ui/heading";
import { CLIENTS } from "./clients";

const EXPERTS_URL = "https://studio.design/ja/experts/experts/mid-group";

interface TrustItemProps {
  index: string;
  caption: string;
  visual: ReactNode;
  title: string;
  children: ReactNode;
  href?: string;
  linkLabel?: string;
  linkExternal?: boolean;
}

// 罫線で区切った1列。番号と英語の小見出し → 図 → 見出し → 説明 の順に、静かに並べる。
function TrustItem({
  index,
  caption,
  visual,
  title,
  children,
  href,
  linkLabel,
  linkExternal = true,
}: TrustItemProps) {
  return (
    <li className="m-rise border-t-foreground border-t pt-4 md:pr-8 lg:pr-12">
      <div className="flex items-baseline gap-x-3 text-xs tracking-[0.12em] uppercase">
        <span className="tabular-nums">{index}</span>
        <span className="text-foreground/60">{caption}</span>
      </div>
      <div className="mt-6 flex h-24 items-center md:mt-8">{visual}</div>
      <h3 className="mt-6 text-lg leading-snug font-medium tracking-[0.02em] md:text-xl">
        {title}
      </h3>
      <p className="typography-body-md mt-3 max-w-[26rem]">{children}</p>
      {href && linkLabel ? (
        <a
          href={href}
          {...(linkExternal
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
          className="border-b-foreground mt-6 inline-flex items-center gap-x-2 border-b pb-1 text-sm font-bold tracking-[0.05em] outline-current transition-opacity hover:opacity-60 active:opacity-60"
        >
          {linkLabel}
          <span aria-hidden>↗</span>
        </a>
      ) : null}
    </li>
  );
}

// 信頼の裏づけを1つにまとめる：取得している認定・マークと、お取引先。
export function TrustSection() {
  return (
    <section>
      <HeadingLv1 variant="bordered">Trust</HeadingLv1>
      <ul className="mt-10 grid gap-y-12 md:mt-14 md:grid-cols-2 md:gap-x-0">
        <TrustItem
          index="01"
          caption="Partner"
          visual={
            <Image
              src="/images/footer/studio-experts-light.webp"
              alt="Studio Experts"
              width={2048}
              height={400}
              className="h-auto w-56 max-w-full"
            />
          }
          title="Studio 公式の制作パートナー"
          href={EXPERTS_URL}
          linkLabel="プロフィールを見る"
        >
          ノーコードツール「Studio」の制作パートナー「Studio
          Experts」に、2026年11月に認定されました。
        </TrustItem>
        <TrustItem
          index="02"
          caption="Privacy"
          visual={
            // 元の画像は余白が広いので、表示のときだけマークの部分を見せる（画像ファイルは加工しない）
            <div className="relative size-24 shrink-0 overflow-hidden">
              <Image
                src="/images/footer/privacy-mark.webp"
                alt="プライバシーマーク（登録番号 10825309）"
                width={1200}
                height={630}
                className="absolute max-w-none"
                style={{ width: "230.77%", left: "-65.38%", top: "-11.54%" }}
              />
            </div>
          }
          title="プライバシーマーク取得"
          href="https://mid-group.jp/news/privacy"
          linkLabel="プライバシーポリシーを見る"
          linkExternal
        >
          個人情報を適切に取り扱う事業者として、プライバシーマークの付与を受けています。
        </TrustItem>
      </ul>

      {/* お取引先：リンク先がないので、動きは付けず、静かに並べるだけ */}
      <div className="m-rise border-t-foreground/25 mt-14 border-t pt-4 md:mt-20">
        <p className="text-foreground/60 text-xs tracking-[0.12em] uppercase">
          Clients
        </p>
        <ul className="mt-6 grid grid-cols-4 gap-x-6 gap-y-5 md:grid-cols-8">
          {CLIENTS.map((client) => (
            <li key={client.src}>
              {/* GIFにImageは使えない */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={client.src}
                alt={client.alt}
                className="block w-full object-contain opacity-70 grayscale"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
