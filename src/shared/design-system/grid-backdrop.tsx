// 設計図のような、細いグリッドの背景。内容の左右の端（Container wide）に揃えた列線と、横線。
// 装飾のみ（読み上げ対象外）。スクロールすると、内容より少しゆっくり動く（対応ブラウザのみ）。
export function GridBackdrop() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden [--side-space:clamp(1rem,3.5vw,4.5rem)]"
    >
      <div className="absolute inset-y-0 left-1/2 w-full max-w-[1680px] -translate-x-1/2">
        <div className="m-grid absolute inset-x-(--side-space) inset-y-0" />
      </div>
    </div>
  );
}
