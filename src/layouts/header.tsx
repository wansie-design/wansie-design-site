import Link from "next/link";

import { Container } from "@/shared/design-system/container";

import { ActiveLink } from "./active-link";

export function Header() {
  return (
    <Container
      as="header"
      className="font-montserrat flex h-14 items-center justify-between bg-gray-100"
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
    </Container>
  );
}
