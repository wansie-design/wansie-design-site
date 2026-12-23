// 本文（microCMS のHTML）を、見出し(h2)ごとの区切りに分ける。
// 区切りの最後が画像のときは、その画像を取り出して、横いっぱいに表示する。
const H2 = /<h2[^>]*>([\s\S]*?)<\/h2>/;
const LAST_IMAGE =
  /(?:<figure[^>]*>(?:(?!<figure)[\s\S])*?<\/figure>|<p>\s*<img[^>]*>\s*<\/p>|<img[^>]*>)\s*$/;

export function splitBody(body: string) {
  const [lead = "", ...rest] = body.split(new RegExp(H2, "g"));
  const sections = [];

  for (let i = 0; i < rest.length; i += 2) {
    const html = rest[i + 1] ?? "";
    const image = html.match(LAST_IMAGE)?.[0];
    const text = image ? html.slice(0, -image.length) : html;
    // 画像だけの区切りは、そのまま本文に置く
    const wide = image?.includes("<img") && text.trim() ? image : undefined;

    sections.push({ title: rest[i], html: wide ? text : html, wide });
  }

  return { lead, sections };
}
