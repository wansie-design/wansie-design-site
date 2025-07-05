import { type Metadata } from "next";

import { ContactForm } from "@/features/contact/ui/contact-form";
import { TextAnchor } from "@/features/contact/ui/text-anchor";
import { BackButton } from "@/shared/design-system/back-button";
import { Container } from "@/shared/design-system/container";
import { PagePrimaryHeading } from "@/shared/design-system/page-primary-heading";

export const metadata: Metadata = {
  title: "CONTACT | WANSIE DESIGN",
};

export default function Page() {
  return (
    <>
      <PagePrimaryHeading>CONTACT</PagePrimaryHeading>
      <Container className="pt-12 pb-24 md:pt-24 md:pb-48">
        <div className="space-y-2 md:space-y-0 md:text-center">
          <p className="typography-body-md md:indent-[0.1em]">
            Wansie
            Designへのお問い合わせは、必要事項を入力の上、下記フォームよりお願いいたします。
          </p>
          <p className="typography-body-md md:indent-[0.1em]">
            <TextAnchor
              external
              target="_blank"
              href="https://wansie.tokyo/uniform/"
            >
              Wansie Uniform
            </TextAnchor>
            や、
            <TextAnchor external target="_blank" href="https://mid-group.co/">
              株式会社mid
            </TextAnchor>
            へのお問い合わせは、お手数ですが各サイトよりお願いいたします。
          </p>
        </div>
        <ContactForm className="mt-14 md:mt-16" />
        <div className="mt-14 flex justify-center md:mt-28">
          <BackButton />
        </div>
      </Container>
    </>
  );
}
