"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { startTransition, useActionState } from "react";
import { Form as RHFForm, useForm } from "react-hook-form";

import { sendLeadEvent } from "@/shared/analytics/send-lead-event";
import { TextLink } from "@/shared/design-system/text-link";

import { type FormState, sendContactAction } from "./action";
import { ErrorAlert } from "./error-alert";
import {
  FieldDescription,
  FieldErrorText,
  FieldLabel,
  LabelText,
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
      consent: "",
    },
  });

  const [state, formAction, isPending] = useActionState(
    async (_: FormState, formData: FormData) => {
      const state = await sendContactAction(_, formData);

      if (state === "success") {
        sendLeadEvent();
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
        <div className="border-foreground/20 flex flex-col border-b">
          <FormField
            control={form.control}
            name="company"
            render={({ field }) => (
              <FormItem className="border-foreground/20 w-full border-t py-6 md:grid md:grid-cols-[12rem_minmax(0,1fr)] md:gap-x-8">
                <FormLabel as={FieldLabel}>
                  <LabelText no="01" en="Company" ja="企業・団体名" />
                </FormLabel>
                <div className="mt-3 md:col-start-2 md:row-start-1 md:self-end">
                  <FormControl>
                    <TextField
                      type="text"
                      placeholder="株式会社mid"
                      {...field}
                    />
                  </FormControl>
                </div>
                <FormMessage
                  as={FieldErrorText}
                  className="mt-2 md:col-start-2"
                />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="firstname"
            render={({ field }) => (
              <FormItem className="border-foreground/20 w-full border-t py-6 md:grid md:grid-cols-[12rem_minmax(0,1fr)] md:gap-x-8">
                <FormLabel as={FieldLabel}>
                  <LabelText no="02" en="Name" ja="氏名" />
                </FormLabel>
                <div className="mt-3 md:col-start-2 md:row-start-1 md:self-end">
                  <FormControl>
                    <TextField type="text" placeholder="田中 太郎" {...field} />
                  </FormControl>
                </div>
                <FormMessage
                  as={FieldErrorText}
                  className="mt-2 md:col-start-2"
                />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem className="border-foreground/20 w-full border-t py-6 md:grid md:grid-cols-[12rem_minmax(0,1fr)] md:gap-x-8">
                <FormLabel as={FieldLabel}>
                  <LabelText no="03" en="Email" ja="メールアドレス" />
                </FormLabel>
                <div className="mt-3 md:col-start-2 md:row-start-1 md:self-end">
                  <FormControl>
                    <TextField
                      type="email"
                      placeholder="example@wansie.tokyo"
                      {...field}
                    />
                  </FormControl>
                </div>
                <FormMessage
                  as={FieldErrorText}
                  className="mt-2 md:col-start-2"
                />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem className="border-foreground/20 w-full border-t py-6 md:grid md:grid-cols-[12rem_minmax(0,1fr)] md:gap-x-8">
                <FormLabel as={FieldLabel}>
                  <LabelText no="04" en="Phone" ja="電話番号" />
                </FormLabel>
                <div className="mt-3 md:col-start-2 md:row-start-1 md:self-end">
                  <FormControl hasDescription>
                    <TextField
                      type="tel"
                      placeholder="00-0000-0000"
                      {...field}
                    />
                  </FormControl>
                </div>
                <FormDescription
                  as={FieldDescription}
                  className="mt-2 md:col-start-2"
                >
                  ハイフンあり
                </FormDescription>
                <FormMessage
                  as={FieldErrorText}
                  className="mt-2 md:col-start-2"
                />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="requirements"
            render={({ field }) => (
              <FormItem className="border-foreground/20 w-full border-t py-6 md:grid md:grid-cols-[12rem_minmax(0,1fr)] md:gap-x-8">
                <FormLabel as={FieldLabel}>
                  <LabelText no="05" en="Subject" ja="ご要件" />
                </FormLabel>
                <div className="mt-3 md:col-start-2 md:row-start-1 md:self-end">
                  <FormControl>
                    <RadioGroup
                      className="grid grid-cols-1 pt-px pl-px sm:grid-cols-2"
                      options={REQUIREMENTS_OPTIONS}
                      {...field}
                    />
                  </FormControl>
                </div>
                <FormMessage
                  as={FieldErrorText}
                  className="mt-2 md:col-start-2"
                />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItem className="border-foreground/20 w-full border-t py-6 md:grid md:grid-cols-[12rem_minmax(0,1fr)] md:gap-x-8">
                <FormLabel as={FieldLabel}>
                  <LabelText no="06" en="Message" ja="お問い合わせ内容" />
                </FormLabel>
                <div className="mt-3 md:col-start-2 md:row-start-1 md:self-end">
                  <FormControl hasDescription>
                    <TextareaField placeholder="" rows={6} {...field} />
                  </FormControl>
                </div>
                <FormDescription
                  as={FieldDescription}
                  className="mt-2 md:col-start-2"
                >
                  案件の場合は、概要やスケジュール、対象サービスのURLなどご記入ください。
                </FormDescription>
                <FormMessage
                  as={FieldErrorText}
                  className="mt-2 md:col-start-2"
                />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="consent"
          render={({ field }) => (
            <FormItem className="mt-8">
              <div className="flex items-center gap-x-3">
                <FormControl>
                  <input
                    type="checkbox"
                    className="accent-foreground size-5 shrink-0 cursor-pointer"
                    name={field.name}
                    ref={field.ref}
                    onBlur={field.onBlur}
                    checked={field.value === "agreed"}
                    onChange={(event) =>
                      field.onChange(event.target.checked ? "agreed" : "")
                    }
                  />
                </FormControl>
                <FormLabel
                  as={FieldLabel}
                  className="typography-body-md cursor-pointer"
                >
                  <TextLink
                    href="https://mid-group.jp/news/handling"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    個人情報の取扱い
                  </TextLink>
                  に同意する
                </FormLabel>
              </div>
              <FormMessage as={FieldErrorText} className="mt-2" />
            </FormItem>
          )}
        />

        {state === "error" && (
          <div className="mt-8">
            <ErrorAlert />
          </div>
        )}

        <div className="mt-8 md:mt-10">
          <button
            type="submit"
            disabled={isPending}
            className="group border-foreground bg-foreground hover:text-foreground flex w-full cursor-pointer items-center justify-between border px-6 py-5 text-white transition-colors duration-300 hover:bg-transparent focus-visible:outline-2 focus-visible:outline-offset-4 disabled:cursor-default disabled:opacity-40 md:px-8"
          >
            <span className="text-2xl leading-none font-bold tracking-[-0.02em] uppercase md:text-3xl">
              Send
            </span>
            <span className="flex items-center gap-x-4 text-sm font-bold tracking-[0.12em]">
              送信する
              <span
                aria-hidden
                className="text-2xl transition-transform duration-300 group-hover:translate-x-1.5"
              >
                →
              </span>
            </span>
          </button>
        </div>
      </RHFForm>
    </Form>
  );
}
