"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

import { Container } from "@/shared/design-system/container";
import { cn, join } from "@/shared/design-system/lib/cn";
import { IDS } from "@/shared/id";

import { useReplaceWithQuery } from "../use-replace-with-query";
import {
  categoryOptions,
  keywordOptions,
  type WorksSearchBarValues,
} from "./schema";
import { TagToggle } from "./tag-toggle";
import { TagToggleGroup } from "./tag-toggle-group";

export interface WorksSearchBarProps {
  className?: string;
  defaultValues: WorksSearchBarValues;
}

export function WorksSearchBar({
  className,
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

  return (
    <div
      className={cn("bg-white pt-3 sm:pt-6", className)}
      id={IDS.worksSearchBar}
    >
      <Container>
        <div
          className={cn(
            "space-y-1 sm:space-y-2.5",
            "border-b-foreground border-b pb-3 sm:pb-6",
          )}
        >
          <TagToggleGroup
            label="CATEGORY"
            toggleContainerClassName={join(
              "-mx-5 *:first:ml-5 *:last:mr-5",
              "sm:-mx-0 sm:*:first:ml-0 sm:*:last:mr-0",
            )}
          >
            {categoryOptions.map((option) => (
              <TagToggle
                key={option.value}
                onClick={() => handleCategoryTagClick(option.value)}
                checked={option.value === values.category}
              >
                {option.label}
              </TagToggle>
            ))}
          </TagToggleGroup>
          <TagToggleGroup
            label="KEYWORD"
            toggleContainerClassName={join(
              "-mx-5 *:first:ml-5 *:last:mr-5",
              "sm:-mx-0 sm:*:first:ml-0 sm:*:last:mr-0",
            )}
          >
            {keywordOptions.map((option) => (
              <TagToggle
                key={option.value}
                onClick={() => handleKeywordTagClick(option.value)}
                checked={option.value === values.keyword}
              >
                {option.label}
              </TagToggle>
            ))}
          </TagToggleGroup>
        </div>
      </Container>
    </div>
  );
}
