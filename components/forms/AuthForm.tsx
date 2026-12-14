"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import type { HTMLInputAutoCompleteAttribute, HTMLInputTypeAttribute } from "react";
import { Controller, type DefaultValues, type FieldValues, type Path, useForm } from "react-hook-form";
import { toast } from "sonner";
import type { z } from "zod";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import ROUTES from "@/constants/routes";
import { SignInSchema, type SignInValues, SignUpSchema, type SignUpValues } from "@/lib/validations";

type AuthFormType = "SIGN_IN" | "SIGN_UP";

interface FieldConfig<T extends FieldValues> {
  name: Path<T>;
  label: string;
  type: HTMLInputTypeAttribute;
  autoComplete: HTMLInputAutoCompleteAttribute;
}

interface AuthFormConfig<T extends FieldValues> {
  formType: AuthFormType;
  schema: z.ZodType<T, T>;
  defaultValues: DefaultValues<T>;
  fields: FieldConfig<T>[];
  submitLabel: string;
  pendingLabel: string;
  footer: { text: string; linkLabel: string; href: string };
}

const SIGN_IN_CONFIG: AuthFormConfig<SignInValues> = {
  formType: "SIGN_IN",
  schema: SignInSchema,
  defaultValues: { email: "", password: "" },
  fields: [
    { name: "email", label: "Email address", type: "email", autoComplete: "email" },
    { name: "password", label: "Password", type: "password", autoComplete: "current-password" },
  ],
  submitLabel: "Continue",
  pendingLabel: "Signing in...",
  footer: { text: "Don't have an account?", linkLabel: "Sign up", href: ROUTES.SIGN_UP },
};

const SIGN_UP_CONFIG: AuthFormConfig<SignUpValues> = {
  formType: "SIGN_UP",
  schema: SignUpSchema,
  defaultValues: { username: "", email: "", password: "" },
  fields: [
    { name: "username", label: "Username", type: "text", autoComplete: "username" },
    { name: "email", label: "Email address", type: "email", autoComplete: "email" },
    { name: "password", label: "Password", type: "password", autoComplete: "new-password" },
  ],
  submitLabel: "Continue",
  pendingLabel: "Creating account...",
  footer: { text: "Already have an account?", linkLabel: "Sign in", href: ROUTES.SIGN_IN },
};

const inputClasses =
  "paragraph-regular! text-dark300_light700 h-12 rounded-1_5! border border-light-700! bg-light-900! px-6 dark:border-dark-400! dark:bg-dark-300! aria-invalid:border-destructive!";

const labelClasses = "paragraph-medium! text-dark400_light700";

// Generic form: renders any schema + field list, so sign-in and sign-up share one implementation.
function AuthFormBase<T extends FieldValues>({
  formType,
  schema,
  defaultValues,
  fields,
  submitLabel,
  pendingLabel,
  footer,
}: AuthFormConfig<T>) {
  const form = useForm<T>({
    resolver: zodResolver(schema),
    defaultValues,
  });

  // TODO: replace with real credential sign-in / sign-up once the backend exists.
  const onSubmit = async (data: T) => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    toast.info("Email sign-in is not connected yet", {
      description: `Form is valid (${Object.keys(data).join(", ")}). For now, continue with GitHub or Google.`,
    });
  };

  const isSubmitting = form.formState.isSubmitting;

  return (
    <form noValidate onSubmit={form.handleSubmit(onSubmit)} className="flex w-full flex-col gap-6.25">
      <FieldGroup className="gap-6.25">
        {fields.map((fieldConfig) => (
          <Controller
            key={fieldConfig.name}
            name={fieldConfig.name}
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid} className="gap-3.5">
                <FieldLabel htmlFor={field.name} className={labelClasses}>
                  {fieldConfig.label}
                </FieldLabel>
                <Input
                  {...field}
                  id={field.name}
                  type={fieldConfig.type}
                  autoComplete={fieldConfig.autoComplete}
                  aria-invalid={fieldState.invalid}
                  className={inputClasses}
                />
                {fieldState.invalid && <FieldError errors={[fieldState.error]} className="body-regular" />}
                {formType === "SIGN_IN" && field.name === "password" && (
                  // Placeholder until the password reset route exists
                  <Link href="#" className="body-medium text-link-100 w-auto! self-end">
                    Forget password?
                  </Link>
                )}
              </Field>
            )}
          />
        ))}
      </FieldGroup>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="primary-gradient paragraph-semibold! rounded-2 text-light-900 h-auto w-full px-4 py-3 hover:opacity-90"
      >
        {isSubmitting ? pendingLabel : submitLabel}
      </Button>

      <p className="paragraph-regular text-dark400_light700 text-center">
        {footer.text}{" "}
        <Link href={footer.href} className="paragraph-semibold primary-text-gradient">
          {footer.linkLabel}
        </Link>
      </p>
    </form>
  );
}

interface AuthFormProps {
  formType: AuthFormType;
}

// Pages are Server Components and can't pass a Zod schema to a Client Component,
// so they pass only the form type and the matching config is picked here.
const AuthForm = ({ formType }: AuthFormProps) =>
  formType === "SIGN_IN" ? (
    <AuthFormBase<SignInValues> {...SIGN_IN_CONFIG} />
  ) : (
    <AuthFormBase<SignUpValues> {...SIGN_UP_CONFIG} />
  );

export default AuthForm;
