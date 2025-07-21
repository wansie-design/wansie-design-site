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
    categories: Array<{ value: string; label: string }>;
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
      title: `XiT様リクルートサイト構築${(i + 1) % 2 === 0 ? "、長いタイトル長いタイトル長いタイトル" : ""}`,
      companyName: `XiT Inc. ${i + 1}/${length}`,
      categories: [
        {
          value: "branding",
          label: "BRANDING",
        },
      ],
      keywords: [
        { value: "uniform", label: "UNIFORM" },
        { value: "corporate", label: "CORPORATE" },
        { value: "recruit", label: "RECRUIT" },
        { value: "logo", label: "LOGO" },
        { value: "seo", label: "SEO" },
      ].slice(0, (i + 1) % 2 === 0 ? 5 : 3),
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
  overview: string;
  description: string;
  categories: Array<{ value: string; label: string }>;
  keywords: Array<{ value: string; label: string }>;
  credit: {
    client: string;
    producer: string;
    artDirector: string;
    designer: string;
    engineer: string;
  };
  relatedWorks: Array<{
    id: string;
    thumbnailSrc: string;
    title: string;
    companyName: string;
    categories: Array<{ value: string; label: string }>;
    keywords: Array<{ value: string; label: string }>;
  }>;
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
    overview: "説明やこだわりの見出し",
    description: `これはChatGPTに書かせた架空の説明文です。採用活動に課題を抱えていたクライアントのために、企業の理念や働く魅力がしっかりと伝わるリクルートサイトを構築しました。\n\nデザイン面では、若年層をターゲットに、親しみやすく洗練されたビジュアル設計を追求。インタビューや写真撮影にも立ち会い、リアルな社員の声を反映しました。\n\nエンジニアリング面では、CMS導入により情報更新を効率化し、表示速度やスマートフォン対応にも細心の注意を払いました。\n\nチームが一体となって改善を重ねたことで、高いユーザー満足度と運用性を両立したサイトに仕上がりました。`,
    categories: [
      { value: "branding", label: "BRANDING" },
      { value: "online-commerce", label: "ONLINE COMMERCE" },
      { value: "web-communication", label: "WEB COMMUNICATION" },
    ],
    keywords: [
      { value: "uniform", label: "UNIFORM" },
      { value: "recruit", label: "RECRUIT" },
    ],
    credit: {
      client: "Yamada Taro",
      producer: "Tanaka Hanako",
      artDirector: "Shohey Ohtani",
      designer: "Tanaka Jiro",
      engineer: "Tanaka Saburo",
    },
    relatedWorks: [
      {
        id: `${workId}1`,
        thumbnailSrc: "/images/example-website@2x.png",
        title: `XiT様リクルートサイト構築`,
        companyName: `XiT Inc.`,
        categories: [{ value: "branding", label: "BRANDING" }],
        keywords: [
          { value: "uniform", label: "UNIFORM" },
          { value: "corporate", label: "CORPORATE" },
          { value: "recruit", label: "RECRUIT" },
        ],
      },
      {
        id: `${workId}2`,
        thumbnailSrc: "/images/example-website@2x.png",
        title: `XiT様リクルートサイト構築`,
        companyName: `XiT Inc.`,
        categories: [{ value: "branding", label: "BRANDING" }],
        keywords: [
          { value: "uniform", label: "UNIFORM" },
          { value: "corporate", label: "CORPORATE" },
          { value: "recruit", label: "RECRUIT" },
        ],
      },
      {
        id: `${workId}3`,
        thumbnailSrc: "/images/example-website@2x.png",
        title: `XiT様リクルートサイト構築`,
        companyName: `XiT Inc.`,
        categories: [{ value: "branding", label: "BRANDING" }],
        keywords: [
          { value: "uniform", label: "UNIFORM" },
          { value: "corporate", label: "CORPORATE" },
          { value: "recruit", label: "RECRUIT" },
        ],
      },
    ],
  };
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
