import { type CSSProperties } from "react";

import styles from "./grid-draw.module.css";

// 縦13本・横8本。中央の四角に近い線ほど先に引かれ、外へ広がっていく
const COLUMNS = Array.from({ length: 13 }, (_, i) => Math.abs(i - 6));
const ROWS = Array.from({ length: 8 }, (_, i) => Math.abs(i - 3.5) * 1.5);

// ギャラリーの四角の後ろで、グリッドの線が中央から外へ伸びながら濃くなる（飾り）
export function GridDraw() {
  return (
    <div aria-hidden className={styles.layer}>
      <div className={styles.window}>
        {COLUMNS.map((order, i) => (
          <i
            key={`c${i}`}
            className={styles.column}
            style={{ "--at": i / 12, "--o": order } as CSSProperties}
          />
        ))}
        {ROWS.map((order, i) => (
          <i
            key={`r${i}`}
            className={styles.row}
            style={{ "--at": (i + 0.5) / 8, "--o": order } as CSSProperties}
          />
        ))}
      </div>
    </div>
  );
}
