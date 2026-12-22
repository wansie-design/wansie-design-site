import { usePathname, useRouter, useSearchParams } from "next/navigation";

import {
  createQueryString,
  type QueriesInput,
} from "@/shared/create-query-string";

export function useReplaceWithQuery() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const replaceWithQuery = (queries: QueriesInput, merge?: boolean) => {
    const queryString = createQueryString(
      queries,
      merge ? searchParams : undefined,
    );

    const nextHref = queryString ? `${pathname}?${queryString}` : pathname;

    router.replace(nextHref, { scroll: false });
  };

  return replaceWithQuery;
}
