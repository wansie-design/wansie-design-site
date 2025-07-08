import "../shared/design-system/styles/globals.css";

import type { Metadata, Viewport } from "next";
import { DM_Serif_Text, Noto_Sans_JP } from "next/font/google";

import { join } from "@/shared/design-system/lib/cn";

import { Footer } from "./_layouts/footer";
import { Header } from "./_layouts/header";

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
  title: "WANSIE DESIGN",
};

export const viewport: Viewport = {
  maximumScale: 1.0,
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
        <Header />
        <main>{children}</main>
        <Footer className="mt-auto" />
      </body>
    </html>
  );
}
