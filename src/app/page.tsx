import { notFound } from "next/navigation";
import z from "zod/v4";

import { mockGetWorks } from "@/api-client/_mock";
import { getNewsRSSItems } from "@/api-client/news";
import { ContactBanner } from "@/features/contact-banner";
import { WorkCard } from "@/features/works/work-card";
import { WorkCardGrid } from "@/features/works/work-card-grid";
import { Container } from "@/shared/design-system/container";
import { join } from "@/shared/design-system/lib/cn";

import { BrandLogo } from "./_about-us/brand-logo";
import { ClientLogoGrid } from "./_clients/client-logo-grid";
import { BringPowerToYourBrandsLogo } from "./_hero/bring-power-to-your-brands-logo";
import { TopNewsList } from "./_news/top-news-list";
import { serviceItems } from "./_service/data";
import { ServiceCardGrid } from "./_service/service-card";
import { HeadingLv1 } from "./_ui/heading";
import { CategoryHeading } from "./_works/category-heading";
import { WorkSummary } from "./_works/work-summary";

export default async function Home() {
  const mockBrandingDesignWorksResult = await mockGetWorks({
    limit: 3,
    category: "...",
  });

  const mockOnlineCommerceWorksResult = await mockGetWorks({
    limit: 3,
    category: "...",
  });

  const mockWebCommunicationWorksResult = await mockGetWorks({
    limit: 3,
    category: "...",
  });

  const newsRSSItems = await getNewsRSSItems();
  if (!newsRSSItems) notFound();

  return (
    <>
      <div
        className={join(
          "relative flex h-[calc(100dvh_-_var(--height-header))] items-center sm:h-[560px]",
          "bg-cover bg-center bg-no-repeat",
          "bg-[url(/images/main-visual-sp@2x.png)] sm:bg-[url(/images/main-visual@2x.png)]",
        )}
      >
        <Container>
          <div className="mr-auto ml-auto space-y-4 sm:w-fit sm:space-y-6 lg:mr-0">
            <BringPowerToYourBrandsLogo />
            <p className="text-center text-xl tracking-[0.1em] text-white sm:pl-14 sm:text-left">
              ブランドの“らしさ”を届ける、
              <br className="sm:hidden" />
              ワンストップ支援。
            </p>
          </div>
        </Container>
      </div>
      <Container className="pt-10 pb-24 md:pt-20 md:pb-48">
        <section>
          <HeadingLv1 variant="bordered">ABOUT US</HeadingLv1>
          <div className="mt-10 flex flex-col items-center lg:mt-2.5 lg:flex-row lg:justify-between lg:gap-x-0">
            <BrandLogo
              aria-hidden="true"
              className="max-w-[460px] lg:order-2 lg:shrink-0"
            />
            <div className="lg:order-1">
              <p className="mt-7 text-center text-xl tracking-[0.1em] sm:text-2xl lg:mt-0 lg:text-left lg:text-3xl">
                ブランドの“らしさ”を届ける、
                <br />
                ワンストップ支援。
              </p>
              <p className="typography-body-lg mt-7 lg:mt-10 lg:max-w-[640px] lg:pr-8">
                あなたのブランドの“らしさ”を引き出し、共感されるかたちで発信するお手伝いをいたします。
                <span className="block h-4 sm:hidden" />
                ロゴやWEBサイト、SNS運用までを一貫してサポート。想いを軸に、必要なツールと導線をワンストップで設計・制作することで、ブランドの世界観を叶えます。
              </p>
            </div>
          </div>
        </section>

        <section className="mt-16 sm:mt-20">
          <HeadingLv1 variant="bordered">WORKS</HeadingLv1>
          <section className="mt-8 sm:mt-12">
            <CategoryHeading no={1}>Branding Design</CategoryHeading>
            <WorkSummary
              className="mt-5"
              viewMoreVisible={
                mockBrandingDesignWorksResult.contents.length >= 3
              }
              description={
                <>
                  ブランドの“想い”を可視化し、世界観を一貫して伝えるためのデザインを提案しています。
                  <br className="hidden lg:inline" />
                  ロゴやサイト、グラフィックなど、ブランドの核となる表現を丁寧に設計・制作します。
                </>
              }
              viewMoreHref="/works?category=branding"
            />
            <WorkCardGrid column="lg:3" className="mt-9">
              {mockBrandingDesignWorksResult.contents.map((work) => (
                <WorkCard
                  key={work.id}
                  href={`/works/${work.id}`}
                  thumbnailSrc={work.thumbnailSrc}
                  title={work.title}
                  companyName={work.companyName}
                  keywordTagLinks={work.keywords.map((keyword) => ({
                    href: `/works?category=branding&keyword=${keyword.value}`,
                    label: keyword.label,
                  }))}
                />
              ))}
            </WorkCardGrid>
          </section>

          <section className="mt-8 sm:mt-12">
            <CategoryHeading no={2}>Online Commerce</CategoryHeading>
            <WorkSummary
              className="mt-5"
              viewMoreVisible={
                mockWebCommunicationWorksResult.contents.length >= 3
              }
              description={
                <>
                  商品やブランドの魅力を“売れる仕組み”としてオンライン上に構築。
                  <br className="hidden lg:inline" />
                  EC立ち上げからCMS開発、運用導線までを設計し、使いやすさと発信力を両立した販売環境を整えます。
                </>
              }
              viewMoreHref="/works?category=online-commerce"
            />
            <WorkCardGrid column="lg:3" className="mt-9">
              {mockWebCommunicationWorksResult.contents.map((work) => (
                <WorkCard
                  key={work.id}
                  href={`/works/${work.id}`}
                  thumbnailSrc={work.thumbnailSrc}
                  title={work.title}
                  companyName={work.companyName}
                  keywordTagLinks={work.keywords.map((keyword) => ({
                    href: `/works?category=online-commerce&keyword=${keyword.value}`,
                    label: keyword.label,
                  }))}
                />
              ))}
            </WorkCardGrid>
          </section>

          <section className="mt-8 sm:mt-12">
            <CategoryHeading no={3}>Web Communication</CategoryHeading>
            <WorkSummary
              className="mt-5"
              viewMoreVisible={
                mockOnlineCommerceWorksResult.contents.length >= 3
              }
              description={
                <>
                  SNSをはじめとしたオンラインでの発信を、ブランドの声として丁寧に設計・運用。
                  <br className="hidden lg:inline" />
                  “誰に、何を、どう届けるか”を整理し、継続的に伝わる仕組みを伴走型で支援しています。
                </>
              }
              viewMoreHref="/works?category=web-communication"
            />
            <WorkCardGrid column="lg:3" className="mt-9">
              {mockOnlineCommerceWorksResult.contents.map((work) => (
                <WorkCard
                  key={work.id}
                  href={`/works/${work.id}`}
                  thumbnailSrc={work.thumbnailSrc}
                  title={work.title}
                  companyName={work.companyName}
                  keywordTagLinks={work.keywords.map((keyword) => ({
                    href: `/works?category=web-communication&keyword=${keyword.value}`,
                    label: keyword.label,
                  }))}
                />
              ))}
            </WorkCardGrid>
          </section>
        </section>

        <section className="mt-24 md:mt-48">
          <HeadingLv1 id="service-menu" variant="bordered">
            SERVICE MENU
          </HeadingLv1>
          <p className="typography-body-md mt-5">
            ブランドやプロダクトの立ち上げ・発信に必要なクリエイティブとシステム開発をワンストップで対応しています。
            <br />
            ロゴやWEBサイトの制作、EC構築、CMS開発、SNS運用設計など、幅広い領域をカバー。
          </p>
          <ServiceCardGrid className="mt-14" items={serviceItems} />
        </section>

        <section className="mt-14 md:mt-28">
          <HeadingLv1 variant="normal" className="text-center indent-[0.04em]">
            CLIENT
          </HeadingLv1>
          <ClientLogoGrid className="mt-5" />
        </section>

        <section className="mt-12 md:mt-36 lg:flex lg:justify-between">
          <HeadingLv1
            id="news"
            variant="normal"
            className="text-center lg:text-left lg:leading-9"
          >
            NEWS
          </HeadingLv1>
          <TopNewsList
            className="mt-8 sm:mt-12 lg:mt-0 lg:max-w-[740px]"
            newsRSSItems={newsRSSItems}
            limit={4}
            viewMoreHref={z
              .url()
              .parse(process.env.NEXT_PUBLIC_NOTE_MAGAZINE_URL)}
          />
        </section>

        <ContactBanner className="mx-auto mt-10 md:mt-20" />
      </Container>
    </>
  );
}
