"use client";

import Link from "next/link";
import type { FormEvent, HTMLInputAutoCompleteAttribute, HTMLInputTypeAttribute } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import ROUTES from "@/constants/routes";

type AuthFormType = "SIGN_IN" | "SIGN_UP";

interface Field {
  name: string;
  label: string;
  type: HTMLInputTypeAttribute;
  autoComplete: HTMLInputAutoCompleteAttribute;
}

const FIELDS: Record<AuthFormType, Field[]> = {
  SIGN_IN: [
    { name: "email", label: "Email address", type: "email", autoComplete: "email" },
    { name: "password", label: "Password", type: "password", autoComplete: "current-password" },
  ],
  SIGN_UP: [
    { name: "username", label: "Username", type: "text", autoComplete: "username" },
    { name: "email", label: "Email address", type: "email", autoComplete: "email" },
    { name: "password", label: "Password", type: "password", autoComplete: "new-password" },
  ],
};

const FOOTER: Record<AuthFormType, { text: string; linkLabel: string; href: string }> = {
  SIGN_IN: { text: "Don't have an account?", linkLabel: "Sign up", href: ROUTES.SIGN_UP },
  SIGN_UP: { text: "Already have an account?", linkLabel: "Sign in", href: ROUTES.SIGN_IN },
};

const inputClasses =
  "paragraph-regular! text-dark300_light700 h-12 rounded-1_5! border border-light-700! bg-light-900! px-6 dark:border-dark-400! dark:bg-dark-300!";

const labelClasses = "paragraph-medium! text-dark400_light700";

interface AuthFormProps {
  formType: AuthFormType;
}

const AuthForm = ({ formType }: AuthFormProps) => {
  const footer = FOOTER[formType];

  // UI only for now: authentication gets wired up in a later step.
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <form onSubmit={handleSubmit} className="flex w-full flex-col gap-[25px]">
      {FIELDS[formType].map((field) => (
        <div key={field.name} className="flex flex-col gap-3.5">
          <Label htmlFor={field.name} className={labelClasses}>
            {field.label}
          </Label>
          <Input
            id={field.name}
            name={field.name}
            type={field.type}
            autoComplete={field.autoComplete}
            required
            className={inputClasses}
          />
          {formType === "SIGN_IN" && field.name === "password" && (
            // Placeholder until the password reset route exists
            <Link href="#" className="body-medium self-end text-link-100">
              Forget password?
            </Link>
          )}
        </div>
      ))}

      <Button
        type="submit"
        className="primary-gradient paragraph-semibold! h-auto w-full rounded-2 px-4 py-3 text-light-900 hover:opacity-90"
      >
        Continue
      </Button>

      <p className="paragraph-regular text-dark400_light700 text-center">
        {footer.text}{" "}
        <Link href={footer.href} className="paragraph-semibold primary-text-gradient">
          {footer.linkLabel}
        </Link>
      </p>
    </form>
  );
};

export default AuthForm;
