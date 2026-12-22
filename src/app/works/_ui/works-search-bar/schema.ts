import z from "zod/v4";

import { type Category } from "@/api-client/models/category";
import { type Keyword } from "@/api-client/models/keyword";

export function createCategoryOptions(categories: Category[]) {
  return [
    { value: "all", label: "ALL" },
    ...categories.map((category) => ({
      value: category.id,
      label: category.name,
    })),
  ];
}

export function createKeywordOptions(keywords: Keyword[]) {
  return keywords.map((keyword) => ({
    value: keyword.id,
    label: keyword.name,
  }));
}

export interface WorksSearchBarSchemaInputs {
  categories: Category[];
  keywords: Keyword[];
}

export function createWorksSearchBarSchema({
  categories,
  keywords,
}: WorksSearchBarSchemaInputs) {
  const categoryOptions = createCategoryOptions(categories);
  const keywordOptions = createKeywordOptions(keywords);

  return z.object({
    category: z.enum(categoryOptions.map((option) => option.value)).optional(),
    keyword: z.enum(keywordOptions.map((option) => option.value)).optional(),
  });
}

export type WorksSearchBarValues = z.infer<
  ReturnType<typeof createWorksSearchBarSchema>
>;
