"use client";

import Image from "next/image";
import Link from "next/link";
import { useSession } from "next-auth/react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import ROUTES from "@/constants/routes";

import NavLinks from "../NavLinks";

const MobileNavigation = () => {
  const { status } = useSession();

  return (
    <Sheet>
      <SheetTrigger asChild>
        <button type="button" aria-label="Open navigation menu" className="sm:hidden">
          <Image src="/icons/hamburger.svg" width={24} height={24} alt="" className="invert-colors" />
        </button>
      </SheetTrigger>

      <SheetContent
        side="left"
        showCloseButton={false}
        className="bg-light-900! dark:bg-dark-200! w-65 gap-0 border-none px-[21px] pb-9 shadow-[2px_0_20px_0_rgba(39,36,36,0.1)] sm:max-w-none"
      >
        {/* Header: logo + close */}
        <div className="flex-between h-[53px]">
          <Link href={ROUTES.HOME} className="flex items-center gap-1">
            <Image src="/images/site-logo.svg" width={23} height={23} alt="DevFlow logo" />
            <SheetTitle asChild>
              <p className="font-space-grotesk text-dark100_light900 text-base font-medium">
                Dev<span className="text-primary-500 font-bold">Flow</span>
              </p>
            </SheetTitle>
          </Link>
          <SheetClose aria-label="Close navigation menu">
            <Image src="/icons/cross.svg" width={24} height={24} alt="" className="invert-colors" />
          </SheetClose>
        </div>
        <SheetDescription className="sr-only">Main navigation</SheetDescription>

        <nav className="mt-[66px] flex flex-1 flex-col gap-3.5 overflow-y-auto">
          <NavLinks isMobileNav />
        </nav>

        {/* Auth actions, only for signed-out visitors */}
        {status === "unauthenticated" && (
          <div className="flex flex-col gap-3">
            <SheetClose asChild>
              <Button asChild className="btn-secondary h-auto w-full rounded-lg px-4 py-3 shadow-none">
                <Link href={ROUTES.SIGN_IN}>
                  <span className="body-semibold! primary-text-gradient">Login</span>
                </Link>
              </Button>
            </SheetClose>
            <SheetClose asChild>
              <Button
                asChild
                className="btn-tertiary light-border-2 body-semibold! text-dark400_light900 h-auto w-full rounded-lg border px-4 py-3 shadow-none"
              >
                <Link href={ROUTES.SIGN_UP}>Signup</Link>
              </Button>
            </SheetClose>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
};

export default MobileNavigation;
