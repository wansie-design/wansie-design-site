"use client";

import { useRouter } from "next/navigation";
import { useActionState } from "react";

import { Button } from "@/shared/design-system/button";
import { Container } from "@/shared/design-system/container";

import { type FormState, sendContactAction } from "./action";

export default function Page() {
  const router = useRouter();

  const [state, formAction, isPending] = useActionState(
    async (_: FormState, formData: FormData) => {
      const actionResult = await sendContactAction(_, formData);

      if (actionResult.state === "success") {
        router.push("/contact-test/thank-you");
      }

      return actionResult;
    },
    {
      state: "pending",
      valueToReset: undefined,
    },
  );

  return (
    <Container className="max-w-[1000px] py-10">
      <form
        className="flex flex-col gap-y-5 *:flex *:flex-col *:gap-y-2 *:*:first:font-bold"
        action={formAction}
      >
        <div>
          <label className="block" htmlFor="organizationName">
            会社名
          </label>
          <input
            className="border"
            type="text"
            id="organizationName"
            name="organizationName"
            defaultValue={state.valueToReset?.organizationName}
          />
        </div>

        <div>
          <label className="block" htmlFor="fullName">
            氏名
          </label>
          <input
            className="border"
            type="text"
            id="fullName"
            name="fullName"
            defaultValue={state.valueToReset?.fullName}
          />
        </div>

        <div>
          <label className="block" htmlFor="email">
            Eメール
          </label>
          <input
            className="border"
            type="email"
            id="email"
            name="email"
            defaultValue={state.valueToReset?.email}
          />
        </div>

        <div>
          <label className="block" htmlFor="tel">
            電話番号
          </label>
          <input
            className="border"
            type="tel"
            id="tel"
            name="tel"
            defaultValue={state.valueToReset?.tel}
          />
        </div>

        <div>
          <div>ご要件</div>
          <div role="radiogroup" className="flex gap-x-3 *:flex *:gap-x-1.5">
            <label>
              <input
                type="radio"
                name="subject"
                value="website"
                defaultChecked={state.valueToReset?.subject === "website"}
              />
              <span>Webサイト制作のご相談</span>
            </label>
            <label>
              <input
                type="radio"
                name="subject"
                value="renewal"
                defaultChecked={state.valueToReset?.subject === "renewal"}
              />
              <span>リニューアル</span>
            </label>
            <label>
              <input
                type="radio"
                name="subject"
                value="partner"
                defaultChecked={state.valueToReset?.subject === "partner"}
              />
              <span>パートナー・業務連携のご相談</span>
            </label>
            <label>
              <input
                type="radio"
                name="subject"
                value="other"
                defaultChecked={state.valueToReset?.subject === "other"}
              />
              <span>その他のお問い合わせ</span>
            </label>
          </div>
        </div>

        <div>
          <label className="block" htmlFor="description">
            お問い合わせ内容
          </label>
          <textarea
            className="border"
            rows={4}
            id="description"
            name="description"
            defaultValue={state.valueToReset?.description}
          />
        </div>

        <Button type="submit" disabled={isPending}>
          送信
        </Button>

        {state.state === "error" && (
          <div className="border border-red-600 p-4">{state.error}</div>
        )}
      </form>
    </Container>
  );
}
