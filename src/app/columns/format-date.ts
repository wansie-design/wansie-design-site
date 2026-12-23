// 日本時間の 2026.01.31 の形
export function formatDate(isoString: string) {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Tokyo" })
    .format(new Date(isoString))
    .replaceAll("-", ".");
}
