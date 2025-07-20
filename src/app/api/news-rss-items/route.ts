import { NextResponse } from "next/server";

import { handleError } from "@/api-client/endpoints/_common";
import { getNewsRSSItems } from "@/api-client/endpoints/news";

export async function GET() {
  try {
    const newsRSSItems = await getNewsRSSItems();

    return NextResponse.json(newsRSSItems, {
      headers: {
        // キャッシュ無効化
        "Cache-Control": "no-store",
        Pragma: "no-cache",
        Expires: "0",
      },
    });
  } catch (error) {
    handleError(error);
    return new NextResponse("Failed to fetch or parse RSS", { status: 500 });
  }
}
