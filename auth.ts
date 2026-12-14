import NextAuth from "next-auth";
import GitHub from "next-auth/providers/github";

import ROUTES from "@/constants/routes";

// Reads AUTH_SECRET, AUTH_GITHUB_ID and AUTH_GITHUB_SECRET from the environment.
export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [GitHub],
  pages: {
    signIn: ROUTES.SIGN_IN,
    // OAuth errors redirect back to sign-in with ?error=<code>, shown as a toast.
    error: ROUTES.SIGN_IN,
  },
});
