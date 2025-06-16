import { twMerge } from "tailwind-merge";

export type ClassInput = string | boolean | undefined;

export function cn<T extends string>(input: T): T;
export function cn(...inputs: ClassInput[]): string;

/**
 * クラスを結合する。
 *
 * @example
 * ```ts
 * cn("foo", "bar")
 * // "foo bar"
 *
 * const isBar = false
 * cn("foo", isBar && "bar")
 * // "foo"
 * ```
 */
export function cn(...inputs: ClassInput[]): string {
  // 文字列が1つだけ渡されたときは、そのまま返す
  if (inputs.length === 1 && typeof inputs[0] === "string") {
    return inputs[0];
  }

  return twMerge(inputs.filter(Boolean).join(" "));
}
