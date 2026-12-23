"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/support", label: "Support" },
];

export function Navigation() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav
      aria-label="Main navigation"
      className="fixed inset-x-0 top-0 z-50 border-b border-[#385365] bg-[#102A35]/95 text-[#F8F5EE] backdrop-blur-md"
    >
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-6 sm:px-10">
        <Link href="/" className="flex items-center gap-3" onClick={() => setMobileMenuOpen(false)}>
          <Image src="/logo-calsnap.png" alt="" width={40} height={40} className="rounded-xl" />
          <span className="text-lg font-bold tracking-tight">CalSnap</span>
        </Link>
        <div className="hidden items-center gap-8 md:flex">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className={`text-sm font-semibold transition-colors hover:text-[#78C9B6] ${
                pathname === href ? "text-[#78C9B6]" : "text-[#DCE9E6]"
              }`}
            >
              {label}
            </Link>
          ))}
        </div>
        <button
          type="button"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMobileMenuOpen((open) => !open)}
          className="flex h-11 w-11 items-center justify-center rounded-xl text-[#F8F5EE] hover:bg-white/10 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#78C9B6] md:hidden"
        >
          <span aria-hidden="true" className="text-2xl leading-none">
            {mobileMenuOpen ? "×" : "☰"}
          </span>
        </button>
      </div>
      {mobileMenuOpen && (
        <div id="mobile-navigation" className="border-t border-[#385365] px-6 py-3 md:hidden">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-lg px-3 py-3 text-sm font-semibold hover:bg-white/10"
            >
              {label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
