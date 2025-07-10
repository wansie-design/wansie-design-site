"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

function getDefaultViewportContent(pathname: string) {
  // お問い合わせ画面は、iOSにおける
  // フォーム要素の自動ズーム回避（font-sizeが16px未満のinputにタップしたとき）のため
  // maximum-scale=1を付与する。

  // TODO: アクセシビリティ的に微妙なので、いずれ次の方法で解決することが望ましい
  // ・font-sizeが16pxのデザインにする
  // ・font-sizeが内部で16pxで、かつscaleで14px相当の見た目に縮小させる

  return pathname === "/contact"
    ? "width=device-width, initial-scale=1, maximum-scale=1"
    : "width=device-width, initial-scale=1";
}

export function MetaViewportSetter() {
  const pathname = usePathname();

  useEffect(() => {
    // 幅が360px未満のときは、そのビューポートで固定する
    const MIN_VIEWPORT_WIDTH = 360;

    const resizeHandler = () => {
      const metaViewport = document.querySelector('meta[name="viewport"]');
      if (!metaViewport) return;

      const metaViewportContent = metaViewport.getAttribute("content");
      const nextMetaViewportContent =
        window.outerWidth < MIN_VIEWPORT_WIDTH
          ? `width=${MIN_VIEWPORT_WIDTH}`
          : getDefaultViewportContent(pathname);

      if (metaViewportContent !== nextMetaViewportContent) {
        metaViewport.setAttribute("content", nextMetaViewportContent);
      }
    };

    resizeHandler();

    window.addEventListener("resize", resizeHandler);

    return () => {
      window.removeEventListener("resize", resizeHandler);
    };
  }, [pathname]);

  return null;
}
