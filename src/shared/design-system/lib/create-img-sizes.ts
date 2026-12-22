export interface CreateImgSizesParams {
  minWidthSizes: Record<string, string>;
  fallback: string;
}

/**
 * `sizes`属性を作成するヘルパー
 *
 * @see https://nextjs.org/docs/app/api-reference/components/image#sizes
 *
 * @example
 * ```ts
 * createSizes({
 *   minWidthSizes: {
 *     "64rem": "33vw",
 *     "48rem": "50vw",
 *     "40rem": "100vw",
 *   },
 *   fallback: "100vw",
 * });
 *
 * // "(min-width: 64rem) 33vw, (min-width: 48rem) 50vw, (min-width: 40rem) 100vw, 100vw"
 * ```
 */
export function createImgSizes(params: CreateImgSizesParams) {
  const { minWidthSizes, fallback } = params;

  const breakpointPart = Object.entries(minWidthSizes)
    .map(([minWidth, size]) => `(min-width: ${minWidth}) ${size}`)
    .join(", ");

  return `${breakpointPart}, ${fallback}`;
}
