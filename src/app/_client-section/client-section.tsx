import { HeadingLv1 } from "../_ui/heading";

const clients = [
  { src: "/images/company-gifs/sg.gif", alt: "STAGE GROUP" },
  { src: "/images/company-gifs/hoshino.gif", alt: "星野リゾート" },
  { src: "/images/company-gifs/inoac.gif", alt: "INOAC" },
  { src: "/images/company-gifs/sony.gif", alt: "SONY" },
  { src: "/images/company-gifs/shogakukan.gif", alt: "小学館" },
  { src: "/images/company-gifs/irobot.gif", alt: "iRobot" },
  { src: "/images/company-gifs/seiloo.gif", alt: "セイルー" },
  { src: "/images/company-gifs/unic.gif", alt: "UNIC" },
] as const;

export function ClientSection({ className }: { className?: string }) {
  return (
    <section className={className}>
      <HeadingLv1 variant="normal" className="text-center indent-[0.04em]">
        CLIENT
      </HeadingLv1>
      <div className="mt-5 grid grid-cols-4 gap-x-5 lg:grid-cols-8">
        {clients.map((client) => (
          <div key={client.src}>
            {/* GIFにImageは使えない */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={client.src}
              alt={client.alt}
              className="block object-contain"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
