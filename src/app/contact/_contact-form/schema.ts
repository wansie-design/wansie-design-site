import z from "zod/v4";

import { type RadioOption } from "./fields";

const REQUIREMENTS_VALUES = ["website", "renewal", "partner", "other"] as const;

type RequirementsValue = (typeof REQUIREMENTS_VALUES)[number];

const REQUIREMENTS_LABELS = {
  website: "WEBサイト制作のご相談",
  renewal: "リニューアルのご相談",
  partner: "パートナー・業務提携のご相談",
  other: "その他のお問い合わせ",
} as const satisfies Record<RequirementsValue, string>;

export const REQUIREMENTS_OPTIONS = REQUIREMENTS_VALUES.map((value) => {
  return {
    value,
    label: REQUIREMENTS_LABELS[value],
  } as const satisfies RadioOption<RequirementsValue>;
});

export const contactFormSchema = z.object({
  /**
   * 企業・団体名
   */
  company: z
    .string()
    .trim()
    .min(1, { error: "企業・団体名を入力してください。" })
    .max(40, "企業・団体名は最大40文字で入力してください。"),
  /**
   * 氏名
   */
  firstname: z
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
  phone: z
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
  requirements: z.enum(REQUIREMENTS_VALUES, {
    error: "ご要件を選択してください。",
  }),
  /**
   * お問い合わせ内容
   */
  message: z
    .string()
    .trim()
    .min(1, { error: "お問い合わせ内容を入力してください。" })
    .max(1000, { error: "お問い合わせ内容は最大1000文字で入力してください。" }),
  /**
   * 個人情報の取扱いへの同意（チェックを入れると "agreed"。HubSpotには送らない）
   */
  consent: z.string().refine((value) => value === "agreed", {
    error: "個人情報の取扱いに同意のうえ、チェックを入れてください。",
  }),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
