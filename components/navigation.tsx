"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  { href: "/", label: "Overview" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/accessibility", label: "Accessibility" },
] as const;

export function Navigation() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="site-nav" aria-label="Main navigation">
      <div className="site-nav-inner">
        <Link href="/" className="site-brand" onClick={() => setMobileMenuOpen(false)}>
          <Image src="/calsnap-icon.png" alt="" width={40} height={40} priority className="site-brand-icon" />
          <span>CalSnap</span>
        </Link>

        <div className="site-nav-links">
          {links.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} className="site-nav-link">
              {label}
            </Link>
          ))}
        </div>

        <Link href="/contact" className="site-support-link">
          Get support <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
        <button
          type="button"
          className="site-menu-button"
          aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={mobileMenuOpen}
          aria-controls="site-mobile-menu"
          onClick={() => setMobileMenuOpen((open) => !open)}
        >
          {mobileMenuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>
      {mobileMenuOpen && (
        <div id="site-mobile-menu" className="site-mobile-menu">
          {links.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} onClick={() => setMobileMenuOpen(false)}>
              {label}
            </Link>
          ))}
          <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>Get support</Link>
        </div>
      )}
    </nav>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div>
          <span className="site-footer-brand">CalSnap</span>
          <p>Thoughtful nutrition, one meal at a time.</p>
        </div>
        <div className="site-footer-links">
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/accessibility">Accessibility</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/delete-account">Delete account</Link>
        </div>
        <p className="site-copyright">© {new Date().getFullYear()} CalSnap</p>
      </div>
    </footer>
  );
}
