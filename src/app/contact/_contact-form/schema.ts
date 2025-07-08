import z from "zod/v4";

import { type MockSendContactRequest } from "@/api-client/_mock";

import { type RadioOption } from "./fields";

export const subjectOptions = [
  { value: "website", label: "WEBサイト制作のご相談" },
  { value: "renewal", label: "リニューアルのご相談" },
  { value: "partner", label: "パートナー・業務提携のご相談" },
  { value: "other", label: "その他のお問い合わせ" },
] as const satisfies Array<RadioOption<MockSendContactRequest["subject"]>>;

export const contactFormSchema = z.object({
  /**
   * 企業・団体名
   */
  organizationName: z
    .string()
    .trim()
    .min(1, { error: "企業・団体名を入力してください。" })
    .max(40, "企業・団体名は最大40文字で入力してください。"),
  /**
   * 氏名
   */
  fullName: z
    .string()
    .trim()
    .min(1, { error: "氏名を入力してください。" })
    .max(40, "氏名は最大40文字で入力してください。"),
  /**
   * メールアドレス
   */
  email: z
    .string()
    .trim()
    .min(1, { error: "メールアドレスを入力してください。" })
    .max(80, "メールアドレスは最大80文字で入力してください。")
    // z.string().email()はv4から非推奨。
    // しかし、必須チェック --> メールアドレス形式チェック、の順で判定したい。
    .refine(
      (value) => {
        const EMAIL_REGEX =
          /^(?!\.)(?!.*\.\.)([a-z0-9_'+\-\.]*)[a-z0-9_+-]@([a-z0-9][a-z0-9\-]*\.)+[a-z]{2,}$/i;
        return EMAIL_REGEX.test(value);
      },
      {
        error: "半角英数と「@」を含む有効なメールアドレスを入力してください。",
      },
    ),
  /**
   * 電話番号
   */
  tel: z
    .string()
    .trim()
    .min(1, { error: "電話番号を入力してください。" })
    .refine(
      (value) => {
        const TEL_REGEX = /^(?:0\d{1,4})-(?:\d{1,4})-(?:\d{4})$/;
        return TEL_REGEX.test(value);
      },
      {
        error: "半角数字とハイフンを含む有効な電話番号を入力してください。",
      },
    ),
  /**
   * ご要件
   */
  subject: z.enum(
    subjectOptions.map(({ value }) => value),
    { error: "ご要件を選択してください。" },
  ),
  /**
   * お問い合わせ内容
   */
  description: z
    .string()
    .trim()
    .min(1, { error: "お問い合わせ内容を入力してください。" })
    .max(1000, { error: "お問い合わせ内容は最大1000文字で入力してください。" }),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
