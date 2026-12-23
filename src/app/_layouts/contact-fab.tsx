"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/shared/design-system/lib/cn";

import { WansieLogo } from "./header/wansie-logo";

// ボタンの中心の下にあるのが暗い面かどうか
function isOverDark(button: HTMLElement) {
  const rect = button.getBoundingClientRect();
  const below = document
    .elementsFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2)
    .find((el) => !button.contains(el));
  if (!below) return false;
  if (below.closest("[data-dark]")) return true;
  // 実績ギャラリーは、中央の四角が広がってから暗くなる（ヘッダーと同じ判定）
  const gallery = below.closest("[data-header-dark]");
  if (!gallery) return false;
  const box = gallery.getBoundingClientRect();
  const travel = box.height - window.innerHeight;
  return travel > 0 && -box.top / travel > 0.33;
}

const faceClassName =
  "absolute inset-0 flex items-center justify-center rounded-full";
const BLACK = "bg-[#111] text-white ring-1 ring-inset ring-white/40";
const WHITE = "bg-white text-[#111]";

// スマホ・タブレットで、右下に付いてくる丸いContactボタン。
// 押すと真ん中から反対の色で塗りつぶされてロゴが出て、同時にフォームが出る。下の面の明るさで、白と黒が入れ替わる。
export function ContactFab({
  open,
  onToggle,
}: {
  open: boolean;
  onToggle: () => void;
}) {
  const pathname = usePathname();
  const ref = useRef<HTMLButtonElement>(null);
  const [shown, setShown] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const button = ref.current;
      // フォームを開いている間は、色を変えない
      if (!button || button.ariaExpanded === "true") return;
      // トップは、MVの相談ボタンと重ならないよう、少し下げてから出す
      setShown(pathname !== "/" || window.scrollY > window.innerHeight * 0.6);
      setDark(isOverDark(button));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    // ギャラリーの広がりや、ページ切り替えの動きが終わるのを待って、もう一度見る
    const timer = window.setTimeout(update, 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.clearTimeout(timer);
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  // お問い合わせのページでは、フォームが見えているので出さない
  if (pathname.startsWith("/contact")) return null;

  return (
    <button
      ref={ref}
      type="button"
      data-contact-fab=""
      style={{ viewTransitionName: "contact-fab" }}
      onClick={onToggle}
      aria-label={open ? "お問い合わせを閉じる" : "お問い合わせ"}
      aria-expanded={open}
      className={cn(
        "pointer-events-auto fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] size-[4.5rem] cursor-pointer transition-[opacity,translate,visibility] duration-300 lg:hidden",
        open ? "z-[60]" : "z-[45]",
        shown || open ? "" : "invisible translate-y-6 opacity-0",
      )}
    >
      <span className="relative block size-full rounded-full shadow-[0_8px_24px_rgba(0,0,0,0.25)]">
        <span
          className={cn(
            faceClassName,
            dark ? WHITE : BLACK,
            "text-[0.6875rem] font-bold tracking-[0.06em] uppercase transition-colors duration-300",
          )}
        >
          Contact
        </span>
        {/* 真ん中から広がる、反対の色の面 */}
        <span
          className={cn(
            faceClassName,
            dark ? BLACK : WHITE,
            "transition-[clip-path] duration-500 ease-[cubic-bezier(0.7,0,0.2,1)] motion-reduce:transition-none",
            open ? "[clip-path:circle(72%)]" : "[clip-path:circle(0%)]",
          )}
        >
          <WansieLogo
            aria-hidden="true"
            className="size-11 [&>g>path]:fill-current"
          />
        </span>
      </span>
    </button>
  );
}
