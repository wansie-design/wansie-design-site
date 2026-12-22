"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { startTransition, useActionState } from "react";
import { Form as RHFForm, useForm } from "react-hook-form";

import { Button } from "@/shared/design-system/button";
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
        <div className="flex flex-col gap-y-9 md:gap-y-11">
          <FormField
            control={form.control}
            name="company"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel as={FieldLabel}>
                  <span className="text-foreground/40 text-xs tabular-nums">
                    01
                  </span>
                  企業・団体名
                </FormLabel>
                <div className="mt-2">
                  <FormControl>
                    <TextField
                      type="text"
                      placeholder="株式会社mid"
                      {...field}
                    />
                  </FormControl>
                </div>
                <FormMessage as={FieldErrorText} className="mt-2" />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="firstname"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel as={FieldLabel}>
                  <span className="text-foreground/40 text-xs tabular-nums">
                    02
                  </span>
                  氏名
                </FormLabel>
                <div className="mt-2">
                  <FormControl>
                    <TextField type="text" placeholder="田中 太郎" {...field} />
                  </FormControl>
                </div>
                <FormMessage as={FieldErrorText} className="mt-2" />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel as={FieldLabel}>
                  <span className="text-foreground/40 text-xs tabular-nums">
                    03
                  </span>
                  メールアドレス
                </FormLabel>
                <div className="mt-2">
                  <FormControl>
                    <TextField
                      type="email"
                      placeholder="example@wansie.tokyo"
                      {...field}
                    />
                  </FormControl>
                </div>
                <FormMessage as={FieldErrorText} className="mt-2" />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel as={FieldLabel}>
                  <span className="text-foreground/40 text-xs tabular-nums">
                    04
                  </span>
                  電話番号
                </FormLabel>
                <div className="mt-2">
                  <FormControl hasDescription>
                    <TextField
                      type="tel"
                      placeholder="00-0000-0000"
                      {...field}
                    />
                  </FormControl>
                </div>
                <FormDescription as={FieldDescription} className="mt-2">
                  ハイフンあり
                </FormDescription>
                <FormMessage as={FieldErrorText} className="mt-2" />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="requirements"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel as={FieldLabel}>
                  <span className="text-foreground/40 text-xs tabular-nums">
                    05
                  </span>
                  ご要件
                </FormLabel>
                <div className="mt-2">
                  <FormControl>
                    <RadioGroup
                      className="flex flex-wrap gap-2"
                      options={REQUIREMENTS_OPTIONS}
                      {...field}
                    />
                  </FormControl>
                </div>
                <FormMessage as={FieldErrorText} className="mt-2" />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel as={FieldLabel}>
                  <span className="text-foreground/40 text-xs tabular-nums">
                    06
                  </span>
                  お問い合わせ内容
                </FormLabel>
                <div className="mt-2">
                  <FormControl hasDescription>
                    <TextareaField placeholder="" rows={6} {...field} />
                  </FormControl>
                </div>
                <FormDescription as={FieldDescription} className="mt-2">
                  案件の場合は、概要やスケジュール、対象サービスのURLなどご記入ください。
                </FormDescription>
                <FormMessage as={FieldErrorText} className="mt-2" />
              </FormItem>
            )}
          />
        </div>

        <p className="typography-body-md mt-10 md:mt-12">
          <TextLink href="https://mid-group.jp/news/handling" target="_blank">
            個人情報の取扱い
          </TextLink>
          に同意する。
        </p>

        {state === "error" && (
          <div className="mt-8">
            <ErrorAlert />
          </div>
        )}

        <div className="mt-8 md:mt-10">
          <Button type="submit" className="w-full gap-x-3" disabled={isPending}>
            送信する
            <span aria-hidden>→</span>
          </Button>
        </div>
      </RHFForm>
    </Form>
  );
}
