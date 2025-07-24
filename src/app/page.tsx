import { ContactBanner } from "@/features/contact-banner";
import { Container } from "@/shared/design-system/container";
import { join } from "@/shared/design-system/lib/cn";

import { AboutUsSection } from "./_about-us-section";
import { ClientSection } from "./_client-section";
import { HeroSection } from "./_hero-section";
import { NewsSection } from "./_news-section";
import { ServiceMenuSection } from "./_service-menu-section";
import { WorksSection } from "./_works-section";

export default async function Home() {
  return (
    <>
      <HeroSection />
      <Container
        className={join(
          "pt-10 pb-24 md:pt-20 md:pb-48",
          "space-y-12 md:space-y-28",
        )}
      >
        <AboutUsSection />
        <WorksSection />
        <ServiceMenuSection />
        <ClientSection />
        <NewsSection />
        <ContactBanner className="mx-auto" />
      </Container>
    </>
  );
}
