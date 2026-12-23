import Link from "next/link";

import { HeadingLv1 } from "../_ui/heading";

const SUPPORTS = [
  {
    title: "STUDIOの更新",
    text: "文章や写真の差し替え、ページの追加まで。他社で作ったサイトもご相談ください。",
  },
  {
    title: "ECの運用",
    text: "商品登録、特集ページ、バナーの制作など、売り場づくりを続けてお手伝いします。",
  },
  {
    title: "CMSの追加・更新",
    text: "お知らせや実績を自分で更新できる仕組みづくりと、その後の更新を支えます。",
  },
];

// 公開後の運用サポート
export function SupportSection() {
  return (
    <section>
      <HeadingLv1 variant="bordered">Support</HeadingLv1>
      <p className="typography-body-lg mt-8 md:mt-14">
        つくって終わりにせず、公開後の更新と運用もお手伝いします。
      </p>
      <ul className="mt-8 grid gap-y-8 md:mt-12 md:grid-cols-3 md:gap-x-6">
        {SUPPORTS.map(({ title, text }, i) => (
          <li key={title} className="m-rise border-t-foreground border-t pt-4">
            <span className="text-xs font-bold tracking-[0.12em]">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-3 text-xl font-bold md:text-2xl">{title}</h3>
            <p className="typography-body-md mt-3">{text}</p>
          </li>
        ))}
      </ul>
      <Link
        href="/contact"
        className="border-b-foreground mt-10 inline-flex items-center gap-x-2 border-b pb-0.5 text-sm font-bold"
      >
        運用について相談する
        <span aria-hidden>→</span>
      </Link>
    </section>
  );
}
