function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

export const mockNewsArticles = [
  {
    id: generateId(),
    title: "サイトリニューアルしました",
    publishedAt: "2025-06-20T18:00:00Z",
  },
  {
    id: generateId(),
    title:
      "これはニュース記事の長いタイトルのサンプルです。2行で表示されるとどのようになるのかを確認できます。Lorem ipsum.",
    publishedAt: "2025-01-01T12:34:56Z",
  },
  {
    id: generateId(),
    title: "あのイーハトーヴォのすきとおった風",
    publishedAt: "2024-12-20T06:30:00Z",
  },
  {
    id: generateId(),
    title: "Lorem ipsum dolor sit amet.",
    publishedAt: "2024-05-20T06:30:00Z",
  },
];
