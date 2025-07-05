export interface MockGetWorksRequest {
  limit?: number;
  category?: string;
  keyword?: string;
}

export interface MockGetWorksResponse {
  totalCount: number;
  contents: Array<{
    id: string;
    thumbnailSrc: string;
    title: string;
    companyName: string;
    category: { value: string; label: string };
    keywords: Array<{ value: string; label: string }>;
  }>;
}

export async function mockGetWorks(
  request: MockGetWorksRequest,
): Promise<MockGetWorksResponse> {
  const length = 40;

  const workRecords = Array.from({ length }).map<
    MockGetWorksResponse["contents"][number]
  >((_, i) => {
    return {
      id: `${i + 1}`,
      thumbnailSrc: "/images/example-website@2x.png",
      title: `XiT様リクルートサイト構築`,
      companyName: `XiT Inc. (${i + 1}/${length})`,
      category: {
        value: "branding",
        label: "BRANDING",
      },
      keywords: [
        { value: "uniform", label: "UNIFORM" },
        { value: "corporate", label: "CORPORATE" },
        { value: "recruit", label: "RECRUIT" },
      ],
    };
  });

  return {
    totalCount: length,
    contents: workRecords.slice(0, request.limit),
  };
}

export interface MockGetWorkResponse {
  id: string;
  thumbnailSrc: string;
  title: string;
  companyName: string;
  category: { value: string; label: string };
  keywords: Array<{ value: string; label: string }>;
}

export async function mockGetWork(
  workId: string,
): Promise<MockGetWorkResponse | undefined> {
  // error
  if (Math.random() < 0) {
    return;
  }

  return {
    id: workId,
    thumbnailSrc: "/images/example-website@2x.png",
    title: `XiT様リクルートサイト構築`,
    companyName: `XiT Inc.`,
    category: {
      value: "branding",
      label: "BRANDING",
    },
    keywords: [
      { value: "uniform", label: "UNIFORM" },
      { value: "corporate", label: "CORPORATE" },
      { value: "recruit", label: "RECRUIT" },
    ],
  };
}

export interface MockGetNewsArticlesRequest {
  limit?: number;
}

export async function mockGetNewsArticles(request: MockGetNewsArticlesRequest) {
  return [
    {
      id: "1",
      title: "サイトリニューアルしました",
      publishedAt: "2025-06-20T18:00:00Z",
    },
    {
      id: "2",
      title:
        "これはニュース記事の長いタイトルのサンプルです。2行で表示されるとどのようになるのかを確認できます。Lorem ipsum.",
      publishedAt: "2025-01-01T12:34:56Z",
    },
    {
      id: "3",
      title: "あのイーハトーヴォのすきとおった風",
      publishedAt: "2024-12-20T06:30:00Z",
    },
    {
      id: "4",
      title: "Lorem ipsum dolor sit amet.",
      publishedAt: "2024-05-20T06:30:00Z",
    },
    {
      id: "5",
      title: "FOO BAR BUZ",
      publishedAt: "2024-05-20T06:30:00Z",
    },
  ].slice(0, request.limit);
}

export interface MockSendContactRequest {
  organizationName: string;
  fullName: string;
  email: string;
  tel: string;
  subject: "website" | "renewal" | "partner" | "other";
  description: string;
}

// eslint-disable-next-line unused-imports/no-unused-vars
export async function mockSendContact(request: MockSendContactRequest) {
  // Delay: 600ms
  await new Promise((resolve) => setTimeout(resolve, 600));

  return {
    success: true,
  };
}
