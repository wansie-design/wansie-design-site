export function createQueryString(
  queries: Record<string, string | number | null>,
  init?: ConstructorParameters<typeof URLSearchParams>[0],
) {
  const params = new URLSearchParams(init);

  for (const queryKey in queries) {
    if (Object.prototype.hasOwnProperty.call(queries, queryKey)) {
      const queryValue = queries[queryKey];
      if (queryValue != null) {
        params.set(queryKey, `${queryValue}`);
      }
    }
  }

  return params.toString();
}
