import { type Metadata } from "next";

import { ContactBanner } from "@/features/contact/ui/contact-banner";
import { Container } from "@/shared/design-system/container";
import { PagePrimaryHeading } from "@/shared/design-system/page-primary-heading";
import { Placeholder, PlaceholderList } from "@/shared/ui/placeholder";

export const metadata: Metadata = {
  title: "WORKS | WANSIE DESIGN",
};

export default function Page() {
  return (
    <>
      <PagePrimaryHeading backgroundImgUrl="/images/heading-bg-human-and-clothes.png">
        WORKS
      </PagePrimaryHeading>
      <Container className="pt-20 pb-24 md:pb-48">
        <PlaceholderList>
          {Array.from({ length: 10 }).map((_, i) => (
            <Placeholder className="h-12" key={i}>
              ここにコンテンツが入ります。
            </Placeholder>
          ))}
        </PlaceholderList>
        <ContactBanner className="mx-auto mt-10 md:mt-20" />
      </Container>
    </>
  );
}
