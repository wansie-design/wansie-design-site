"use client";

import { type ComponentPropsWithRef } from "react";
import { type SubmitHandler, useForm } from "react-hook-form";

import { Button } from "@/shared/design-system/button";
import { cn } from "@/shared/design-system/lib/cn";

import {
  FormErrorText,
  FormLabel,
  SelectField,
  TextareaField,
  TextField,
} from "./fields";
import { TextAnchor } from "./text-anchor";

function FieldRow({ className, ...rest }: ComponentPropsWithRef<"div">) {
  return (
    <div
      className={cn("w-full md:flex md:w-auto md:items-center", className)}
      {...rest}
    />
  );
}

// ----------------------------------------

export function ContactForm({ className }: { className?: string }) {
  const form = useForm();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const onSubmit: SubmitHandler<any> = async () => {
    await new Promise((resolve) => setTimeout(resolve, 700));

    // TODO: 送信後のフィードバック方法を検討
    alert("お問い合わせを送信しました");
  };

  return (
    <form className={className} onSubmit={form.handleSubmit(onSubmit)}>
      <div className="flex flex-col items-center gap-y-8 md:gap-y-12">
        <div className="w-full md:w-auto">
          <FieldRow>
            <FormLabel className="w-48">企業・団体名</FormLabel>
            <TextField
              className="mt-4 w-full md:mt-0 md:w-[464px]"
              type="text"
              placeholder="株式会社mid"
              isError
            />
          </FieldRow>
          <div className="mt-4 w-full md:pl-48">
            <FormErrorText>企業・団体名を入力してください。</FormErrorText>
          </div>
        </div>

        <div className="w-full md:w-auto">
          <FieldRow>
            <FormLabel className="w-48">氏名</FormLabel>
            <TextField
              className="mt-4 w-full md:mt-0 md:w-[464px]"
              type="text"
              placeholder="田中 太郎"
            />
          </FieldRow>
        </div>

        <div className="w-full md:w-auto">
          <FieldRow>
            <FormLabel className="w-48">メールアドレス</FormLabel>
            <TextField
              className="mt-4 w-full md:mt-0 md:w-[464px]"
              type="email"
              placeholder="example@wansie.tokyo"
            />
          </FieldRow>
        </div>

        <div className="w-full md:w-auto">
          <FieldRow>
            <FormLabel className="w-48">電話番号</FormLabel>
            <TextField
              type="tel"
              className="mt-4 w-full md:mt-0 md:w-[464px]"
              placeholder="00-0000-0000"
            />
          </FieldRow>
        </div>

        <div className="w-full md:w-auto">
          <FieldRow>
            <FormLabel className="w-48">ご要件</FormLabel>
            <SelectField
              className="mt-4 w-full md:mt-0 md:w-[464px]"
              placeholder="選択ください"
              options={Array.from({ length: 5 }).map((_, i) => ({
                value: (i + 1).toString(),
                label: `ご要件（${i + 1}）`,
              }))}
            />
          </FieldRow>
        </div>

        <div className="w-full md:w-auto">
          <FieldRow className="md:items-start">
            <FormLabel className="mt-3 w-48">お問い合わせ内容</FormLabel>
            <TextareaField
              className="mt-4 w-full md:mt-0 md:w-[464px]"
              placeholder="案件の場合は、概要やスケジュール、対象サービスのURLなどご記入ください。"
              rows={7}
            />
          </FieldRow>
        </div>
      </div>

      <p className="mt-12 text-center indent-[0.25em] tracking-[0.25em]">
        <TextAnchor
          href="/privacy-policy"
          target="_blank"
          // TODO: デザイントークンを利用する
          className="text-[#7CA2F4]"
        >
          プライバシーポリシー
        </TextAnchor>
        に同意したものとみなされます。
      </p>

      <div className="mt-20 flex justify-center">
        <Button
          type="submit"
          className="w-[360px] indent-[1em] tracking-[1em]"
          disabled={form.formState.isSubmitting}
        >
          送信
        </Button>
      </div>
    </form>
  );
}
