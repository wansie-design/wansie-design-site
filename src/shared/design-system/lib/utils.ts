export function getCSSVariable(property: `--${string}`) {
  const styles = getComputedStyle(document.documentElement);
  return styles.getPropertyValue(property);
}

export function remToPx(rem: number): number {
  return rem * 16;
}
