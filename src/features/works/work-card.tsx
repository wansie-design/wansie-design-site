import Image from "next/image";
import Link from "next/link";
import { type ComponentPropsWithRef, type ReactNode } from "react";

import { TagLink } from "./tag-link";

function isNonEmptyArray<T>(array: T[] | undefined): array is [T, ...T[]] {
  return !!array && array.length > 0;
}

function TagContainer({ children }: { children: ReactNode }) {
  return <div className="flex flex-wrap gap-x-2.5 gap-y-1.5">{children}</div>;
}

export interface WorkCardProps
  extends Omit<ComponentPropsWithRef<"div">, "children"> {
  href: string;
  thumbnailSrc: string;
  title: string;
  companyName: string;
  categoryTagLinks?: Array<{ label: string; href: string }>;
  keywordTagLinks: Array<{ label: string; href: string }>;
}

export function WorkCard(props: WorkCardProps) {
  const {
    href,
    thumbnailSrc,
    title,
    companyName,
    categoryTagLinks,
    keywordTagLinks,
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
        <p className="mt-5 font-bold tracking-[0.1em] lg:text-lg">{title}</p>
        <p className="mt-1 text-sm font-bold tracking-[0.1em]">{companyName}</p>
      </Link>
      <div className="border-t-foreground mt-5 flex flex-col gap-y-2 border-t pt-3 sm:pt-4">
        {isNonEmptyArray(categoryTagLinks) && (
          <TagContainer>
            {categoryTagLinks.map(({ href, label }, index) => (
              <TagLink key={index} href={href} variant="category">
                {label}
              </TagLink>
            ))}
          </TagContainer>
        )}
        {isNonEmptyArray(keywordTagLinks) && (
          <TagContainer>
            {keywordTagLinks.map(({ href, label }, index) => (
              <TagLink key={index} href={href} variant="keyword">
                {label}
              </TagLink>
            ))}
          </TagContainer>
        )}
      </div>
    </div>
  );
}
