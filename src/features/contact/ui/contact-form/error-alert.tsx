import { CircleAlert } from "lucide-react";

export function ErrorAlert() {
  return (
    <div
      role="alert"
      className="border-l-error-600 bg-error-50 flex w-(--breakpoint-md) items-center rounded-md border-l-[6px] px-6 py-4"
    >
      <CircleAlert className="text-error-600 size-7" />
      <p className="ml-5 text-sm">
        申し訳ございません。
        <br className="sm:hidden" />
        お問い合わせの送信に失敗しました。
      </p>
    </div>
  );
}
