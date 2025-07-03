import { type ComponentPropsWithRef, type ElementType, type JSX } from "react";

// コンポーネントのレンダリング要素を変更可能にする`as`propパターンを、型安全に実装する。
// https://www.totaltypescript.com/pass-component-as-prop-react#passing-any-component-as-a-prop-and-inferring-its-props
// 注: `forwardRef`は React 19 なので不要。

// 注意:
// 大きく異なるHTMLタグまたはコンポーネントで、要素を切り替える可能性があるときに使うこと!
// (それ以外のユースケースは過剰)

type DistributiveOmit<
  T,
  TOmitted extends PropertyKey,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
> = T extends any ? Omit<T, TOmitted> : never;

export type ComponentPropsWithAs<
  TAs extends ElementType,
  TDefaultAs extends keyof JSX.IntrinsicElements,
> = {
  as?: TAs;
} & DistributiveOmit<
  ComponentPropsWithRef<ElementType extends TAs ? TDefaultAs : TAs>,
  "as"
>;
