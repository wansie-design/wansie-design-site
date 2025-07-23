import { CircleAlert } from "lucide-react";

export function ErrorAlert() {
  return (
    <div
      role="alert"
      className="border-l-error-foreground bg-error-background flex w-(--breakpoint-md) items-center gap-x-5 rounded-md border-l-[6px] px-6 py-4"
    >
      <CircleAlert className="text-error-foreground size-7" />
      <p className="typography-body-md text-sm">
        申し訳ございません。
        <br className="sm:hidden" />
        お問い合わせの送信に失敗しました。
      </p>
    </div>
  );
}
