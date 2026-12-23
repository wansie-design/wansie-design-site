import { type ComponentPropsWithRef } from "react";

import { cn } from "@/shared/design-system/lib/cn";
import { MagneticButton } from "@/shared/motion/magnetic-button";

import { BringPowerToYourBrandsLogo } from "./bring-power-to-your-brands-logo";

export function ContactBanner({
  className,
  ...rest
}: Omit<ComponentPropsWithRef<"div">, "children">) {
  return (
    <div
      data-dark
      className={cn(
        "m-rise bg-foreground p-6 text-white md:p-12 lg:grid lg:grid-cols-12 lg:gap-x-6 lg:p-16",
        className,
      )}
      {...rest}
    >
      <p className="flex items-baseline gap-x-3 text-xs tracking-[0.12em] uppercase lg:col-span-12">
        <span className="text-white/60">Contact</span>
      </p>
      <div className="mt-8 lg:col-span-6 lg:mt-14">
        <BringPowerToYourBrandsLogo className="h-auto w-full max-w-[40rem]" />
      </div>
      <div className="mt-10 lg:col-span-5 lg:col-start-8 lg:mt-14 lg:flex lg:items-end">
        <div>
          <p className="tracking-[0.04em]">
            <span className="inline-block">ブランドやサービスを発信する、</span>
            <span className="inline-block">全ての方へ。</span>
            <br />
            まずはお気軽にご相談ください。
          </p>
          {/* 条件を、罫線で区切った2行に整理（文言はそのまま） */}
          <div className="mt-8 border-t border-t-white/25 text-sm font-bold tracking-[0.04em]">
            <p className="border-b border-b-white/25 py-4">
              ブランド構築・WEBサイト制作
            </p>
            <p className="border-b border-b-white/25 py-4 tabular-nums">
              費用：50万〜 / 1ヶ月〜6ヶ月
            </p>
            <p className="border-b border-b-white/25 py-4">
              公開後の更新・運用もご相談ください
            </p>
          </div>
          <MagneticButton
            href="/contact"
            className="mt-10"
            widthClassName="w-full sm:w-[360px]"
            tone="dark"
          >
            ご相談・問い合わせ
          </MagneticButton>
        </div>
      </div>
    </div>
  );
}
