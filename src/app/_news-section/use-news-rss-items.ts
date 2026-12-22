import { useEffect, useState } from "react";

import { type NewsRSSItem } from "./top-news-list-view";

let cachedData: NewsRSSItem[] | undefined = undefined;

export function useNewsRSSItems() {
  const [data, setData] = useState<NewsRSSItem[] | undefined>(cachedData);
  const [error, setError] = useState<Error | undefined>(undefined);

  useEffect(() => {
    if (cachedData) return;

    let ignore = false;

    const getData = async () => {
      try {
        // CORSエラーを回避するため、Route Handler経由でフェッチする
        const res = await fetch("/api/news-rss-items");
        const data = await res.json();
        if (!ignore) {
          setData(data);
          cachedData = data;
        }
      } catch (error) {
        if (!ignore) {
          if (error instanceof Error) {
            setError(error);
          } else {
            throw error;
          }
        }
      }
    };

    getData();

    return () => {
      ignore = true;
    };
  }, []);

  return { data, error };
}
