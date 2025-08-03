"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { type Category } from "@/api-client/models/category";
import { type Keyword } from "@/api-client/models/keyword";
import { scrollIntoViewIfInvisible } from "@/app/works/_ui/works-search-bar/scroll-into-view-if-invisible";
import { TagGroupsAlign } from "@/features/works/tag-groups-align";
import { Container } from "@/shared/design-system/container";
import { cn } from "@/shared/design-system/lib/cn";
import { getCSSVariable, remToPx } from "@/shared/design-system/lib/utils";

import { useReplaceWithQuery } from "../use-replace-with-query";
import {
  createCategoryOptions,
  createKeywordOptions,
  type WorksSearchBarValues,
} from "./schema";
import { TagToggle } from "./tag-toggle";
import { TagToggleGroup } from "./tag-toggle-group";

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
  const categoryScrollContainerRef = useRef<HTMLDivElement | null>(null);
  const categoryTagRefs = useRef<Array<HTMLButtonElement | null>>([]);
  useEffect(() => {
    const selectedCategoryTagEl = categoryTagRefs.current.find(
      (el) => el?.dataset.value === searchParams.get("category"),
    );

    scrollIntoViewIfInvisible(
      categoryScrollContainerRef.current,
      selectedCategoryTagEl,
      remToPx(parseFloat(getCSSVariable("--spacing"))) * 5,
    );
  }, [searchParams]);

  // クエリで選択されたキーワードタグが見えていなければ、
  // それが見える位置までスクロールする
  const keywordScrollContainerRef = useRef<HTMLDivElement | null>(null);
  const keywordTagRefs = useRef<Array<HTMLButtonElement | null>>([]);
  useEffect(() => {
    const selectedKeywordTagEl = keywordTagRefs.current.find(
      (el) => el?.dataset.value === searchParams.get("keyword"),
    );

    scrollIntoViewIfInvisible(
      keywordScrollContainerRef.current,
      selectedKeywordTagEl,
      remToPx(parseFloat(getCSSVariable("--spacing"))) * 5,
    );
  }, [searchParams]);

  return (
    <div className={cn("bg-white pt-3 sm:pt-6", className)}>
      <Container>
        <TagGroupsAlign className="border-b-foreground border-b pb-3 sm:pb-6">
          <TagToggleGroup
            label="CATEGORY"
            scrollContainerClassName="-mx-(--side-space) px-(--side-space) sm:mx-0 sm:px-0"
            scrollContainerRef={categoryScrollContainerRef}
          >
            {createCategoryOptions(categories).map((option, index) => (
              <TagToggle
                key={option.value}
                onClick={() => handleCategoryTagClick(option.value)}
                checked={option.value === values.category}
                data-value={option.value}
                ref={(node) => {
                  categoryTagRefs.current[index] = node;
                }}
              >
                {option.label}
              </TagToggle>
            ))}
          </TagToggleGroup>
          <TagToggleGroup
            label="KEYWORD"
            scrollContainerClassName="-mx-(--side-space) px-(--side-space) sm:mx-0 sm:px-0"
            scrollContainerRef={keywordScrollContainerRef}
          >
            {createKeywordOptions(keywords).map((option, index) => (
              <TagToggle
                key={option.value}
                onClick={() => handleKeywordTagClick(option.value)}
                checked={option.value === values.keyword}
                data-value={option.value}
                ref={(node) => {
                  keywordTagRefs.current[index] = node;
                }}
              >
                {option.label}
              </TagToggle>
            ))}
          </TagToggleGroup>
        </TagGroupsAlign>
      </Container>
    </div>
  );
}
