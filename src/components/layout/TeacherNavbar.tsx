"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { signOut } from "next-auth/react";

const NAV_LINKS = [
  { name: "Dashboard", href: "/teacher/dashboard" },
  { name: "Students", href: "/teacher/students" },
];

export function TeacherNavbar() {
  const pathname = usePathname();

  return (
    <nav className="w-full sticky top-0 border-b border-[#D8D4CC] bg-[#F3F0E9] z-50">
      <div className="flex justify-between items-center w-full px-5 md:px-16 py-8 max-w-[1440px] mx-auto">
        <Link 
          href="/teacher/dashboard" 
          className="text-4xl md:text-[80px] leading-none font-extrabold tracking-tighter text-[#000000]"
        >
          nueve.
        </Link>
        <div className="hidden md:flex gap-8 items-center">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href || (link.href !== "/teacher/dashboard" && pathname.startsWith(link.href));
            return (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "text-[#605E58] hover:text-[#000000] transition-colors duration-300 text-lg cursor-pointer border-b-2",
                  isActive ? "text-[#000000] border-[#000000] font-medium" : "border-transparent"
                )}
              >
                {link.name}
              </Link>
            );
          })}
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => signOut({ callbackUrl: "/login" })}
            className="bg-[#000000] text-[#FFFFFF] font-bold text-[14px] px-6 py-2 uppercase tracking-[0.1em] hover:bg-[#5E5E5E] transition-colors cursor-pointer"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
