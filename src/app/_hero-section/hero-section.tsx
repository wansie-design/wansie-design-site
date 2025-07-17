import { Container } from "@/shared/design-system/container";
import { join } from "@/shared/design-system/lib/cn";

import { BringPowerToYourBrandsLogo } from "./bring-power-to-your-brands-logo";

export function HeroSection() {
  return (
    <div
      className={join(
        "relative flex items-center",
        "bg-cover bg-center bg-no-repeat",
        "h-[calc(100svh_-_var(--height-header))] bg-[url(/images/main-visual-sp@2x.png)]",
        "sm:aspect-[2480/1120] sm:h-auto sm:w-full sm:bg-[url(/images/main-visual@2x.png)]",
      )}
    >
      <Container>
        <div className="mr-auto ml-auto space-y-4 sm:w-fit sm:space-y-6 lg:mr-0">
          <BringPowerToYourBrandsLogo />
          <p className="text-center text-xl tracking-[0.1em] text-white sm:ml-14 sm:bg-[#111] sm:px-3 sm:py-1.5 sm:text-left sm:text-lg md:text-xl">
            ブランドの“らしさ”を届ける、
            <br className="sm:hidden" />
            ワンストップ支援。
          </p>
        </div>
      </Container>
    </div>
  );
}
