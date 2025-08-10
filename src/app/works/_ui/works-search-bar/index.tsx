"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { type Category } from "@/api-client/models/category";
import { type Keyword } from "@/api-client/models/keyword";
import { scrollIntoViewIfInvisible } from "@/app/works/_ui/works-search-bar/scroll-into-view-if-invisible";
import { WorkTagGroupsAlign } from "@/features/works/work-tag-groups-align";
import { Container } from "@/shared/design-system/container";
import { cn } from "@/shared/design-system/lib/cn";
import { getCSSVariable, remToPx } from "@/shared/design-system/lib/utils";

import { useReplaceWithQuery } from "../use-replace-with-query";
import {
  createCategoryOptions,
  createKeywordOptions,
  type WorksSearchBarValues,
} from "./schema";
import { WorkTagToggle } from "./work-tag-toggle";
import { WorkTagToggleGroup } from "./work-tag-toggle-group";

export interface WorksSearchBarProps {
  className?: string;
  categories: Category[];
  keywords: Keyword[];
  defaultValues: WorksSearchBarValues;
}

export function WorksSearchBar({
  className,
  categories,
  keywords,
  defaultValues,
}: WorksSearchBarProps) {
  const searchParams = useSearchParams();
  const replaceWithQuery = useReplaceWithQuery();

  const [values, setValues] = useState<WorksSearchBarValues>(defaultValues);

  useEffect(() => {
    setValues(defaultValues);
  }, [defaultValues]);

  const handleCategoryTagClick = (value: string) => {
    replaceWithQuery({
      category: value,
      keyword: searchParams.get("keyword"),
    });
  };

  const handleKeywordTagClick = (value: string) => {
    replaceWithQuery({
      category: searchParams.get("category"),
      keyword: value,
    });
  };

  // クエリで選択されたカテゴリタグが見えていなければ、
  // それが見える位置までスクロールする
  const categoryTagGridRef = useRef<HTMLDivElement | null>(null);
  const categoryTagRefs = useRef<Array<HTMLButtonElement | null>>([]);
  useEffect(() => {
    const selectedCategoryTagEl = categoryTagRefs.current.find(
      (el) => el?.dataset.value === searchParams.get("category"),
    );

    scrollIntoViewIfInvisible(
      categoryTagGridRef.current,
      selectedCategoryTagEl,
      remToPx(parseFloat(getCSSVariable("--spacing"))) * 5,
    );
  }, [searchParams]);

  // クエリで選択されたキーワードタグが見えていなければ、
  // それが見える位置までスクロールする
  const keywordTagGridRef = useRef<HTMLDivElement | null>(null);
  const keywordTagRefs = useRef<Array<HTMLButtonElement | null>>([]);
  useEffect(() => {
    const selectedKeywordTagEl = keywordTagRefs.current.find(
      (el) => el?.dataset.value === searchParams.get("keyword"),
    );

    scrollIntoViewIfInvisible(
      keywordTagGridRef.current,
      selectedKeywordTagEl,
      remToPx(parseFloat(getCSSVariable("--spacing"))) * 5,
    );
  }, [searchParams]);

  return (
    <div className={cn("bg-white pt-3 sm:pt-6", className)}>
      <Container>
        <WorkTagGroupsAlign className="border-b-foreground border-b pb-3 sm:pb-6">
          <WorkTagToggleGroup
            label="Category"
            tagGridClassName="-mx-(--side-space) px-(--side-space) sm:mx-0 sm:px-0"
            tagGridRef={categoryTagGridRef}
          >
            {createCategoryOptions(categories).map((option, index) => (
              <WorkTagToggle
                key={option.value}
                variant="category"
                onClick={() => handleCategoryTagClick(option.value)}
                checked={option.value === values.category}
                data-value={option.value}
                ref={(node) => {
                  categoryTagRefs.current[index] = node;
                }}
              >
                {option.label}
              </WorkTagToggle>
            ))}
          </WorkTagToggleGroup>
          <WorkTagToggleGroup
            label="Keyword"
            tagGridClassName="-mx-(--side-space) px-(--side-space) sm:mx-0 sm:px-0"
            tagGridRef={keywordTagGridRef}
          >
            {createKeywordOptions(keywords).map((option, index) => (
              <WorkTagToggle
                key={option.value}
                variant="keyword"
                onClick={() => handleKeywordTagClick(option.value)}
                checked={option.value === values.keyword}
                data-value={option.value}
                ref={(node) => {
                  keywordTagRefs.current[index] = node;
                }}
              >
                {option.label}
              </WorkTagToggle>
            ))}
          </WorkTagToggleGroup>
        </WorkTagGroupsAlign>
      </Container>
    </div>
  );
}
