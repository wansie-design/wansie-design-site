import { ContactBanner } from "@/features/contact-banner";
import { Container } from "@/shared/design-system/container";
import { GridBackdrop } from "@/shared/design-system/grid-backdrop";
import { join } from "@/shared/design-system/lib/cn";

import { AboutUsSection } from "./_about-us-section";
import { ClientSection } from "./_client-section";
import { HeroSection } from "./_hero-section";
import { NewsSection } from "./_news-section";
import { ServiceMenuSection } from "./_service-menu-section";
import { WorksSection } from "./_works-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      {/* 次のセクションが、MVの上に重なってくる */}
      <div className="relative z-[1] bg-white">
        <GridBackdrop />
        <Container
          wide
          className={join(
            "flex flex-col pt-14 pb-24 md:pt-28 md:pb-36",
            "gap-y-20 md:gap-y-36 lg:gap-y-48",
          )}
        >
          <AboutUsSection />
          <WorksSection />
          <ServiceMenuSection />
          <ClientSection />
          <NewsSection />
          <div className="flex justify-center">
            <ContactBanner className="grow" />
          </div>
        </Container>
      </div>
    </>
  );
}
