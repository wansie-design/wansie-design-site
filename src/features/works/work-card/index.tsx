"use client";

import Image from "next/image";
import Link from "next/link";
import {
  cloneElement,
  type ComponentPropsWithRef,
  isValidElement,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";

import { cn, join } from "@/shared/design-system/lib/cn";
import { remToPx } from "@/shared/design-system/lib/utils";

import { TagLink } from "../tag-link";
import { TagDialog, type TagDialogProps } from "./tag-dialog";
import { useInnerWidth } from "./use-inner-width";
import { isNonEmptyArray } from "./utils";

// ----------------------------------------

function castArray<T>(value: T | T[]): T[] {
  return Array.isArray(value) ? value : [value];
}

interface TagContainerProps {
  children: ReactNode;
  dialogProps: Pick<
    TagDialogProps,
    | "dialogTitle"
    | "categoryTagLinks"
    | "keywordTagLinks"
    | "siteName"
    | "companyName"
  >;
}

// タグがコンテナに収まらない場合に、「...」を表示する
function TagContainer({ children, dialogProps }: TagContainerProps) {
  const childrenArray = castArray(children);
  const columnGap = "0.625rem"; // 10px
  const columnGapPx = remToPx(parseFloat(columnGap));

  const containerRef = useRef<HTMLDivElement>(null);
  const tagRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const ellipsisRef = useRef<HTMLButtonElement>(null);

  const [visibleTagCount, setVisibleTagCount] = useState(childrenArray.length);
  const [measured, setMeasured] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;

    const containerWidth = containerRef.current.offsetWidth;
    let usedWidth = 0;
    let count = 0;

    for (let i = 0; i < childrenArray.length; i++) {
      const tagEl = tagRefs.current[i];
      if (tagEl) {
        const tagWidth = tagEl.offsetWidth + columnGapPx;
        if (usedWidth + tagWidth > containerWidth) break;
        usedWidth += tagWidth;
        count++;
      }
    }

    if (count < childrenArray.length && ellipsisRef.current) {
      const ellipsisWidth = ellipsisRef.current.offsetWidth + columnGapPx;
      while (usedWidth + ellipsisWidth > containerWidth && count > 0) {
        count--;
        const tagEl = tagRefs.current[count];
        usedWidth -= tagEl?.offsetWidth || 0;
      }
    }

    setVisibleTagCount(count);
    setMeasured(true);
  }, [columnGapPx, childrenArray.length]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "invisible flex overflow-hidden whitespace-nowrap *:shrink-0",
        measured && "visible",
      )}
      style={{ columnGap }}
    >
      {childrenArray.slice(0, visibleTagCount).map((tag, index) =>
        isValidElement(tag)
          ? cloneElement(tag, {
              // @ts-expect-error 解決方法が分からないが一旦これで凌ぐ
              ref: (el: HTMLSpanElement) => (tagRefs.current[index] = el),
              key: index,
            })
          : null,
      )}
      <TagDialog
        triggerRef={ellipsisRef}
        {...dialogProps}
        triggerClassName={join(
          "invisible",
          visibleTagCount < childrenArray.length && "visible",
        )}
      />
    </div>
  );
}

// ----------------------------------------

export interface WorkCardProps
  extends Omit<ComponentPropsWithRef<"div">, "children"> {
  href: string;
  thumbnailSrc?: string;
  title: string;
  companyName: string;
  categoryTagLinks?: Array<{ label: string; href: string }>;
  keywordTagLinks?: Array<{ label: string; href: string }>;
  imageSizes?: string;
}

export function WorkCard(props: WorkCardProps) {
  const {
    href,
    thumbnailSrc,
    title,
    companyName,
    categoryTagLinks,
    keywordTagLinks,
    imageSizes,
    ...rest
  } = props;

  const innerWidth = useInnerWidth({ debounceTime: 100 });

  return (
    <div {...rest}>
      <Link href={href} className="group block overflow-hidden">
        <div className="relative aspect-[1.5] overflow-hidden">
          {thumbnailSrc ? (
            <Image
              className="block object-cover transition-transform duration-500 ease-out group-hover:transform-[scale(1.08)]"
              src={thumbnailSrc}
              alt={`${companyName}のサムネイル`}
              fill
              sizes={imageSizes}
            />
          ) : (
            <div
              className={join(
                "typography-body-lg border-gray-natural bg-gray-light flex h-full items-end justify-center border pb-6 indent-[0.1em]",
                "bg-[url('/icons/image.svg')] bg-size-[40%] bg-[50%_30%] bg-no-repeat",
              )}
            >
              サムネイル準備中
            </div>
          )}
        </div>
        <p className="group-hover:text-foreground/70 mt-5 leading-[1.4] font-bold tracking-[0.1em] transition-colors lg:text-lg">
          {title}
        </p>
        <p className="group-hover:text-foreground/70 mt-1.5 text-sm font-bold tracking-[0.1em] transition-colors">
          {companyName}
        </p>
      </Link>
      {/* HACK: TagContainerの内部実装でinnerWidthが変わる毎にタグ個数判定を再計算させたいが、 */}
      {/* 上手くいかないのでこちらで強制的に再レンダリングさせる */}
      <div
        className="border-t-foreground mt-5 flex flex-col gap-y-2 border-t pt-3 sm:pt-4"
        key={innerWidth}
      >
        {isNonEmptyArray(categoryTagLinks) && (
          <TagContainer
            dialogProps={{
              dialogTitle: "CATEGORY",
              siteName: title,
              companyName,
              categoryTagLinks,
            }}
          >
            {categoryTagLinks.map(({ href, label }, index) => (
              <TagLink as={Link} key={index} href={href} variant="category">
                {label}
              </TagLink>
            ))}
          </TagContainer>
        )}
        {isNonEmptyArray(keywordTagLinks) && (
          <TagContainer
            dialogProps={{
              dialogTitle: "KEYWORD",
              siteName: title,
              companyName,
              keywordTagLinks,
            }}
          >
            {keywordTagLinks.map(({ href, label }, index) => (
              <TagLink as={Link} key={index} href={href} variant="keyword">
                {label}
              </TagLink>
            ))}
          </TagContainer>
        )}
      </div>
    </div>
  );
}
