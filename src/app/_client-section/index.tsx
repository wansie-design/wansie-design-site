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

// 取引先：リンク先がないので、ホバーなどの動きは付けない。幅も控えめにして、静かに並べるだけ。
export function ClientSection() {
  return (
    <section>
      <HeadingLv1 variant="bordered">Client</HeadingLv1>
      <ul className="m-rise mt-8 grid grid-cols-4 gap-x-6 gap-y-5 md:ml-auto md:max-w-[44rem]">
        {clients.map((client) => (
          <li key={client.src}>
            {/* GIFにImageは使えない */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={client.src}
              alt={client.alt}
              className="block w-full object-contain opacity-70 grayscale"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
