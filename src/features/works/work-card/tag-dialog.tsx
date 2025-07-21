import * as Dialog from "@radix-ui/react-dialog";
import { Ellipsis } from "lucide-react";
import { type RefObject } from "react";

import { CloseIcon } from "@/assets/close-icon";
import { HideScrollbarOnTouchable } from "@/shared/design-system/hide-scrollbar-on-touchable";
import { cn, join } from "@/shared/design-system/lib/cn";

import { TagLink } from "../tag-link";
import { isNonEmptyArray } from "./utils";

export interface TagDialogProps {
  triggerRef?: RefObject<HTMLButtonElement | null>;
  triggerClassName?: string;
  dialogTitle: string;
  siteName: string;
  companyName: string;
  categoryTagLinks?: Array<{ label: string; href: string }>;
  keywordTagLinks?: Array<{ label: string; href: string }>;
}

export function TagDialog({
  triggerRef,
  triggerClassName,
  dialogTitle,
  siteName,
  companyName,
  categoryTagLinks,
  keywordTagLinks,
}: TagDialogProps) {
  return (
    <Dialog.Root>
      <Dialog.Trigger
        className={cn(
          "hover:bg-gray-light active:bg-gray-light h-6 cursor-pointer rounded-full px-1.5",
          triggerClassName,
        )}
        aria-label="もっと見る"
        ref={triggerRef}
      >
        <Ellipsis
          className="pointer-events-none"
          aria-hidden="true"
          color="var(--color-gray-darkest)"
        />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="data-[state=open]:animate-fade-in data-[state=closed]:animate-fade-out fixed inset-0 z-40 bg-black/50" />
        <Dialog.Content
          aria-describedby={undefined}
          className={join(
            "data-[state=open]:animate-fade-in data-[state=closed]:animate-fade-out",
            "data-[state=open]:animate-zoom-in-95 data-[state=closed]:animate-zoom-out-95",
            "fixed top-[50%] left-[50%] z-(--z-dialog-content) w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%]",
            "space-y-5 rounded-lg bg-white px-7 pt-4 pb-6 sm:w-auto",
          )}
        >
          <div className="flex justify-between">
            <Dialog.Title
              className="block text-2xl font-bold"
              aria-label="すべてのKEYWORD"
            >
              {dialogTitle}
            </Dialog.Title>
            <Dialog.Close
              className="inline-flex size-10 translate-x-1.5 cursor-pointer items-center justify-center text-xl transition-colors"
              aria-label="閉じる"
            >
              <CloseIcon className="[&>path]:fill-foreground" />
            </Dialog.Close>
          </div>

          <div className="space-y-2">
            <div className="typography-body-md">{siteName}</div>
            <div className="typography-body-sm">{companyName}</div>
          </div>

          <div>
            {isNonEmptyArray(categoryTagLinks) && (
              <HideScrollbarOnTouchable className="-mx-4 space-x-2.5 overflow-x-auto px-4 whitespace-nowrap sm:-mx-7 sm:px-7">
                {categoryTagLinks.map(({ href, label }, index) => (
                  <TagLink
                    // 元のフォーカスに戻らないようにしたいので、Linkではなくハードナビゲーションで遷移させる
                    // TODO: ソフトナビゲーションでできないか検討
                    key={index}
                    href={href}
                    variant="category"
                  >
                    {label}
                  </TagLink>
                ))}
              </HideScrollbarOnTouchable>
            )}

            {isNonEmptyArray(keywordTagLinks) && (
              <div className="flex flex-wrap gap-x-2 gap-y-2">
                {keywordTagLinks.map(({ href, label }, index) => (
                  <TagLink
                    // 元のフォーカスに戻らないようにしたいので、Linkではなくハードナビゲーションで遷移させる
                    // TODO: ソフトナビゲーションでできないか検討
                    key={index}
                    href={href}
                    variant="keyword"
                  >
                    {label}
                  </TagLink>
                ))}
              </div>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
