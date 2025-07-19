export function isNonEmptyArray<T>(
  array: T[] | undefined,
): array is [T, ...T[]] {
  return !!array && array.length > 0;
}
