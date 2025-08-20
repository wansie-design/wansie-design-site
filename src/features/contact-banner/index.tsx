import Image from "next/image";
import Link from "next/link";
import { type ComponentPropsWithRef } from "react";

import { Button } from "@/shared/design-system/button";
import { cn } from "@/shared/design-system/lib/cn";
import { createImgSizes } from "@/shared/design-system/lib/create-img-sizes";

import { BringPowerToYourBrandsLogo } from "./bring-power-to-your-brands-logo";

export function ContactBanner({
  className,
  ...rest
}: Omit<ComponentPropsWithRef<"div">, "children">) {
  return (
    <div
      className={cn(
        "bg-[#DAD9CD] lg:flex lg:max-w-[1080px] lg:flex-row lg:items-center lg:gap-x-16 lg:py-7 lg:pr-20 lg:pl-7",
        className,
      )}
      {...rest}
    >
      <div className="relative mx-auto aspect-[1.15] w-full lg:mx-0 lg:max-w-[524px]">
        <Image
          className="block w-full object-cover"
          src="/images/contact-banner-eyecatch@2x.png"
          alt=""
          fill
          sizes={createImgSizes({
            minWidthSizes: {
              "64rem": "50vw", // width >= theme(--breakpoint-lg)
              "48rem": "100vw", // width >= theme(--breakpoint-md)
            },
            fallback: "100vw",
          })}
        />
      </div>
      <div className="mx-auto mt-6 w-fit px-4 pb-6 text-center lg:px-0 lg:pb-0 lg:text-left">
        <BringPowerToYourBrandsLogo className="h-auto w-full" />
        <p className="mt-5 indent-[0.04em] tracking-[0.04em] lg:indent-0">
          ブランドやサービスを発信する、 全ての方へ。
          <br />
          まずはお気軽にご相談ください。
        </p>
        <p className="mt-5 indent-[0.04em] font-bold tracking-[0.04em] lg:indent-0">
          ブランド構築・WEBサイト制作 <br />
          費用：50万〜 / 1ヶ月〜6ヶ月
        </p>
        {/* HubSpot疎通確認用の暫定ページに飛ばす */}
        {/* https://github.com/wansie-design/wansie-design-site/issues/233#issue-3322542093 */}
        {/* TODO: あとで "/contact" に戻す */}
        <Button as={Link} href="/contact-test" className="mt-10 w-[280px]">
          ご相談・問い合わせ
        </Button>
      </div>
    </div>
  );
}
