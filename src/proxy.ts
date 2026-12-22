import { type NextRequest, NextResponse } from "next/server";

// 開発サイト（確認用）専用の入口。
// 環境変数 BASIC_AUTH_USER / BASIC_AUTH_PASSWORD が「両方」設定されているときだけ、
//   ・Basic認証をかける
//   ・検索結果に出さない指定（noindex）を付ける
// 本番では環境変数を設定しない → 何もせず素通し（動作は今までと変わらない）。
export function proxy(request: NextRequest) {
  const user = process.env.BASIC_AUTH_USER;
  const password = process.env.BASIC_AUTH_PASSWORD;
  if (!user || !password) return NextResponse.next();

  const header = request.headers.get("authorization");
  if (header?.startsWith("Basic ")) {
    try {
      const [u, ...rest] = atob(header.slice(6)).split(":");
      if (u === user && rest.join(":") === password) {
        const res = NextResponse.next();
        res.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
        return res;
      }
    } catch {
      // 形式が不正なときは、下で認証を求める
    }
  }

  return new NextResponse("Authentication required", {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="WANSIE DESIGN dev", charset="UTF-8"',
      "X-Robots-Tag": "noindex, nofollow, noarchive",
      "Cache-Control": "no-store",
    },
  });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
