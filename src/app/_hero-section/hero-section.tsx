import { Container } from "@/shared/design-system/container";
import { join } from "@/shared/design-system/lib/cn";

import { BringPowerToYourBrandsLogo } from "./bring-power-to-your-brands-logo";
import styles from "./hero-section.module.css";

export function HeroSection() {
  return (
    <div
      className={join(
        "relative flex items-center",
        "bg-cover bg-center bg-no-repeat",
        "h-[calc(100svh_-_var(--height-header))]",
        "sm:aspect-[2480/1120] sm:h-auto sm:w-full",
        styles.bgImage,
      )}
    >
      <Container>
        <div className="mr-auto ml-auto space-y-4 sm:w-fit sm:space-y-6 lg:mr-0">
          <BringPowerToYourBrandsLogo />
          <div className="space-y-1.5 text-center indent-[0.1em] tracking-[0.1em] text-white *:inline-block *:bg-[#111] *:px-4 *:py-1 sm:hidden">
            <p>
              ブランドの“らしさ”を届ける<span className="palt">、</span>
            </p>
            <br />
            <p>
              ワンストップ支援<span className="palt">。</span>
            </p>
          </div>

          <p className="ml-14 hidden bg-[#111] px-3 py-1.5 text-left text-lg tracking-[0.1em] text-white sm:block md:text-xl">
            ブランドの“らしさ”を届ける、ワンストップ支援
            <span className="palt">。</span>
          </p>
        </div>
      </Container>
    </div>
  );
}
