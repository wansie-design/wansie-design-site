type Maybe<T> = T | null | undefined;

/**
 * コンテナの中のアイテムが見えなかったら、見えるまでスクロールする。
 */
export function scrollIntoViewIfInvisible(
  container: Maybe<HTMLElement>,
  item: Maybe<HTMLElement>,
  scrollPaddingLeft: number,
): void {
  if (!container) return;
  if (!item) return;

  const containerRect = container.getBoundingClientRect();
  const itemRect = item.getBoundingClientRect();

  const itemLeft = itemRect.left;
  const itemRight = itemRect.right;
  const containerLeft = containerRect.left;
  const containerRight = containerRect.right;

  if (itemLeft < containerLeft) {
    // 左側が見切れている → 左へスムーズにスクロール
    const offset = containerLeft - itemLeft + scrollPaddingLeft;
    container.scrollBy({ left: -offset, behavior: "smooth" });
  } else if (itemRight > containerRight) {
    // 右側が見切れている → 右へスムーズにスクロール
    const offset = itemRight - containerRight + scrollPaddingLeft;
    container.scrollBy({ left: offset, behavior: "smooth" });
  }
}
