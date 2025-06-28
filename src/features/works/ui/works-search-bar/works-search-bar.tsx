"use client";

import { useRef, useState } from "react";

import {
  TagToggle,
  TagToggleGroup,
} from "@/features/works/ui/works-search-bar/tag-toggle-group";
import { Container } from "@/shared/design-system/container";
import { cn } from "@/shared/design-system/lib/cn";
import { IDS } from "@/shared/id";

import {
  categoryOptions,
  keywordOptions,
  type WorksSearchBarValues,
} from "./schema";
import { useUpdateSearchParams } from "./use-update-search-params";

export interface WorksSearchBarProps {
  className?: string;
  defaultValues: WorksSearchBarValues;
}

export function WorksSearchBar({
  className,
  defaultValues,
}: WorksSearchBarProps) {
  const { updateSearchParams } = useUpdateSearchParams();

  const rootRef = useRef<HTMLDivElement>(null);

  const [values, setValues] = useState<WorksSearchBarValues>(defaultValues);

  const handleTagClick = (key: keyof WorksSearchBarValues, value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    updateSearchParams(key, value);

    // このコンポーネントより下に位置していた場合、ここまでスクロールさせる
    // TODO: window.scrollYの量を調べてベタ書きで記述しているので要改善
    if (window.scrollY > 383) {
      window.scrollTo({
        behavior: "smooth",
        top:
          window.scrollY +
          document.getElementById(IDS.worksGrid)!.getBoundingClientRect().top -
          rootRef.current!.getBoundingClientRect().height,
      });
    }
  };

  return (
    <div className={cn("bg-white pt-3 sm:pt-6", className)} ref={rootRef}>
      <Container>
        <div
          className={cn(
            "space-y-1 sm:space-y-2.5",
            "border-b-foreground border-b pb-3 sm:pb-6",
          )}
        >
          <TagToggleGroup
            label="CATEGORY"
            toggleContainerClassName={cn(
              "-mx-5 *:first:ml-5 *:last:mr-5",
              "sm:-mx-0 sm:*:first:ml-0 sm:*:last:mr-0",
            )}
          >
            {categoryOptions.map((option) => (
              <TagToggle
                key={option.value}
                onClick={() => handleTagClick("category", option.value)}
                checked={option.value === values.category}
              >
                {option.label}
              </TagToggle>
            ))}
          </TagToggleGroup>
          <TagToggleGroup
            label="KEYWORD"
            toggleContainerClassName={cn(
              "-mx-5 *:first:ml-5 *:last:mr-5",
              "sm:-mx-0 sm:*:first:ml-0 sm:*:last:mr-0",
            )}
          >
            {keywordOptions.map((option) => (
              <TagToggle
                key={option.value}
                onClick={() => handleTagClick("keyword", option.value)}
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
