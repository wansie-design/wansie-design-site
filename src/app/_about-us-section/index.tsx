import { HeadingLv1 } from "../_ui/heading";
import { BrandMap } from "./brand-map";

export function AboutUsSection() {
  return (
    <section>
      <HeadingLv1 variant="bordered">About us</HeadingLv1>
      <div className="mt-10 flex flex-col items-center lg:mt-2.5 lg:flex-row lg:justify-between lg:gap-x-0">
        <BrandMap className="order-2 mt-10 w-full max-w-[560px] lg:mt-0 lg:shrink-0" />
        {/* スマホは「見出し → 図 → 説明文」の順。PCは、左に文章・右に図 */}
        <div className="contents lg:order-1 lg:block">
          <div className="m-rise order-1">
            <p className="text-center text-3xl leading-[1.35] font-medium tracking-[0.02em] sm:text-4xl lg:mt-0 lg:text-left lg:text-[2.75rem]">
              <span className="inline-block">ブランドの“らしさ”を</span>
              <span className="inline-block">届ける、</span>
              <br />
              ワンストップ支援。
            </p>
            <p className="mt-8 text-center lg:mt-10 lg:text-left">
              <span className="block text-xs font-bold tracking-[0.16em] uppercase">
                Fashion × Web × Branding
              </span>
              <span className="mt-2 block text-lg font-bold tracking-[0.04em] md:text-xl">
                <span className="inline-block">服づくりから運用まで、</span>
                <span className="inline-block">ブランドをひと続きに。</span>
              </span>
            </p>
          </div>
          <p className="typography-body-lg m-rise order-3 mt-10 lg:max-w-[640px] lg:pr-8">
            自社でアパレルブランドを運営する私たちが、あなたのブランドの“らしさ”を引き出し、共感されるかたちで発信するお手伝いをいたします。
            <span className="block h-4 sm:hidden" />
            服・ユニフォームの企画・生産（OEM）から、ロゴ、WEBサイト、SNS、公開後の運用までを一貫してサポート。想いを軸に、必要なツールと導線をワンストップで設計・制作することで、ブランドの世界観を叶えます。
          </p>
        </div>
      </div>
    </section>
  );
}
