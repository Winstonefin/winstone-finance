"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, User } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Loan Calculator", href: "#calculator" },
  { label: "Get Approved", href: "/finance" },
  { label: "Services", href: "#services" },
  { label: "Reviews", href: "#reviews" },
];

export default function Navbar() {
  const pathname = usePathname();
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
        className={`fixed top-0 left-0 right-0 z-50 bg-white transition-[box-shadow,border-color] duration-300 ${
          scrolled
            ? "shadow-[0_1px_12px_rgba(27,77,46,0.08)] border-b-transparent"
            : "border-b border-mist"
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8 h-[68px] flex items-center gap-8">

          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green focus-visible:ring-offset-2 rounded-sm group"
          >
            {/* Mark */}
            <div className="w-8 h-8 rounded-lg bg-forest-green flex items-center justify-center shadow-sm group-hover:bg-emerald-green transition-colors duration-200">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M8 2L13 5V11L8 14L3 11V5L8 2Z" stroke="#C9A227" strokeWidth="1.5" strokeLinejoin="round" />
                <path d="M8 5L8 9M6 7L10 7" stroke="#F0F4F1" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-heading text-[18px] font-bold text-forest-green tracking-wide">
                Winstone
              </span>
              <span className="font-body text-[9px] font-semibold text-gold tracking-[0.12em] uppercase -mt-0.5">
                Finance
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1 flex-1 justify-center">
            {navLinks.map((link) => {
              const isActive = pathname === link.href && !link.href.startsWith("#");
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative font-body text-[14px] font-medium transition-colors duration-150 px-3 py-1.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green focus-visible:ring-offset-1 ${
                    isActive
                      ? "text-forest-green bg-frost"
                      : "text-charcoal/65 hover:text-forest-green hover:bg-frost"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute -bottom-[17px] left-2 right-2 h-[2px] bg-gold rounded-t-full" aria-hidden="true" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right side */}
          <div className="hidden lg:flex items-center gap-3 shrink-0 ml-auto">
            <button
              className="w-9 h-9 rounded-full border border-mist flex items-center justify-center text-sage hover:text-forest-green hover:border-forest-green transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green focus-visible:ring-offset-2"
              aria-label="Account"
            >
              <User size={16} aria-hidden="true" />
            </button>
            <Link
              href="/finance"
              className="font-body text-[14px] font-semibold tracking-[0.01em] bg-forest-green text-warm-white px-5 py-2.5 rounded-md hover:bg-emerald-green transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green focus-visible:ring-offset-2"
            >
              Apply Now
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden ml-auto text-charcoal p-2 -mr-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green focus-visible:ring-offset-2 rounded-md"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
          >
            <Menu size={22} aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Mobile overlay */}
      <div
        id="mobile-nav"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-50 bg-white flex flex-col overscroll-contain transition-opacity duration-200 ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex items-center justify-between px-6 h-[68px] border-b border-mist">
          <Link
            href="/"
            className="flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green focus-visible:ring-offset-2 rounded-sm"
            onClick={() => setMobileOpen(false)}
          >
            <div className="w-7 h-7 rounded-md bg-forest-green flex items-center justify-center">
              <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M8 2L13 5V11L8 14L3 11V5L8 2Z" stroke="#C9A227" strokeWidth="1.5" strokeLinejoin="round" />
                <path d="M8 5L8 9M6 7L10 7" stroke="#F0F4F1" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-heading text-[18px] font-bold text-forest-green tracking-wide">Winstone</span>
              <span className="font-body text-[9px] font-semibold text-gold tracking-[0.12em] uppercase -mt-0.5">Finance</span>
            </div>
          </Link>
          <button
            className="text-charcoal p-2 -mr-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green focus-visible:ring-offset-2 rounded-md"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation menu"
          >
            <X size={22} aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile navigation" className="flex flex-col flex-1 px-6 pt-8 gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-body text-[18px] font-medium text-charcoal/80 hover:text-forest-green py-3.5 border-b border-mist transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green focus-visible:ring-offset-2"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/finance"
            className="mt-8 text-center font-body text-[15px] font-semibold bg-forest-green text-warm-white px-6 py-4 rounded-md hover:bg-emerald-green transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green focus-visible:ring-offset-2"
            onClick={() => setMobileOpen(false)}
          >
            Apply Now
          </Link>
        </nav>
      </div>
    </>
  );
}
