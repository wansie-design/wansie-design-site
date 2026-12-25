/** お問い合わせの送信完了を GA4 に伝える。タグがない環境では何もしない */
export function sendLeadEvent() {
  const { gtag } = window as Window & {
    gtag?: (...args: unknown[]) => void;
  };

  gtag?.("event", "generate_lead");
}
