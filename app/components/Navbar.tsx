"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, User } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Loan Calculator", href: "#calculator" },
  { label: "Get Approved", href: "/finance" },
  { label: "Services", href: "#services" },
  { label: "Reviews", href: "#reviews" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 bg-white transition-all duration-300 ${
          scrolled ? "shadow-[0_1px_12px_rgba(27,77,46,0.08)]" : "border-b border-mist"
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8 h-[68px] flex items-center gap-8">
          {/* Logo */}
          <Link href="/" className="flex items-baseline gap-1.5 shrink-0 group">
            <span className="font-heading text-[22px] font-bold text-forest-green tracking-wide">
              Winstone
            </span>
            <span className="font-body text-[11px] font-semibold text-gold tracking-[0.1em] uppercase">
              Finance
            </span>
          </Link>

          {/* Desktop nav — centered */}
          <nav className="hidden lg:flex items-center gap-1 flex-1 justify-center">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative font-body text-[14px] font-medium text-charcoal/70 hover:text-forest-green transition-colors duration-150 px-3 py-1.5 rounded-md hover:bg-frost group"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right side */}
          <div className="hidden lg:flex items-center gap-3 shrink-0 ml-auto">
            <button
              className="w-9 h-9 rounded-full border border-mist flex items-center justify-center text-sage hover:text-forest-green hover:border-forest-green transition-colors duration-150"
              aria-label="Account"
            >
              <User size={16} />
            </button>
            <Link
              href="/finance"
              className="font-body text-[14px] font-semibold tracking-[0.01em] bg-forest-green text-warm-white px-5 py-2.5 rounded-md hover:bg-emerald-green transition-colors duration-200"
            >
              Apply Now
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden ml-auto text-charcoal p-2 -mr-2"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
          >
            <Menu size={22} />
          </button>
        </div>
      </header>

      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 z-50 bg-white flex flex-col transition-opacity duration-250 ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex items-center justify-between px-6 h-[68px] border-b border-mist">
          <Link
            href="/"
            className="flex items-baseline gap-1.5"
            onClick={() => setMobileOpen(false)}
          >
            <span className="font-heading text-[22px] font-bold text-forest-green tracking-wide">
              Winstone
            </span>
            <span className="font-body text-[11px] font-semibold text-gold tracking-[0.1em] uppercase">
              Finance
            </span>
          </Link>
          <button
            className="text-charcoal p-2 -mr-2"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation menu"
          >
            <X size={22} />
          </button>
        </div>

        <nav className="flex flex-col flex-1 px-6 pt-8 gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-body text-[18px] font-medium text-charcoal/80 hover:text-forest-green py-3 border-b border-mist transition-colors duration-150"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/finance"
            className="mt-8 text-center font-body text-[15px] font-semibold bg-forest-green text-warm-white px-6 py-4 rounded-md hover:bg-emerald-green transition-colors duration-200"
            onClick={() => setMobileOpen(false)}
          >
            Apply Now
          </Link>
        </nav>
      </div>
    </>
  );
}
