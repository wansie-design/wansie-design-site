import { CircleAlert } from "lucide-react";

import { ButtonLink } from "@/shared/design-system/button";
import { Container } from "@/shared/design-system/container";

export default function NotFound() {
  return (
    <Container>
      <div className="flex flex-col items-center justify-center py-28">
        <h1 className="text-2xl font-bold sm:text-4xl">
          ページが見つかりません
        </h1>
        <CircleAlert
          className="mt-10 size-40"
          strokeWidth={1.5}
          color="var(--color-gray-300)"
        />
        <div className="mt-8 space-y-2.5 leading-[1.6] sm:text-center">
          <p>申し訳ありませんが、お探しのページは見つかりませんでした。</p>
          <p>ページが移動・削除されたか、URLが間違っている可能性があります。</p>
        </div>
        <div className="mt-8 flex items-center">
          <ButtonLink href="/" className="w-64">
            トップへ戻る
          </ButtonLink>
        </div>
      </div>
    </Container>
  );
}
