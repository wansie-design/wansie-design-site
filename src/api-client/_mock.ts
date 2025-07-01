export interface MockGetWorksRequest {
  limit: number;
  category: string;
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

  const workRecords = Array.from({ length }).map((_, i) => {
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
