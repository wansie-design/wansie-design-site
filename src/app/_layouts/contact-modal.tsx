"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { CloseIcon } from "@/assets/close-icon";

import { ContactForm } from "../contact/_contact-form";
import { ContactFab } from "./contact-fab";
import styles from "./contact-modal.module.css";
import { DialogDim } from "./dialog-dim";

// 「お問い合わせ」へのリンクを押すと、ページを移動せずに、画面の中央にフォームがパッと浮かんで現れる。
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
    <>
      <ContactFab open={open} onToggle={() => setOpen((v) => !v)} />
      <DialogDim open={open} className="bg-black/60" />
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Portal>
          {/* 透明な面。閉じ始めた瞬間に外れて、スクロールできるようになる */}
          <Dialog.Overlay
            data-lenis-prevent
            className="fixed inset-0 z-(--z-dialog-content)"
          />
          <Dialog.Content
            aria-describedby={undefined}
            data-lenis-prevent
            // 丸ボタンを押したときは、ボタン側で閉じる（外側扱いにすると、閉じてすぐ開き直るため）
            onPointerDownOutside={(event) => {
              const target = event.detail.originalEvent.target;
              if (
                target instanceof Element &&
                target.closest("[data-contact-fab]")
              ) {
                event.preventDefault();
              }
            }}
            className={`${styles.panel} fixed top-[calc(50%-2.75rem)] left-1/2 z-(--z-dialog-content) max-h-[calc(100svh-7rem)] w-[min(46rem,calc(100vw-1.5rem))] -translate-x-1/2 -translate-y-1/2 overflow-y-auto overscroll-contain bg-white shadow-[0_24px_80px_rgba(0,0,0,0.35)] lg:top-1/2 lg:max-h-[calc(100svh-1.5rem)]`}
          >
            <div className="px-6 pt-5 pb-10 md:px-12 md:pt-8 md:pb-14">
              <div className="flex items-start justify-between">
                <Dialog.Title className="text-[clamp(2.5rem,9vw,4.5rem)] leading-[0.9] font-bold tracking-[-0.05em] uppercase">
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
              <p className="typography-body-md mt-6">
                Wansie
                Designへのお問い合わせは、必要事項を入力の上、下記フォームよりお願いいたします。
              </p>
              <ContactForm className="mt-8" />
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
