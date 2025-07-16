import { Container } from "@/shared/design-system/container";
import { join } from "@/shared/design-system/lib/cn";

import { BringPowerToYourBrandsLogo } from "./bring-power-to-your-brands-logo";

export function HeroSection() {
  return (
    <div
      className={join(
        "relative flex h-[calc(100svh_-_var(--height-header))] items-center sm:h-[560px]",
        "bg-cover bg-center bg-no-repeat",
        "bg-[url(/images/main-visual-sp@2x.png)] sm:bg-[url(/images/main-visual@2x.png)]",
      )}
    >
      <Container>
        <div className="mr-auto ml-auto space-y-4 sm:w-fit sm:space-y-6 lg:mr-0">
          <BringPowerToYourBrandsLogo />
          <p className="text-center text-xl tracking-[0.1em] text-white sm:pl-14 sm:text-left">
            ブランドの“らしさ”を届ける、
            <br className="sm:hidden" />
            ワンストップ支援。
          </p>
        </div>
      </Container>
    </div>
  );
}
