/**
 * `sizes`属性を作成するヘルパー
 *
 * @see https://nextjs.org/docs/app/api-reference/components/image#sizes
 *
 * @example
 * ```ts
 * createImgSizes([["64rem", "33vw"], ["48rem", "50vw"], ["40rem", "100vw"], "100vw"])
 * // "(min-width: 64rem) 33vw, (min-width: 48rem) 50vw, (min-width: 40rem) 100vw, 100vw"
 * ```
 */
export function createImgSizes(
  params: Array<[minWidth: string, size: string] | string>,
) {
  if (params.length === 0) return undefined;

  const fallback = params.find((param) => typeof param === "string");
  if (!fallback) {
    throw new Error(`Required fallback!`);
  }

  const responsiveConfigs = params.filter((param) => Array.isArray(param));

  return (
    responsiveConfigs
      .map(([minWidth, size]) => `(min-width: ${minWidth}) ${size}`)
      .join(", ") + `, ${fallback}`
  );
}
