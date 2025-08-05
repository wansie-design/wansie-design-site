import { type ComponentPropsWithRef } from "react";

import { cn } from "@/shared/design-system/lib/cn";

type SomeRequired<T, K extends keyof T> = Omit<T, K> & Required<Pick<T, K>>;

// アンカーリンクでスクロールしたとき、ヘッダー分の高さだけ下にずらす。
// htmlにscroll-padding-topを指定する方法だと、次のバグがあるため使わない。
//
// 詳細:
// position: stickyを付与した要素の上にリンクやボタンがあるとき、
// そこにTabでフォーカスすると背景が勝手にスクロールされる。
export function AnchorLinkOffsetWrap({
  className,
  ...rest
}: SomeRequired<ComponentPropsWithRef<"div">, "id">) {
  return (
    <div
      className={cn("-mt-(--height-header) pt-(--height-header)", className)}
      {...rest}
    />
  );
}
