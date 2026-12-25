"use server";

import { submitForm } from "@/api-client/endpoints/hubspot";

import { contactFormSchema, type ContactFormValues } from "./schema";

export type FormState = "idle" | "success" | "error";

export async function sendContactAction(
  _: FormState,
  formData: FormData,
): Promise<FormState> {
  const receivedValues = {
    company: formData.get("company"),
    firstname: formData.get("firstname"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    requirements: formData.get("requirements"),
    message: formData.get("message"),
    consent: formData.get("consent"),
  } as const satisfies Record<
    keyof ContactFormValues,
    ReturnType<typeof formData.get>
  >;

  const parsedValues = contactFormSchema.parse(receivedValues);

  const result = await submitForm({
    company: parsedValues.company,
    firstname: parsedValues.firstname,
    email: parsedValues.email,
    phone: parsedValues.phone,
    requirements: parsedValues.requirements,
    message: parsedValues.message,
  });

  if (!result.ok) {
    return "error";
  }

  return "success";
}
