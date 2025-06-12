import { twMerge } from "tailwind-merge";

export type ClassInput = string | boolean | undefined;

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
export function cn(...inputs: ClassInput[]) {
  return twMerge(inputs.filter(Boolean).join(" "));
}
