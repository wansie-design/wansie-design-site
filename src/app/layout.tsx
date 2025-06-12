import "./globals.css";

import type { Metadata } from "next";
import Link from "next/link";

import { ActiveLink } from "@/shared/design-system/active-link";
import { AppContainer } from "@/shared/layouts/app-container";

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
        <AppContainer
          as="header"
          className="flex h-14 items-center justify-between bg-gray-100"
        >
          <div>
            <Link href="/">WANSIE DESIGN</Link>
          </div>
          <nav aria-label="グローバルナビゲーション">
            <ul className="flex gap-x-4">
              <li>
                <ActiveLink href="/works">WORKS</ActiveLink>
              </li>
              <li>
                <ActiveLink href="/company">COMPANY</ActiveLink>
              </li>
              <li>
                <ActiveLink href="/contact">CONTACT</ActiveLink>
              </li>
            </ul>
          </nav>
        </AppContainer>
        <main>{children}</main>
        <footer className="mt-auto flex bg-gray-700 py-10 text-white">
          <AppContainer>
            <p>&copy; mid inc. All rights reserved.</p>
          </AppContainer>
        </footer>
      </body>
    </html>
  );
}
