"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import {
  type ComponentPropsWithRef,
  startTransition,
  useActionState,
} from "react";
import { Form as RHFForm, useForm } from "react-hook-form";

import { Button } from "@/shared/design-system/button";
import { cn } from "@/shared/design-system/lib/cn";
import { TextLink } from "@/shared/design-system/text-link";

import { type FormState, sendContactAction } from "./action";
import { ErrorAlert } from "./error-alert";
import {
  FieldDescription,
  FieldErrorText,
  FieldLabel,
  RadioGroup,
  TextareaField,
  TextField,
} from "./fields";
import {
  contactFormSchema,
  type ContactFormValues,
  REQUIREMENTS_OPTIONS,
} from "./schema";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./shadcn/form";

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
  const router = useRouter();

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      company: "",
      firstname: "",
      email: "",
      phone: "",
      requirements: undefined,
      message: "",
    },
  });

  const [state, formAction, isPending] = useActionState(
    async (_: FormState, formData: FormData) => {
      const state = await sendContactAction(_, formData);

      if (state === "success") {
        router.push("/contact/thank-you");
      }

      return state;
    },
    "idle",
  );

  return (
    <Form {...form}>
      <RHFForm
        className={className}
        onSubmit={({ formData }) => {
          startTransition(() => {
            formAction(formData);
          });
        }}
        noValidate
      >
        <div className="flex flex-col items-center gap-y-8 md:gap-y-12">
          <FormField
            control={form.control}
            name="company"
            render={({ field }) => (
              <FormItem className="w-full md:w-auto">
                <FieldRow>
                  <FormLabel as={FieldLabel} className="md:w-48">
                    企業・団体名
                  </FormLabel>
                  <FormControl>
                    <TextField
                      className="mt-4 w-full md:mt-0 md:w-[520px]"
                      type="text"
                      placeholder="株式会社mid"
                      {...field}
                    />
                  </FormControl>
                </FieldRow>
                <FormMessage
                  as={FieldErrorText}
                  className="mt-4 w-full md:pl-48"
                />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="firstname"
            render={({ field }) => (
              <FormItem className="w-full md:w-auto">
                <FieldRow>
                  <FormLabel as={FieldLabel} className="md:w-48">
                    氏名
                  </FormLabel>
                  <FormControl>
                    <TextField
                      className="mt-4 w-full md:mt-0 md:w-[520px]"
                      type="text"
                      placeholder="田中 太郎"
                      {...field}
                    />
                  </FormControl>
                </FieldRow>
                <FormMessage
                  as={FieldErrorText}
                  className="mt-4 w-full md:pl-48"
                />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem className="w-full md:w-auto">
                <FieldRow>
                  <FormLabel as={FieldLabel} className="md:w-48">
                    メールアドレス
                  </FormLabel>
                  <FormControl>
                    <TextField
                      className="mt-4 w-full md:mt-0 md:w-[520px]"
                      type="email"
                      placeholder="example@wansie.tokyo"
                      {...field}
                    />
                  </FormControl>
                </FieldRow>
                <FormMessage
                  as={FieldErrorText}
                  className="mt-4 w-full md:pl-48"
                />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem className="w-full md:w-auto">
                <FieldRow>
                  <FormLabel as={FieldLabel} className="md:w-48">
                    電話番号
                  </FormLabel>
                  <FormControl hasDescription>
                    <TextField
                      type="tel"
                      className="mt-4 w-full md:mt-0 md:w-[520px]"
                      placeholder="00-0000-0000"
                      {...field}
                    />
                  </FormControl>
                </FieldRow>
                <FormDescription
                  as={FieldDescription}
                  className="mt-4 w-full md:pl-48"
                >
                  ハイフンあり
                </FormDescription>
                <FormMessage
                  as={FieldErrorText}
                  className="mt-2 w-full md:pl-48"
                />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="requirements"
            render={({ field }) => (
              <FormItem className="w-full md:w-auto">
                <FieldRow className="md:items-start" role="radiogroup">
                  <FormLabel as={FieldLabel} className="md:mt-3 md:w-48">
                    ご要件
                  </FormLabel>
                  <FormControl>
                    <RadioGroup
                      className="mt-4 flex flex-col gap-y-3 sm:flex-row sm:flex-wrap sm:gap-x-8 sm:gap-y-1 md:mt-0 md:w-[520px]"
                      options={REQUIREMENTS_OPTIONS}
                      {...field}
                    />
                  </FormControl>
                </FieldRow>
                <FormMessage
                  as={FieldErrorText}
                  className="mt-4 w-full md:pl-48"
                />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItem className="w-full md:w-auto">
                <FieldRow className="md:items-start">
                  <FormLabel as={FieldLabel} className="md:mt-3 md:w-48">
                    お問い合わせ内容
                  </FormLabel>
                  <FormControl hasDescription>
                    <TextareaField
                      className="mt-4 w-full md:mt-0 md:w-[520px]"
                      placeholder=""
                      rows={7}
                      {...field}
                    />
                  </FormControl>
                </FieldRow>
                <FormDescription
                  as={FieldDescription}
                  className="mt-4 w-full md:pl-48"
                >
                  案件の場合は、概要やスケジュール、対象サービスのURLなどご記入ください。
                </FormDescription>
                <FormMessage
                  as={FieldErrorText}
                  className="mt-2 w-full md:pl-48"
                />
              </FormItem>
            )}
          />
        </div>

        <p className="typography-body-md mt-8 md:mt-12 md:text-center md:indent-[0.1em]">
          <TextLink href="https://mid-group.jp/news/handling" target="_blank">
            個人情報の取扱い
          </TextLink>
          に同意する。
        </p>

        {state === "error" && (
          <div className="mt-20 flex justify-center">
            <ErrorAlert />
          </div>
        )}

        <div className="mt-12 flex justify-center md:mt-20">
          <Button
            type="submit"
            className="w-full md:w-[360px]"
            disabled={isPending}
          >
            送　信
          </Button>
        </div>
      </RHFForm>
    </Form>
  );
}
