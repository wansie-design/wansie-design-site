import { usePathname, useRouter, useSearchParams } from "next/navigation";

export function useUpdateSearchParams() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const updateSearchParams = (name: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set(name, value);

    const queryString = params.toString();
    const nextHref = `${pathname}?${queryString}`;

    router.replace(nextHref, { scroll: false });
  };

  return { updateSearchParams };
}
