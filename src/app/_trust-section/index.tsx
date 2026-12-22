import Image from "next/image";
import { type ReactNode } from "react";

import { HeadingLv1 } from "../_ui/heading";

const EXPERTS_URL = "https://studio.design/ja/experts/experts/mid-group";

interface TrustItemProps {
  index: string;
  caption: string;
  visual: ReactNode;
  title: string;
  children: ReactNode;
  points?: string[];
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
  points,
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
      <div className="mt-8 flex h-28 items-center md:mt-12 md:h-32">
        {visual}
      </div>
      <h3 className="mt-8 text-xl leading-snug font-medium tracking-[0.02em] md:text-2xl">
        {title}
      </h3>
      <p className="typography-body-md mt-3 max-w-[26rem]">{children}</p>
      {points && points.length > 0 ? (
        <ul className="border-t-foreground/25 mt-6 max-w-[26rem] border-t text-sm">
          {points.map((point) => (
            <li
              key={point}
              className="border-b-foreground/25 flex gap-x-3 border-b py-3"
            >
              <span aria-hidden className="text-foreground/40">
                —
              </span>
              {point}
            </li>
          ))}
        </ul>
      ) : null}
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

// 取得しているマーク・認定・実績を、フッターの小さなロゴとは別に、トップでもきちんと伝える。
export function TrustSection() {
  return (
    <section>
      <HeadingLv1 variant="bordered">Trust</HeadingLv1>
      <p className="typography-body-md mt-6 max-w-[34rem] md:mt-8">
        安心してご依頼いただくための、2つの裏づけです。フッターのロゴは、それぞれ次の内容を表しています。
      </p>
      <ul className="mt-10 grid gap-y-14 md:mt-16 md:grid-cols-2 md:gap-x-0">
        <TrustItem
          index="01"
          caption="Partner"
          visual={
            <Image
              src="/images/footer/studio-experts-light.webp"
              alt="Studio Experts"
              width={2048}
              height={400}
              className="h-auto w-64 max-w-full md:w-72"
            />
          }
          title="Studio 公式の制作パートナー"
          points={[
            "コーディング不要の Studio で、素早く制作",
            "公開後も、お客様自身で更新しやすい作り",
            "デザインから公開まで、一貫して対応",
          ]}
          href={EXPERTS_URL}
          linkLabel="プロフィールを見る"
        >
          ノーコードツール「Studio」の制作パートナー「Studio
          Experts」に、2026年11月に認定されました。Studio
          を使ったサイトを、デザインから公開まで、安心してお任せいただけます。
        </TrustItem>
        <TrustItem
          index="02"
          caption="Privacy"
          visual={
            // 元の画像は余白が広いので、表示のときだけマークの部分を見せる（画像ファイルは加工しない）
            <div className="relative size-28 shrink-0 overflow-hidden md:size-32">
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
          points={[
            "お問い合わせでお預かりする個人情報を、適切に管理",
            "取得した目的の範囲でのみ利用",
          ]}
          href="https://mid-group.jp/news/privacy"
          linkLabel="プライバシーポリシーを見る"
          linkExternal
        >
          個人情報を適切に取り扱う事業者として、プライバシーマークの付与を受けています。登録番号
          10825309。
        </TrustItem>
      </ul>
    </section>
  );
}
