import { type ComponentPropsWithRef } from "react";

import { cn } from "@/shared/design-system/lib/cn";

export interface ContainerProps extends ComponentPropsWithRef<"div"> {
  // 広めの幅（最大1680px・左右の余白は画面幅に合わせて増減）。トップページと共通レイアウト用。
  // 文章中心のページ（お問い合わせ・プライバシーポリシーなど）は、従来の幅のまま使う。
  wide?: boolean;
}

export function Container(props: ContainerProps) {
  const { className, wide, ...rest } = props;

  return (
    <div
      className={cn(
        wide
          ? "mx-auto w-full max-w-[1680px] px-(--side-space) [--side-space:clamp(1rem,3.5vw,4.5rem)]"
          : "container mx-auto px-(--side-space)",
        className,
      )}
      {...rest}
    />
  );
}
