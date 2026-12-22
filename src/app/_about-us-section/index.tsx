import { HeadingLv1 } from "../_ui/heading";
import { BrandMap } from "./brand-map";

export function AboutUsSection() {
  return (
    <section>
      <HeadingLv1 variant="bordered">About us</HeadingLv1>
      <div className="mt-10 flex flex-col items-center lg:mt-2.5 lg:flex-row lg:justify-between lg:gap-x-0">
        <BrandMap
          aria-hidden="true"
          className="w-full max-w-[560px] lg:order-2 lg:shrink-0"
        />
        <div className="m-rise lg:order-1">
          <p className="mt-7 text-center text-3xl leading-[1.35] font-medium tracking-[0.02em] sm:text-4xl lg:mt-0 lg:text-left lg:text-[2.75rem]">
            ブランドの“らしさ”を届ける、
            <br />
            ワンストップ支援。
          </p>
          <p className="typography-body-lg mt-7 lg:mt-10 lg:max-w-[640px] lg:pr-8">
            あなたのブランドの“らしさ”を引き出し、共感されるかたちで発信するお手伝いをいたします。
            <span className="block h-4 sm:hidden" />
            ロゴやWEBサイト、SNS運用までを一貫してサポート。想いを軸に、必要なツールと導線をワンストップで設計・制作することで、ブランドの世界観を叶えます。
          </p>
        </div>
      </div>
    </section>
  );
}
