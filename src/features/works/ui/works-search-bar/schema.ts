import z from "zod/v4";

export const categoryOptions = [
  { value: "all", label: "ALL" },
  { value: "branding", label: "BRANDING" },
  { value: "online-commerce", label: "ONLINE COMMERCE" },
  { value: "web-communication", label: "WEB COMMUNICATION" },
  { value: "service-menu", label: "SERVICE MENU" },
  // 大量のタグはこれを有効にして確認する
  // ...Array.from({ length: 20 }).map((_, i) => ({
  //   value: `${i}`,
  //   label: `EXAMPLE ${i}`,
  // })),
] as const satisfies Array<{ value: string; label: string }>;

export const keywordOptions = [
  { value: "uniform", label: "UNIFORM" },
  { value: "logo", label: "LOGO" },
  { value: "corporate", label: "CORPORATE" },
  { value: "seo", label: "SEO" },
  { value: "cms", label: "CMS" },
  { value: "recruit", label: "RECRUIT" },
] as const satisfies Array<{ value: string; label: string }>;

export const worksSearchBarSchema = z.object({
  category: z.enum(categoryOptions.map((option) => option.value)).optional(),
  keyword: z.enum(keywordOptions.map((option) => option.value)).optional(),
});

export type WorksSearchBarValues = z.infer<typeof worksSearchBarSchema>;
