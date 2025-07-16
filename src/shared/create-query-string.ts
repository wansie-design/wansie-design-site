export type QueriesInput = Record<string, string | number | null>;

export function createQueryString(
  queries: QueriesInput,
  init?: ConstructorParameters<typeof URLSearchParams>[0],
) {
  const params = new URLSearchParams(init);

  for (const queryKey in queries) {
    if (Object.hasOwn(queries, queryKey)) {
      const queryValue = queries[queryKey];
      if (queryValue != null) {
        params.set(queryKey, `${queryValue}`);
      }
    }
  }

  return params.toString();
}
