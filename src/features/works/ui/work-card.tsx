import Image from "next/image";
import Link from "next/link";
import { type ComponentPropsWithRef } from "react";

import { cn } from "@/shared/design-system/lib/cn";

import { TagLink } from "./tag-link";

export function WorkCardGrid(props: ComponentPropsWithRef<"div">) {
  const { className, ...rest } = props;
  return (
    <div
      className={cn(
        "flex flex-col gap-y-8 lg:grid lg:grid-cols-3 lg:gap-x-4 lg:gap-y-0",
        className,
      )}
      {...rest}
    />
  );
}

export interface WorkCardProps
  extends Omit<ComponentPropsWithRef<"div">, "children"> {
  href: string;
  thumbnailSrc: string;
  title: string;
  companyName: string;
  keywords: Array<{ label: string; href: string }>;
}

export function WorkCard(props: WorkCardProps) {
  const { href, thumbnailSrc, title, companyName, keywords, ...rest } = props;
  if (keywords.length > 3) {
    throw new Error(
      `3個以上のキーワード(${keywords.length})は表示できません。`,
    );
  }

  return (
    <div {...rest}>
      {/* TODO: デザイントークンを利用する */}
      <Link
        href={href}
        className="group border-b-foreground block overflow-hidden border-b pb-5 hover:underline hover:underline-offset-4"
      >
        <div className="relative aspect-[1.5] overflow-hidden">
          <Image
            className="block object-cover transition-transform duration-500 ease-out group-hover:transform-[scale(1.08)]"
            src={thumbnailSrc}
            alt={`${companyName}の${title}`}
            fill
          />
        </div>
        <p className="mt-5 text-lg font-bold tracking-[0.1em]">{title}</p>
        <p className="mt-1 text-sm font-bold tracking-[0.1em]">{companyName}</p>
      </Link>
      <div className="mt-4 space-y-2">
        {keywords.length > 0 && (
          <div className="flex gap-x-2.5">
            {keywords.map(({ href, label }, index) => (
              <TagLink key={index} href={href} variant="keyword">
                {label}
              </TagLink>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
