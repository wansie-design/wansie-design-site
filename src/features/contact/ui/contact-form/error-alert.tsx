import { CircleAlert } from "lucide-react";

export function ErrorAlert() {
  return (
    <div
      role="alert"
      className="flex w-(--breakpoint-md) items-center rounded-md border-l-[6px] border-l-red-600 bg-red-50 px-6 py-4"
    >
      <CircleAlert className="size-7 text-red-600" />
      <p className="ml-5 text-sm">
        申し訳ございません。
        <br className="sm:hidden" />
        お問い合わせの送信に失敗しました。
      </p>
    </div>
  );
}
