"use client";

import * as Dialog from "@radix-ui/react-dialog";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type CSSProperties, useState } from "react";

import { Container } from "@/shared/design-system/container";
import { cn } from "@/shared/design-system/lib/cn";

import { DialogDim } from "../dialog-dim";
import { NAV_ITEMS } from "./constants";
import { HamburgerIcon } from "./hamburger-icon";
import styles from "./mobile-drawer.module.css";
import { WansieLogo } from "./wansie-logo";

const iconButtonClassName =
  "inline-flex size-10 cursor-pointer items-center justify-center text-xl transition-colors";

const LINKS = NAV_ITEMS.filter(({ href }) => href !== "/contact");

export function MobileDrawer({
  triggerClassName,
}: {
  triggerClassName?: string;
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const handleLinkClick = () => {
    const CLOSE_DELAY = 150;
    setTimeout(() => setOpen(false), CLOSE_DELAY);
  };

  return (
    <Dialog.Root open={open} onOpenChange={(open) => setOpen(open)}>
      <Dialog.Trigger
        className={cn(iconButtonClassName, triggerClassName)}
        aria-label="メニューを開く"
      >
        <HamburgerIcon
          aria-hidden="true"
          className="[&>rect]:fill-foreground pointer-events-none group-data-[hero=true]/header:[&>rect]:fill-white"
        />
      </Dialog.Trigger>
      <DialogDim open={open} className="bg-black/50" />
      <Dialog.Portal>
        {/* 透明な面。閉じ始めた瞬間に外れて、スクロールできるようになる */}
        <Dialog.Overlay
          data-lenis-prevent
          className="fixed inset-0 z-(--z-dialog-content)"
        />
        <Dialog.Content
          aria-describedby={undefined}
          data-lenis-prevent
          className={cn(
            styles.panel,
            "fixed inset-x-0 top-0 z-(--z-dialog-content) max-h-dvh overflow-y-auto overscroll-contain bg-white",
          )}
        >
          <Dialog.Title className="sr-only">グローバルメニュー</Dialog.Title>
          <Container
            wide
            className="flex h-(--height-header) items-center justify-between"
          >
            <WansieLogo
              aria-hidden="true"
              className="[&>g>path]:fill-foreground size-[30px] sm:size-[42px]"
            />
            <Dialog.Close
              className={iconButtonClassName}
              aria-label="メニューを閉じる"
            >
              <span aria-hidden="true" className="relative block size-8">
                <span className={styles.line} />
                <span className={styles.line} />
              </span>
            </Dialog.Close>
          </Container>
          <Container wide className="pt-2 pb-8">
            <nav aria-label="メニュー">
              <ul>
                {LINKS.map(({ href, label }, i) => (
                  <li
                    key={href}
                    className={cn(styles.item, "border-foreground/15 border-t")}
                    style={{ "--i": i } as CSSProperties}
                  >
                    <Link
                      href={href}
                      aria-current={href === pathname ? "page" : undefined}
                      className="active:bg-gray-natural flex h-16 items-center justify-between text-[1.75rem] font-medium tracking-[-0.02em] transition-colors"
                      onClick={handleLinkClick}
                    >
                      {label}
                      <span aria-hidden="true" className="text-base">
                        {href === pathname ? "●" : "→"}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div
              className={styles.item}
              style={{ "--i": LINKS.length } as CSSProperties}
            >
              <Link
                href="/contact"
                onClick={handleLinkClick}
                className="bg-foreground mt-4 flex h-14 items-center justify-center gap-x-2.5 text-sm font-bold tracking-[0.08em] text-white uppercase"
              >
                <span
                  aria-hidden
                  className="size-1.5 animate-pulse rounded-full bg-current"
                />
                Contact
                <span aria-hidden>→</span>
              </Link>
              <a
                href="https://mid-group.jp/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex h-10 items-center justify-center gap-x-1.5 text-xs font-bold"
              >
                運営会社：株式会社mid
                <span aria-hidden>↗</span>
              </a>
            </div>
          </Container>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
