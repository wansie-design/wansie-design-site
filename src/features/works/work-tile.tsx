import Image from "next/image";
import Link from "next/link";

import { cn } from "@/shared/design-system/lib/cn";

// 実績の一覧用の小さなタイル。画像を大きく見せ、下に、題名（左）と年（右）を添えるだけ。
// タグは載せない（絞り込みは、一覧の上の絞り込みで行う）。
export function WorkTile({
  href,
  thumbnailSrc,
  title,
  companyName,
  year,
  imageSizes,
  className,
}: {
  href: string;
  thumbnailSrc?: string;
  title: string;
  companyName: string;
  year?: number;
  imageSizes?: string;
  className?: string;
}) {
  return (
    <Link href={href} className={cn("group block", className)}>
      <div className="bg-gray-light relative aspect-[4/3] overflow-hidden">
        {thumbnailSrc ? (
          <Image
            className="block object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
            src={thumbnailSrc}
            alt={`${companyName}のサムネイル`}
            fill
            sizes={imageSizes}
          />
        ) : (
          <div className="text-foreground/50 flex h-full items-center justify-center text-sm">
            サムネイル準備中
          </div>
        )}
      </div>
      <div className="mt-3 flex items-baseline justify-between gap-x-3">
        <p className="text-sm leading-snug font-medium tracking-[0.02em] transition-transform duration-500 ease-out group-hover:translate-x-1 md:text-base">
          {title}
        </p>
        {year ? (
          <span className="text-foreground/50 shrink-0 text-xs tabular-nums md:text-sm">
            {year}
          </span>
        ) : null}
      </div>
      <p className="text-foreground/60 mt-0.5 text-xs tracking-[0.04em]">
        {companyName}
      </p>
    </Link>
  );
}

export const WORK_TILE_SIZES =
  "(min-width: 64rem) 25vw, (min-width: 48rem) 33vw, 50vw";

export function WorkTileGrid({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"div">) {
  return (
    <div
      className={cn(
        "grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-5 lg:gap-y-14",
        className,
      )}
      {...props}
    />
  );
}

export const yearOf = (iso: string) => new Date(iso).getFullYear();
