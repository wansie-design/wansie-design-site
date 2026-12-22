import Image from "next/image";
import { type ComponentPropsWithRef } from "react";

import { cn } from "@/shared/design-system/lib/cn";
import { createImgSizes } from "@/shared/design-system/lib/create-img-sizes";
import { MagneticButton } from "@/shared/motion/magnetic-button";

import { BringPowerToYourBrandsLogo } from "./bring-power-to-your-brands-logo";

export function ContactBanner({
  className,
  ...rest
}: Omit<ComponentPropsWithRef<"div">, "children">) {
  return (
    <div
      className={cn(
        "m-rise m-plus border-t-foreground border-t pt-4 lg:grid lg:grid-cols-12 lg:gap-x-6",
        className,
      )}
      {...rest}
    >
      <p className="flex items-baseline gap-x-3 text-xs tracking-[0.12em] uppercase lg:col-span-12">
        <span className="text-foreground/60">Contact</span>
      </p>
      <div className="relative mt-8 aspect-[1.15] w-full overflow-hidden lg:col-span-5 lg:mt-12">
        <Image
          className="m-zoom block w-full object-cover"
          src="/images/contact-banner-eyecatch@2x.png"
          alt=""
          fill
          sizes={createImgSizes({
            minWidthSizes: {
              "64rem": "42vw", // width >= theme(--breakpoint-lg)
              "48rem": "100vw", // width >= theme(--breakpoint-md)
            },
            fallback: "100vw",
          })}
        />
      </div>
      <div className="mt-10 lg:col-span-6 lg:col-start-7 lg:mt-12 lg:flex lg:flex-col lg:justify-between">
        <BringPowerToYourBrandsLogo className="h-auto w-full max-w-[34rem]" />
        <div className="mt-8 lg:mt-12">
          <p className="tracking-[0.04em]">
            ブランドやサービスを発信する、 全ての方へ。
            <br />
            まずはお気軽にご相談ください。
          </p>
          {/* 条件を、罫線で区切った2行に整理（文言はそのまま） */}
          <div className="border-t-foreground/20 mt-8 border-t text-sm font-bold tracking-[0.04em]">
            <p className="border-b-foreground/20 border-b py-4">
              ブランド構築・WEBサイト制作
            </p>
            <p className="border-b-foreground/20 border-b py-4 tabular-nums">
              費用：50万〜 / 1ヶ月〜6ヶ月
            </p>
          </div>
          <MagneticButton
            href="/contact"
            className="mt-10"
            widthClassName="w-full sm:w-[320px]"
          >
            ご相談・問い合わせ
          </MagneticButton>
        </div>
      </div>
    </div>
  );
}
