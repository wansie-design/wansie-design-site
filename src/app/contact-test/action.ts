"use server";

import { submitForm } from "@/api-client/endpoints/hubspot";

import {
  contactFormSchema,
  type ContactFormValues,
} from "../contact/_contact-form/schema";

type PartialWithKey<T> = { [K in keyof T]: T[K] | undefined };

function getFormData(formData: FormData, key: keyof ContactFormValues) {
  return formData.get(key);
}

export type FormState =
  | {
      state: "pending";
      valueToReset: undefined;
    }
  | {
      state: "success";
      valueToReset: undefined;
    }
  | {
      state: "error";
      error: string;
      valueToReset: PartialWithKey<ContactFormValues> | undefined;
    };

export async function sendContactAction(
  _: FormState,
  formData: FormData,
): Promise<FormState> {
  const inputValues = {
    organizationName: getFormData(formData, "organizationName"),
    fullName: getFormData(formData, "fullName"),
    email: getFormData(formData, "email"),
    tel: getFormData(formData, "tel"),
    subject: getFormData(formData, "subject"),
    description: getFormData(formData, "description"),
  } as const satisfies Record<
    keyof ContactFormValues,
    FormDataEntryValue | null
  >;

  const validateResult = contactFormSchema.safeParse(inputValues);

  if (!validateResult.success) {
    const labels = {
      organizationName: "会社名",
      fullName: "氏名",
      email: "Eメール",
      tel: "電話番号",
      subject: "ご要件",
      description: "お問い合わせ内容",
    } as const satisfies Record<keyof ContactFormValues, string>;

    return {
      state: "error",
      error:
        "次の項目にエラーがあります: " +
        Object.keys(validateResult.error.flatten().fieldErrors)
          .map(
            // @ts-expect-error Ignore type
            (key) => labels[key],
          )
          .join("、"),
      valueToReset: validateResult.data,
    };
  }

  const result = await submitForm({
    company: validateResult.data.organizationName,
    firstname: validateResult.data.fullName,
    email: validateResult.data.email,
    phone: validateResult.data.tel,
    requirements: validateResult.data.subject,
    message: validateResult.data.description,
  });

  if (!result.ok) {
    return {
      state: "error",
      valueToReset: validateResult.data,
      error: "送信に失敗しました。",
    };
  }

  return {
    state: "success",
    valueToReset: undefined,
  };
}
