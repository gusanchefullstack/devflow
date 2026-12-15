import { io } from "next/cache";
import { Suspense } from "react";

import { auth, signOut } from "@/auth";
import { Button } from "@/components/ui/button";
import ROUTES from "@/constants/routes";

// TEMPORARY: session check and logout button for testing auth. Remove once the navbar handles this.
// Reads the request (cookies), so it renders inside <Suspense> to keep the page shell prerenderable.
const SessionStatus = async () => {
  // auth() uses crypto before reading cookies; io() keeps this out of the prerender (Cache Components).
  await io();
  const session = await auth();

  return (
    <>
      <p className="paragraph-regular text-dark400_light700">
        {session?.user ? `Signed in as ${session.user.name ?? session.user.email}` : "Not signed in"}
      </p>
      {session?.user && (
        <form
          action={async () => {
            "use server";
            await signOut({ redirectTo: ROUTES.SIGN_IN });
          }}
        >
          <Button type="submit" className="primary-gradient text-light-900">
            Log out
          </Button>
        </form>
      )}
    </>
  );
};

const Home = () => (
  <>
    <h1 className="font-space-grotesk text-3xl text-link-100">Welcome to DevFlow</h1>

    <section className="mt-6 flex flex-col items-start gap-3 px-6 sm:px-12">
      <Suspense fallback={<p className="paragraph-regular text-dark400_light700">Checking session…</p>}>
        <SessionStatus />
      </Suspense>
    </section>
  </>
);

export default Home;
