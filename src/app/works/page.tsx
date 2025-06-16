import { type Metadata } from "next";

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
      <Container className="py-20">
        <PlaceholderList>
          {Array.from({ length: 10 }).map((_, i) => (
            <Placeholder className="h-12" key={i}>
              ここにコンテンツが入ります。
            </Placeholder>
          ))}
        </PlaceholderList>
      </Container>
    </>
  );
}
