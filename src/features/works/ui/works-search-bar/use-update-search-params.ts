import { usePathname, useRouter, useSearchParams } from "next/navigation";

export interface UpdateQueryArgs {
  name: string;
  value: string;
}

export function useUpdateSearchParams() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const updateSearchParams = (queries: UpdateQueryArgs[], merge = true) => {
    const params = merge
      ? new URLSearchParams(searchParams.toString())
      : new URLSearchParams();

    for (const query of queries) {
      params.set(query.name, query.value);
    }

    const queryString = params.toString();
    const nextHref = `${pathname}?${queryString}`;

    router.replace(nextHref, { scroll: false });
  };

  return updateSearchParams;
}
