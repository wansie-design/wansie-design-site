import { type PropsWithChildren } from "react";

// アンカーリンクでスクロールしたとき、ヘッダー分の高さだけ下にずらす。
// htmlにscroll-padding-topを指定する方法だと、次のバグがあるため使わない。
//
// 詳細:
// position: stickyを付与した要素の上にリンクやボタンがあるとき、
// そこにTabでフォーカスすると背景が勝手にスクロールされる。
export function AnchorLinkOffsetWrap({
  id,
  children,
}: PropsWithChildren<{ id: string }>) {
  return (
    <div className="-mt-(--height-header) pt-(--height-header)" id={id}>
      {children}
    </div>
  );
}
