"use client";

import * as Dialog from "@radix-ui/react-dialog";
import Link from "next/link";
import { useState } from "react";

import { CloseIcon } from "@/assets/close-icon";
import { cn } from "@/shared/design-system/lib/cn";

import { NAV_ITEMS } from "./constants";
import { HamburgerIcon } from "./hamburger-icon";
import { WansieLogo } from "./wansie-logo";

const iconButtonClassName =
  "inline-flex size-10 cursor-pointer items-center justify-center text-xl transition-colors";

export function MobileDrawer({
  triggerClassName,
}: {
  triggerClassName?: string;
}) {
  const [open, setOpen] = useState(false);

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
      <Dialog.Portal>
        <Dialog.Overlay className="data-[state=open]:animate-fade-in data-[state=closed]:animate-fade-out fixed inset-0 z-(--z-dialog-content) bg-black/50" />
        <Dialog.Content
          aria-describedby={undefined}
          className="data-[state=open]:animate-slide-in-from-right data-[state=closed]:animate-slide-out-from-left fixed top-0 right-0 z-(--z-dialog-content) h-full w-[70%] bg-white"
        >
          <Dialog.Title className="sr-only">グローバルメニュー</Dialog.Title>
          <div className="flex h-(--height-header) items-center justify-end pr-5">
            <Dialog.Close
              className={iconButtonClassName}
              aria-label="メニューを閉じる"
            >
              <CloseIcon
                aria-hidden="true"
                className="[&>path]:fill-foreground"
              />
            </Dialog.Close>
          </div>
          <nav className="pt-5">
            <ul>
              {NAV_ITEMS.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="active:bg-gray-natural flex h-12 items-center px-12 text-sm font-bold tracking-[0.05em] uppercase transition-colors"
                    onClick={handleLinkClick}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-12 px-12">
            <WansieLogo
              aria-hidden="true"
              className="[&>g>path]:fill-foreground size-12"
            />
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
