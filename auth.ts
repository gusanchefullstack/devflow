import NextAuth from "next-auth";
import GitHub from "next-auth/providers/github";
import Google from "next-auth/providers/google";

import ROUTES from "@/constants/routes";

// GitHub reads AUTH_GITHUB_ID / AUTH_GITHUB_SECRET automatically.
// Google keys use custom names in .env.local, so they are passed explicitly.
export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    GitHub,
    Google({
      clientId: process.env.AUTH_GOOGLE_CLIENT_ID,
      clientSecret: process.env.AUTH_GOOGLE_CLIENT_SECRET,
    }),
  ],
  pages: {
    signIn: ROUTES.SIGN_IN,
    // OAuth errors redirect back to sign-in with ?error=<code>, shown as a toast.
    error: ROUTES.SIGN_IN,
  },
});
