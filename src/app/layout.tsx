import "./globals.css";

import type { Metadata } from "next";

import { Footer } from "@/layouts/footer";
import { Header } from "@/layouts/header";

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
      <body className="flex min-h-dvh flex-col">
        <Header />
        <main>{children}</main>
        <Footer className="mt-auto" />
      </body>
    </html>
  );
}
