import { type Metadata } from "next";
import { type ComponentPropsWithRef, type ElementType } from "react";

import { ContactBanner } from "@/features/contact-banner";
import { Container } from "@/shared/design-system/container";
import { cn } from "@/shared/design-system/lib/cn";
import { PagePrimaryHeading } from "@/shared/design-system/page-primary-heading";
import { TextLink } from "@/shared/design-system/text-link";
import { DESCRIPTIONS, OGP_IMAGE_PATH } from "@/shared/metadata/constant";

export const metadata: Metadata = {
  alternates: { canonical: "/privacy-policy" },
  title: "プライバシーポリシー｜WANSIE DESIGN",
  description: DESCRIPTIONS.privacy,
  openGraph: {
    type: "website",
    title: "プライバシーポリシー｜WANSIE DESIGN",
    description: DESCRIPTIONS.privacy,
    images: OGP_IMAGE_PATH,
  },
};

function Heading3({ className, ...rest }: ComponentPropsWithRef<"h3">) {
  return (
    <h3
      className={cn("my-4 text-2xl font-bold tracking-[0.1em]", className)}
      {...rest}
    />
  );
}

function Paragraph({
  as: Comp = "p",
  className,
  ...rest
}: ComponentPropsWithRef<"p"> & { as?: ElementType }) {
  return (
    <Comp className={cn("typography-body-md mt-4", className)} {...rest} />
  );
}

export default function Page() {
  return (
    <>
      <PagePrimaryHeading>Privacy policy</PagePrimaryHeading>
      <Container className="pt-12 pb-20 md:pt-24 md:pb-40">
        <div className="mx-auto max-w-3xl">
          <h2 className="typography-headline-2 mb-8">プライバシーポリシー</h2>
          <Heading3>1. 基本方針</Heading3>
          <Paragraph>
            当社は、個人情報の取り扱いに対する重要性を認識し、関連法令を遵守するとともに、厳重な管理体制のもとで皆さまの個人情報の保護を行います。
          </Paragraph>
          <Heading3>2. 個人情報の定義</Heading3>
          <Paragraph>
            このプライバシーポリシーにおいて「個人情報」とは、個人情報の保護に関する法律第2条1項に定める情報をいいます。
          </Paragraph>
          <Paragraph>
            また、このプライバシーポリシーにおいて「個人データ」とは、個人情報の保護に関する法律第2条6項に定める情報をいい、「個人保有データ」とは個人情報の保護に関する法律第2条7項に定める情報をいいます。
          </Paragraph>
          <Heading3>3. 個人情報の取得</Heading3>
          <Paragraph>
            当社は、個人情報を取得する際は、個人情報の保護に関する法律その他の法令を遵守します。個人情報の提供に関しましては、提供者のご判断によるものであり、当社が強要するものではありません。
          </Paragraph>
          <Paragraph>
            ただし、個人情報がご提供いただけないことにより、当社のサービスのうちご利用できないサービスが発生することがあります。
          </Paragraph>
          <Heading3>4. 個人情報の利用</Heading3>
          <Paragraph>
            当社は取得した個人情報を下記目的のために利用させていただきます。
          </Paragraph>
          <Paragraph
            as="ol"
            className="list-inside list-decimal space-y-1 *:pl-[1.4em] *:indent-[-1.4em]"
          >
            <li>当社への各種問い合わせやご依頼への対応</li>
            <li>当社の製品やサービスの企画、研究、開発等</li>
            <li>当社の製品やサービスに関する案内、提供、管理</li>
            <li>
              当社、あるいは当社が提携する第三者が開催するセミナー、講演、展示会、イベント等の案内、運営、管理
            </li>
            <li>
              当社からのニュースレター配信等、前各号の目的を達成に必要な範囲において業務を委託する業務委託先への提供
            </li>
          </Paragraph>
          <Heading3>5. SSLセキュリティについて</Heading3>
          <Paragraph>
            当社のウェブサイトの個人情報に関するページには、第三者に重要な情報を読み取られたり、改ざんされたりすることを防ぐために、SSLを使用しております。
          </Paragraph>
          <Paragraph>
            SSL(SecureSocketLayer)とはデータを暗号化して通信するセキュリティ機能です。SSLで暗号化することによって個人情報をハッカーやクラッカーから守り、安全に情報を送信することができます。
          </Paragraph>
          <Heading3>6. アクセス解析について</Heading3>
          <Paragraph>
            当社のウェブサイトでは、サイトの利用状況を把握し改善するために、Google
            LLCが提供するアクセス解析ツール「Googleアナリティクス」を利用しています。GoogleアナリティクスはCookieを使用して、閲覧したページや参照元などの情報を収集します。この情報に、氏名やメールアドレスなど個人を直接特定する情報は含まれません。
          </Paragraph>
          <Paragraph>
            収集を希望されない場合は、ブラウザの設定でCookieを無効にするか、Googleが提供する
            <TextLink
              href="https://tools.google.com/dlpage/gaoptout?hl=ja"
              target="_blank"
              rel="noopener noreferrer"
            >
              オプトアウトアドオン
            </TextLink>
            をご利用ください。データの取り扱いについては
            <TextLink
              href="https://policies.google.com/technologies/partner-sites?hl=ja"
              target="_blank"
              rel="noopener noreferrer"
            >
              Googleのサービスを使用するサイトやアプリから収集した情報のGoogleによる使用
            </TextLink>
            をご覧ください。
          </Paragraph>
        </div>
        <ContactBanner className="mx-auto mt-10 md:mt-20" />
      </Container>
    </>
  );
}
