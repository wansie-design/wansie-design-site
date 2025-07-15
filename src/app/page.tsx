import { ContactBanner } from "@/features/contact-banner";
import { Container } from "@/shared/design-system/container";

import { AboutUsSection } from "./_about-us-section/about-us-section";
import { ClientSection } from "./_client-section/client-section";
import { HeroSection } from "./_hero-section/hero-section";
import { NewsSection } from "./_news-section/news-section";
import { ServiceMenuSection } from "./_service-menu-section/service-menu-section";
import { WorksSection } from "./_works-section/works-section";

export default async function Home() {
  return (
    <>
      <HeroSection />
      <Container className="pt-10 pb-24 md:pt-20 md:pb-48">
        <AboutUsSection />
        <WorksSection className="mt-16 sm:mt-20" />
        <ServiceMenuSection className="mt-10 md:mt-20" />
        <ClientSection className="mt-14 md:mt-28" />
        <NewsSection className="mt-12 md:mt-36" />
        <ContactBanner className="mx-auto mt-10 md:mt-20" />
      </Container>
    </>
  );
}
