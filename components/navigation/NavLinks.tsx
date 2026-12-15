"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { SheetClose } from "@/components/ui/sheet";
import { SIDEBAR_LINKS } from "@/constants";
import { cn } from "@/lib/utils";

interface NavLinksProps {
  // Mobile Sheet: smaller text, and each link also closes the sheet.
  // Desktop sidebar: larger text, labels hidden below lg (icon-only rail).
  isMobileNav?: boolean;
}

const NavLinks = ({ isMobileNav = false }: NavLinksProps) => {
  const pathname = usePathname();

  return SIDEBAR_LINKS.map((item) => {
    const isActive =
      item.route === "/" ? pathname === "/" : pathname === item.route || pathname.startsWith(`${item.route}/`);

    const textClass = isMobileNav
      ? isActive
        ? "paragraph-semibold"
        : "paragraph-medium"
      : cn(isActive ? "base-bold" : "base-medium", "max-lg:hidden");

    const link = (
      <Link
        href={item.route}
        aria-current={isActive ? "page" : undefined}
        aria-label={isMobileNav ? undefined : item.label}
        className={cn(
          "flex items-center gap-4 rounded-lg p-4",
          !isMobileNav && "max-lg:justify-center",
          isActive ? "primary-gradient text-light-900" : "text-dark300_light900"
        )}
      >
        <Image
          src={item.imgURL}
          alt=""
          width={isMobileNav ? 20 : 24}
          height={isMobileNav ? 20 : 24}
          className={cn(isMobileNav ? "size-5" : "size-6", "object-contain", !isActive && "invert-colors")}
        />
        <p className={textClass}>{item.label}</p>
      </Link>
    );

    return isMobileNav ? (
      <SheetClose asChild key={item.route}>
        {link}
      </SheetClose>
    ) : (
      <div key={item.route}>{link}</div>
    );
  });
};

export default NavLinks;
