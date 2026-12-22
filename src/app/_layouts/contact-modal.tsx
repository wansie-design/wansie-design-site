"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { CloseIcon } from "@/assets/close-icon";

import { ContactForm } from "../contact/_contact-form";

// 「お問い合わせ」へのリンクを押すと、ページを移動せずに、右からフォームが現れる。
// リンク（/contact）はそのまま残してあるので、JavaScriptが動かないときや、新しいタブで開くとき、URLを直接開くときは、従来のページが開く。
export function ContactModal() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // ページが変わったら（送信完了のページへ進むときなど）閉じる
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      const anchor =
        event.target instanceof Element ? event.target.closest("a") : null;
      if (!anchor || (anchor.target && anchor.target !== "_self")) return;
      const url = new URL(anchor.href, window.location.href);
      // お問い合わせのページ自身の上では、そのまま（すでにフォームが見えている）
      if (
        url.origin === window.location.origin &&
        url.pathname === "/contact" &&
        window.location.pathname !== "/contact"
      ) {
        event.preventDefault();
        setOpen(true);
      }
    };
    // Next.jsのリンクより先にクリックを受け取る（キャプチャ段階）
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="data-[state=open]:animate-fade-in data-[state=closed]:animate-fade-out fixed inset-0 z-(--z-dialog-content) bg-black/60" />
        <Dialog.Content
          aria-describedby={undefined}
          data-lenis-prevent
          className="data-[state=open]:animate-slide-in-from-right fixed top-0 right-0 z-(--z-dialog-content) h-full w-full overflow-y-auto overscroll-contain bg-white md:w-[min(46rem,92vw)]"
        >
          <div className="px-6 pt-5 pb-16 md:px-12 md:pt-8 md:pb-24">
            <div className="flex items-start justify-between">
              <Dialog.Title className="text-5xl leading-none font-medium tracking-[-0.04em] md:text-7xl">
                Contact
              </Dialog.Title>
              <Dialog.Close
                className="inline-flex size-10 cursor-pointer items-center justify-center"
                aria-label="お問い合わせを閉じる"
              >
                <CloseIcon
                  aria-hidden="true"
                  className="[&>path]:fill-foreground"
                />
              </Dialog.Close>
            </div>
            <p className="typography-body-md mt-8">
              Wansie
              Designへのお問い合わせは、必要事項を入力の上、下記フォームよりお願いいたします。
            </p>
            <ContactForm className="mt-10" />
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
