import { twMerge } from "tailwind-merge";

export type ClassInput = string | false | undefined;

/**
 * クラスを結合する。([twMerge](https://github.com/dcastil/tailwind-merge)あり)
 *
 * 原則的に、外部から`className`propを受け取るコンポーネントの実装時に利用すること。そうでないときは[twMerge](https://github.com/dcastil/tailwind-merge)のない`join`関数を推奨する。
 *
 * @see https://github.com/dcastil/tailwind-merge/blob/v3.3.1/docs/when-and-how-to-use-it.md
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
  return twMerge(inputs.filter(Boolean).join(" "));
}

export function join<T extends string>(input: T): T;
export function join(...inputs: ClassInput[]): string;

/**
 * クラスを結合する。([twMerge](https://github.com/dcastil/tailwind-merge)なし)
 *
 * @example
 * ```ts
 * join("foo", "bar")
 * // "foo bar"
 *
 * const isBar = false
 * join("foo", isBar && "bar")
 * // "foo"
 * ```
 */
export function join(...inputs: ClassInput[]): string {
  // 文字列が1つだけ渡されたときは、そのまま返す
  if (inputs.length === 1 && typeof inputs[0] === "string") {
    return inputs[0];
  }

  return inputs.filter(Boolean).join(" ");
}
