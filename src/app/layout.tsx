import "../shared/design-system/styles/globals.css";

import type { Metadata } from "next";
import { Montserrat, Noto_Sans_JP } from "next/font/google";

import { Footer } from "@/layouts/footer";
import { Header } from "@/layouts/header";
import { cn } from "@/shared/design-system/lib/cn";

const notoSansJp = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "WANSIE DESIGN",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body
        className={cn(
          "flex min-h-dvh flex-col",
          `${notoSansJp.variable} ${montserrat.variable} font-sans`,
        )}
      >
        <Header />
        <main>{children}</main>
        <Footer className="mt-auto" />
      </body>
    </html>
  );
}
