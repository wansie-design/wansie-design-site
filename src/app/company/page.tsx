import { type Metadata } from "next";
import Link from "next/link";
import { type ReactNode } from "react";

import { ContactBanner } from "@/features/contact-banner";
import { Container } from "@/shared/design-system/container";
import { GridBackdrop } from "@/shared/design-system/grid-backdrop";
import { DESCRIPTIONS, OGP_IMAGE_PATH } from "@/shared/metadata/constant";

export const metadata: Metadata = {
  alternates: { canonical: "/company" },
  title: "会社概要｜WANSIE DESIGN",
  description: DESCRIPTIONS.company,
  openGraph: {
    type: "website",
    title: "会社概要｜WANSIE DESIGN",
    description: DESCRIPTIONS.company,
    images: OGP_IMAGE_PATH,
  },
};

// 内容は、運営会社のサイト（https://mid-group.jp/）に合わせる。変わったら、こちらも直す
const companyRecords = [
  { title: "会社名", description: "株式会社mid" },
  { title: "代表", description: "代表取締役社長 廣田将大" },
  { title: "設立", description: "2014年（平成26年）3月" },
  { title: "資本金", description: "1,735万円" },
  {
    title: "本社",
    description: `〒160-0022\n東京都新宿区新宿5-11-25\nアソルティ新宿五丁目ビル 201`,
  },
  {
    title: "福岡支社",
    description: `〒812-0011\n福岡県福岡市博多区博多駅前1-23-2\nPark Front 博多駅前1丁目5F-B`,
  },
  { title: "電話番号", description: "03-6869-7785" },
  {
    title: "事業内容",
    description: `ファッションブランド事業\nユニフォーム事業\nWeb制作事業\n人材サービス事業`,
  },
  {
    title: "主要取引",
    description: `さわやか信用金庫 新宿西支店\n楽天銀行 第二営業支店`,
  },
] as const;

const brands = [
  {
    name: "WANSIE",
    category: "ファッションブランド",
    href: "https://www.wansie.tokyo/",
  },
  {
    name: "WANSIE UNIFORM",
    category: "ユニフォーム事業",
    href: "https://wansie.tokyo/uniform/",
  },
  { name: "WANSIE DESIGN", category: "WEB制作事業", href: "/" },
  {
    name: "mid staffing",
    category: "人材サービス事業",
    href: "https://mid-staffing.studio.site/",
  },
  {
    name: "WANSIE FLAGSHIP STORE",
    category: "飲食・バー事業",
    href: "https://www.instagram.com/wansie_flagshipstore",
  },
] as const;

// 区切りの線の下に、左に見出し、右に内容を置く。PCでは、見出しが内容を読む間ついてくる
function Section({
  title,
  label,
  children,
}: {
  title: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <section className="border-t-foreground grid gap-y-8 border-t pt-4 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-x-12 md:pt-6">
      <div className="md:sticky md:top-[calc(var(--height-header)+1.5rem)] md:self-start">
        <h2 className="text-[clamp(2.5rem,6vw,5rem)] leading-none font-medium tracking-[-0.045em]">
          {title}
        </h2>
        <p className="mt-3 text-xs font-bold tracking-[0.18em]">{label}</p>
      </div>
      <div>{children}</div>
    </section>
  );
}

export default function Page() {
  return (
    <div className="relative bg-white">
      <GridBackdrop />
      <Container wide className="relative pt-10 md:pt-16">
        <div className="border-t-foreground border-t pt-3 md:pt-4">
          <h1 className="m-rise text-[clamp(3.5rem,14vw,14rem)] leading-[0.88] font-medium tracking-[-0.055em]">
            Company
          </h1>
        </div>
        <p className="typography-body-md mt-6 max-w-[34rem] md:mt-8">
          WANSIE DESIGNを運営する、株式会社midの会社情報です。
        </p>
      </Container>

      <Container
        wide
        className="relative flex flex-col gap-y-20 pt-16 md:gap-y-36 md:pt-32"
      >
        <Section title="Profile" label="会社概要">
          <dl className="typography-body-sm">
            {companyRecords.map(({ title, description }, i) => (
              <div
                key={title}
                className={`border-gray-dark flex gap-x-4 border-b py-5 md:py-6 ${i === 0 ? "pt-0 md:pt-0" : ""}`}
              >
                <dt className="w-24 shrink-0 font-bold md:w-36">{title}</dt>
                <dd className="whitespace-pre-wrap">{description}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section title="Business" label="事業とブランド">
          <ul>
            {brands.map(({ name, category, href }, i) => (
              <li key={name} className="border-gray-dark border-b">
                <Link
                  href={href}
                  {...(href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="group hover:bg-foreground focus-visible:bg-foreground grid grid-cols-[2.5rem_minmax(0,1fr)_auto] items-center gap-x-3 py-5 transition-colors duration-300 hover:text-white focus-visible:text-white md:px-3 md:py-7"
                >
                  <span className="text-xs font-bold tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="block text-xl font-bold md:text-2xl">
                      {name}
                    </span>
                    <span className="typography-body-sm">{category}</span>
                  </span>
                  <span
                    aria-hidden
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  >
                    {href.startsWith("http") ? "↗" : "→"}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <a
            href="https://mid-group.jp/"
            target="_blank"
            rel="noopener noreferrer"
            className="border-b-foreground mt-10 inline-flex items-center gap-x-2 border-b pb-0.5 text-sm font-bold"
          >
            株式会社midのサイトを見る
            <span aria-hidden>↗</span>
          </a>
        </Section>
      </Container>

      <Container wide className="relative pt-24 pb-4 md:pt-40 md:pb-16">
        <ContactBanner />
      </Container>
    </div>
  );
}
