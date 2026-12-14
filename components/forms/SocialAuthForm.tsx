"use client";

import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { useEffect } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import ROUTES from "@/constants/routes";

const socialButtonClasses =
  "body-medium! text-dark200_light800 h-auto flex-1 gap-2.5 rounded-2 bg-light-900! px-4 py-3.5 hover:opacity-90 dark:bg-dark-400!";

// Auth.js redirects failed sign-ins back here with ?error=<code>
const AUTH_ERROR_MESSAGES: Record<string, string> = {
  AccessDenied: "Access was denied. Please authorize DevFlow on GitHub to continue.",
  Configuration: "Sign-in is not configured correctly. Please try again later.",
  OAuthAccountNotLinked: "This email is already linked to another sign-in method.",
};

// Shared by sign-in and sign-up (rendered once in the auth layout).
const SocialAuthForm = () => {
  const searchParams = useSearchParams();
  const authError = searchParams.get("error");

  useEffect(() => {
    if (!authError) return;
    // Defer one tick: this effect runs before the root <Toaster /> has mounted, and earlier toasts are dropped.
    const timer = setTimeout(() => {
      toast.error("Sign-in failed", {
        id: `auth-error-${authError}`, // avoid duplicate toasts on re-render
        description: AUTH_ERROR_MESSAGES[authError] ?? "Something went wrong while signing in. Please try again.",
      });
    }, 0);
    return () => clearTimeout(timer);
  }, [authError]);

  const handleGitHubSignIn = async () => {
    try {
      await signIn("github", { redirectTo: ROUTES.HOME });
    } catch (error) {
      toast.error("Sign-in failed", {
        description: error instanceof Error ? error.message : "Could not reach GitHub. Please try again.",
      });
    }
  };

  const handleGoogleSignIn = () => {
    // Only GitHub is configured for now.
    toast.error("Google sign-in is not available yet", {
      description: "Please continue with GitHub.",
    });
  };

  return (
    <div className="flex flex-wrap gap-2.5">
      <Button type="button" className={socialButtonClasses} onClick={handleGitHubSignIn}>
        <Image src="/icons/github.svg" width={20} height={20} alt="" className="invert-colors" />
        Login with GitHub
      </Button>
      <Button type="button" className={socialButtonClasses} onClick={handleGoogleSignIn}>
        <Image src="/icons/google.svg" width={20} height={20} alt="" />
        Login with Google
      </Button>
    </div>
  );
};

export default SocialAuthForm;
