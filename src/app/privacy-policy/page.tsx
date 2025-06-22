import { type Metadata } from "next";

import { ContactBanner } from "@/features/contact/ui/contact-banner";
import { Container } from "@/shared/design-system/container";
import { PagePrimaryHeading } from "@/shared/design-system/page-primary-heading";

export const metadata: Metadata = {
  title: "PRIVACY POLICY | WANSIE DESIGN",
};

export default function Page() {
  return (
    <>
      <PagePrimaryHeading>PRIVACY POLICY</PagePrimaryHeading>
      <Container className="pt-12 pb-24 md:mb-48 md:pt-24">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-8 text-2xl font-bold tracking-[0.1em] sm:text-3xl">
            プライバシーポリシー
          </h2>
          <h3 className="my-4 text-lg font-bold tracking-[0.1em]">
            1. 基本方針
          </h3>
          <p className="mt-4 text-xs tracking-[0.1em]">
            当社は、個人情報の取り扱いに対する重要性を認識し、関連法令を遵守するとともに、厳重な管理体制のもとで皆さまの個人情報の保護を行います。
          </p>
          <h3 className="my-4 text-lg font-bold tracking-[0.1em]">
            2. 個人情報の定義
          </h3>
          <p className="mt-4 text-xs tracking-[0.1em]">
            このプライバシーポリシーにおいて「個人情報」とは、個人情報の保護に関する法律第2条1項に定める情報をいいます。
            <br />
            また、このプライバシーポリシーにおいて「個人データ」とは、個人情報の保護に関する法律第2条6項に定める情報をいい、「個人保有データ」とは個人情報の保護に関する法律第2条7項に定める情報をいいます。
          </p>
          <h3 className="my-4 text-lg font-bold tracking-[0.1em]">
            3. 個人情報の取得
          </h3>
          <p className="mt-4 text-xs tracking-[0.1em]">
            当社は、個人情報を取得する際は、個人情報の保護に関する法律その他の法令を遵守します。個人情報の提供に関しましては、提供者のご判断によるものであり、当社が強要するものではありません。ただし、個人情報がご提供いただけないことにより、当社のサービスのうちご利用できないサービスが発生することがあります。
          </p>
          <h3 className="my-4 text-lg font-bold tracking-[0.1em]">
            4. 個人情報の利用
          </h3>
          <p className="mt-4 text-xs tracking-[0.1em]">
            当社は取得した個人情報を下記目的のために利用させていただきます。
          </p>
          <ol className="mt-4 list-inside list-decimal space-y-0.5 text-xs tracking-[0.1em] *:pl-[1em] *:indent-[-1em]">
            <li>当社への各種問い合わせやご依頼への対応</li>
            <li>当社の製品やサービスの企画、研究、開発等</li>
            <li>当社の製品やサービスに関する案内、提供、管理</li>
            <li>
              当社、あるいは当社が提携する第三者が開催するセミナー、講演、展示会、イベント等の案内、運営、管理
            </li>
            <li>
              当社からのニュースレター配信等、前各号の目的を達成に必要な範囲において業務を委託する業務委託先への提供
            </li>
          </ol>
          <h3 className="my-4 text-lg font-bold tracking-[0.1em]">
            5. SSLセキュリティについて
          </h3>
          <p className="mt-4 text-xs tracking-[0.1em]">
            当社のウェブサイトの個人情報に関するページには、第三者に重要な情報を読み取られたり、改ざんされたりすることを防ぐために、SSLを使用しております。
            <br />
            SSL(SecureSocketLayer)とはデータを暗号化して通信するセキュリティ機能です。SSLで暗号化することによって個人情報をハッカーやクラッカーから守り、安全に情報を送信することができます。
          </p>
        </div>
        <ContactBanner className="mx-auto mt-10 md:mt-20" />
      </Container>
    </>
  );
}
