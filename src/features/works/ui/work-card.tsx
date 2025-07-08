"use client";

import Image from "next/image";
import Link from "next/link";
import { type ComponentPropsWithRef } from "react";

import { cn } from "@/shared/design-system/lib/cn";

import { TagButton } from "./tag-button";

export interface WorkCardGridProps extends ComponentPropsWithRef<"div"> {
  column: "md:2 lg:3" | "lg:3";
}

const columnClassNames = {
  "md:2 lg:3":
    "md:grid md:grid-cols-2 md:gap-x-4 md:gap-y-10 lg:grid-cols-3 lg:gap-x-4 lg:gap-y-12",
  "lg:3": "lg:grid lg:grid-cols-3 lg:gap-x-4 lg:gap-y-12",
} as const satisfies Record<WorkCardGridProps["column"], string>;

export function WorkCardGrid(props: WorkCardGridProps) {
  const { column, className, ...rest } = props;
  return (
    <div
      className={cn(
        "flex flex-col gap-y-8",
        columnClassNames[column],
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
  categoryTagButtons?: Array<{ label: string; onClick?: () => void }>;
  keywordTagLinks?: Array<{ label: string; href: string }>;
  keywordTagButtons?: Array<{ label: string; onClick?: () => void }>;
}

export function WorkCard(props: WorkCardProps) {
  const {
    href,
    thumbnailSrc,
    title,
    companyName,
    categoryTagButtons,
    keywordTagLinks,
    keywordTagButtons,
    ...rest
  } = props;

  return (
    <div {...rest}>
      <Link href={href} className="group block overflow-hidden">
        <div className="relative aspect-[1.5] overflow-hidden">
          <Image
            className="block object-cover transition-transform duration-500 ease-out group-hover:transform-[scale(1.08)]"
            src={thumbnailSrc}
            alt={`${companyName}のサムネイル`}
            fill
          />
        </div>
        <p className="mt-5 text-lg font-bold tracking-[0.1em]">{title}</p>
        <p className="mt-1 text-sm font-bold tracking-[0.1em]">{companyName}</p>
      </Link>
      <div className="border-t-foreground mt-5 flex flex-col gap-y-2 border-t pt-4">
        {categoryTagButtons && categoryTagButtons.length > 0 && (
          <div className="flex flex-wrap gap-x-2.5 gap-y-1.5">
            {categoryTagButtons.map(({ onClick, label }, index) => (
              <TagButton
                key={index}
                type="button"
                onClick={onClick}
                variant="category"
              >
                {label}
              </TagButton>
            ))}
          </div>
        )}
        {keywordTagLinks && keywordTagLinks.length > 0 && (
          <div className="flex flex-wrap gap-x-2.5 gap-y-1.5">
            {keywordTagLinks.map(({ href, label }, index) => (
              <TagButton
                as={Link}
                type="button"
                key={index}
                href={href}
                variant="keyword"
              >
                {label}
              </TagButton>
            ))}
          </div>
        )}
        {keywordTagButtons && keywordTagButtons.length > 0 && (
          <div className="flex flex-wrap gap-x-2.5 gap-y-1.5">
            {keywordTagButtons.map(({ onClick, label }, index) => (
              <TagButton
                key={index}
                type="button"
                variant="keyword"
                onClick={onClick}
              >
                {label}
              </TagButton>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
