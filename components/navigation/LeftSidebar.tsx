"use client";

import Image from "next/image";
import Link from "next/link";
import { signOut, useSession } from "next-auth/react";

import { Button } from "@/components/ui/button";
import ROUTES from "@/constants/routes";

import NavLinks from "./NavLinks";

// Desktop navigation: hidden on phones (the hamburger Sheet takes over),
// icon-only between sm and lg, full labels from lg up.
const LeftSidebar = () => {
  const { status } = useSession();

  return (
    <aside className="background-light900_dark200 light-border shadow-light-300 sticky top-0 left-0 flex h-screen flex-col justify-between overflow-y-auto border-r px-6 pt-37 pb-8 max-sm:hidden lg:w-66.25 dark:shadow-none">
      <nav aria-label="Main" className="flex flex-col gap-6">
        <NavLinks />
      </nav>

      <div className="flex flex-col gap-3">
        {status === "authenticated" && (
          <Button
            type="button"
            variant="ghost"
            aria-label="Logout"
            onClick={() => signOut({ redirectTo: ROUTES.SIGN_IN })}
            className="text-dark300_light900 h-auto justify-start gap-4 rounded-lg p-4 hover:bg-transparent max-lg:justify-center"
          >
            <Image src="/icons/logout.svg" width={24} height={24} alt="" className="invert-colors size-6" />
            <span className="base-medium max-lg:hidden">Logout</span>
          </Button>
        )}

        {status === "unauthenticated" && (
          <>
            <Button asChild className="btn-secondary h-auto w-full rounded-lg px-4 py-3 shadow-none">
              <Link href={ROUTES.SIGN_IN} aria-label="Login">
                <Image src="/icons/account.svg" width={20} height={20} alt="" className="invert-colors lg:hidden" />
                <span className="body-semibold! primary-text-gradient max-lg:hidden">Login</span>
              </Link>
            </Button>
            <Button
              asChild
              className="btn-tertiary light-border-2 body-semibold! text-dark400_light900 h-auto w-full rounded-lg border px-4 py-3 shadow-none"
            >
              <Link href={ROUTES.SIGN_UP} aria-label="Signup">
                <Image src="/icons/sign-up.svg" width={20} height={20} alt="" className="invert-colors lg:hidden" />
                <span className="max-lg:hidden">Signup</span>
              </Link>
            </Button>
          </>
        )}
      </div>
    </aside>
  );
};

export default LeftSidebar;
