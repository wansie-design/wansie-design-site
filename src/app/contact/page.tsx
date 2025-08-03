import { type Metadata } from "next";

import { BackButton } from "@/shared/design-system/back-button";
import { Container } from "@/shared/design-system/container";
import { PagePrimaryHeading } from "@/shared/design-system/page-primary-heading";
import { TextLink } from "@/shared/design-system/text-link";
import { DESCRIPTIONS, OGP_IMAGE_PATH } from "@/shared/metadata/constant";

import { ContactForm } from "./_contact-form";

export const metadata: Metadata = {
  title: "CONTACT | WANSIE DESIGN",
  description: DESCRIPTIONS.contact,
  openGraph: {
    type: "website",
    title: "CONTACT | WANSIE DESIGN",
    description: DESCRIPTIONS.contact,
    images: OGP_IMAGE_PATH,
  },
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
            <TextLink
              externalIcon
              target="_blank"
              href="https://wansie.tokyo/uniform/"
            >
              Wansie Uniform
            </TextLink>
            や、
            <TextLink externalIcon target="_blank" href="https://mid-group.co/">
              株式会社mid
            </TextLink>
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
