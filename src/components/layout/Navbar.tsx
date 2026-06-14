"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { signOut } from "next-auth/react";

const NAV_LINKS = [
  { name: "Dashboard", href: "/student/dashboard" },
  { name: "Profile", href: "/student/profile" },
  { name: "Registration", href: "/student/registration" },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="w-full flex items-center justify-between py-8 px-6 md:px-16 max-w-[1440px] mx-auto bg-[#F3F0E9]">
      <Link href="/" className="text-3xl font-bold tracking-tighter text-[#1B1B1B]">
        nueve.(9)
      </Link>
      <div className="hidden md:flex items-center gap-8 text-sm text-[#4C4546]">
        {NAV_LINKS.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.name}
              href={link.href}
              className={cn(
                "hover:text-[#1B1B1B] transition-colors pb-1 border-b-2 border-transparent",
                isActive && "font-bold text-[#1B1B1B] border-black"
              )}
            >
              {link.name}
            </Link>
          );
        })}
        <button
          onClick={() => signOut({ callbackUrl: "/login" })}
          className="hover:text-[#1B1B1B] transition-colors pb-1 border-b-2 border-transparent"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
