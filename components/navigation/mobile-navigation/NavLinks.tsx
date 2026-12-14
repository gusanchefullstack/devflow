"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { SheetClose } from "@/components/ui/sheet";
import { SIDEBAR_LINKS } from "@/constants";
import { cn } from "@/lib/utils";

interface NavLinksProps {
  // Inside the mobile Sheet, each link also closes the sheet.
  isMobileNav?: boolean;
}

const NavLinks = ({ isMobileNav = false }: NavLinksProps) => {
  const pathname = usePathname();

  return SIDEBAR_LINKS.map((item) => {
    const isActive =
      item.route === "/" ? pathname === "/" : pathname === item.route || pathname.startsWith(`${item.route}/`);

    const link = (
      <Link
        href={item.route}
        aria-current={isActive ? "page" : undefined}
        className={cn(
          "flex items-center gap-4 rounded-lg p-4",
          isActive ? "primary-gradient text-light-900" : "text-dark300_light900"
        )}
      >
        <Image
          src={item.imgURL}
          alt=""
          width={20}
          height={20}
          className={cn("size-5 object-contain", !isActive && "invert-colors")}
        />
        <p className={isActive ? "paragraph-semibold" : "paragraph-medium"}>{item.label}</p>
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
