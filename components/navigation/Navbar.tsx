import Image from "next/image";
import Link from "next/link";

import ROUTES from "@/constants/routes";

import MobileNavigation from "./mobile-navigation/MobileNavigation";
import Theme from "./Theme";

const Navbar = () => {
  return (
    <nav className="flex-between background-light900_dark200 shadow-light-300 fixed z-50 w-full gap-5 p-6 sm:px-12 dark:shadow-none">
      {/* 1. Logo + DevFlow */}
      <Link href={ROUTES.HOME} className="flex items-center gap-1">
        <Image src="/images/site-logo.svg" width={23} height={23} alt="DevFlow logo" />
        <p className="h2-bold font-space-grotesk text-dark-100 dark:text-light-900 max-sm:hidden">
          Dev<span className="text-primary-500">Flow</span>
        </p>
      </Link>

      {/* 2. Global Search */}
      <div className="max-lg:hidden">
        <input type="search" placeholder="Search globally..." aria-label="Search globally" />
      </div>

      {/* 3. Theme + mobile menu (hamburger shows below sm) */}
      <div className="flex-between gap-5">
        <Theme />
        <MobileNavigation />
      </div>
    </nav>
  );
};

export default Navbar;
