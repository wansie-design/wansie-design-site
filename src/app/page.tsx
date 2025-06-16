import { Container } from "@/shared/design-system/container";
import { cn } from "@/shared/design-system/lib/cn";

import { HeadingLv1 } from "./feature/top-page/ui/heading";

const mockContentLayout = (n: number, className?: string) => (
  <div className={cn("flex flex-col gap-y-1", className)}>
    {Array.from({ length: n }).map((_, i) => {
      const num = i + 1;

      return (
        <div
          key={i}
          className="flex h-12 items-center justify-center bg-gray-300 text-gray-600"
        >
          Dummy content ({num} / {n})
        </div>
      );
    })}
  </div>
);

export default function Home() {
  return (
    <>
      <div className="flex h-[400px] items-center justify-center bg-gray-300 text-gray-600 md:h-[560px]">
        ヒーローヘッダーが入ります
      </div>
      <Container className="py-10">
        <HeadingLv1 bordered>ABOUT US</HeadingLv1>
        {mockContentLayout(5, cn("mt-12"))}
        <HeadingLv1 className="mt-32" bordered>
          WORKS
        </HeadingLv1>
        {mockContentLayout(5, cn("mt-12"))}
        <HeadingLv1 className="mt-48" id="service-menu" bordered>
          SERVICE MENU
        </HeadingLv1>
        {mockContentLayout(5, cn("mt-14"))}
        <HeadingLv1 className="mt-28 text-center indent-[0.04em]">
          CLIENT
        </HeadingLv1>
        {mockContentLayout(5, cn("mt-5"))}
        <div className="mt-36 flex justify-between">
          <HeadingLv1 id="news">NEWS</HeadingLv1>
          {mockContentLayout(15, "w-[740px]")}
        </div>
      </Container>
    </>
  );
}
