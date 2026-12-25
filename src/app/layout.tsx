import "../shared/design-system/styles/globals.css";

import type { Metadata } from "next";
import { DM_Serif_Text, Noto_Sans_JP } from "next/font/google";

import { GoogleAnalytics } from "@/shared/analytics/google-analytics";
import { join } from "@/shared/design-system/lib/cn";
import {
  DESCRIPTIONS,
  OGP_IMAGE_PATH,
  SITE_TITLE,
  SITE_URL,
} from "@/shared/metadata/constant";
import { PageTransition } from "@/shared/motion/page-transition";
import { SmoothScroll } from "@/shared/motion/smooth-scroll";

import { ContactModal } from "./_layouts/contact-modal";
import { Footer } from "./_layouts/footer";
import { FooterReveal } from "./_layouts/footer-reveal";
import { Header } from "./_layouts/header";
import { MetaViewportSetter } from "./_layouts/meta-viewport-setter";

const notoSansJp = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
});

const dmSerifText = DM_Serif_Text({
  variable: "--font-dm-serif-text",
  weight: "400",
  subsets: ["latin"],
  fallback: ["serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: DESCRIPTIONS.base,
  openGraph: {
    type: "website",
    title: SITE_TITLE,
    description: DESCRIPTIONS.base,
    images: OGP_IMAGE_PATH,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body
        className={join(
          "flex min-h-dvh flex-col",
          `${notoSansJp.variable} ${dmSerifText.variable} font-sans`,
        )}
      >
        <MetaViewportSetter />
        <SmoothScroll />
        <Header />
        <ContactModal />
        {/* フッターより手前に、不透明で置く（下からフッターが現れる演出のため） */}
        <main className="bg-background relative z-[1]">
          <PageTransition>{children}</PageTransition>
        </main>
        <FooterReveal>
          <Footer />
        </FooterReveal>
        <GoogleAnalytics />
      </body>
    </html>
  );
}
