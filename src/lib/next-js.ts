/**
 * Server Components で受け取る`searchParams`propの型
 *
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/page
 */
export type PageSearchParamsType = Promise<
  Record<string, string | string[] | undefined>
>;
