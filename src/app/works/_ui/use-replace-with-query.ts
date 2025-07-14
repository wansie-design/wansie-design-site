import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { createQueryString } from "./create-query-string";

export function useReplaceWithQuery() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const replaceWithQuery = (
    queries: Parameters<typeof createQueryString>[0],
    merge?: boolean,
  ) => {
    const queryString = createQueryString(
      queries,
      merge ? searchParams : undefined,
    );

    const nextHref = `${pathname}?${queryString}`;

    router.replace(nextHref, { scroll: false });
  };

  return replaceWithQuery;
}
