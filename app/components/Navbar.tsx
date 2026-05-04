"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", anchor: null, sectionId: "home" },
  { label: "About", anchor: "about", sectionId: "about" },
  { label: "Services", anchor: "services", sectionId: "services" },
  { label: "Why Us", anchor: "why-choose-us", sectionId: "why-choose-us" },
  { label: "How It Works", anchor: "how-it-works", sectionId: "how-it-works" },
  { label: "Testimonials", anchor: "testimonials", sectionId: "testimonials" },
];

const SECTION_IDS = [
  "about",
  "services",
  "why-choose-us",
  "how-it-works",
  "testimonials",
];

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      if (window.scrollY < 120) setActiveSection("home");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      // Trigger when the section occupies the middle band of the viewport
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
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
        <div className="max-w-[1280px] mx-auto px-2 lg:px-8 h-[68px] flex items-center gap-8">
          {/* Logo */}
          <Link
            href="/"
            className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green focus-visible:ring-offset-2 rounded-sm"
          >
            <Image
              src="/winston-logo.png"
              alt="Winstone Finance"
              width={600}
              height={171}
              className="h-12 w-auto object-contain"
              priority
            />
          </Link>

          {/* Desktop nav */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-1 flex-1 justify-center"
          >
            {navLinks.map((link) => {
              const isActive = isHome && activeSection === link.sectionId;
              const href = link.anchor
                ? isHome
                  ? `#${link.anchor}`
                  : `/#${link.anchor}`
                : "/";
              return (
                <Link
                  key={link.sectionId}
                  href={href}
                  className={`relative font-body text-[14px] font-medium transition-colors duration-150 px-3 py-1.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green focus-visible:ring-offset-1 ${
                    isActive
                      ? "text-forest-green bg-frost"
                      : "text-charcoal/65 hover:text-forest-green hover:bg-frost"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span
                      className="absolute -bottom-[17px] left-2 right-2 h-[2px] bg-gold rounded-t-full"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right side */}
          <div className="hidden lg:flex items-center gap-3 shrink-0 ml-auto">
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
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex items-center justify-between px-6 h-[68px] border-b border-mist">
          <Link
            href="/"
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green focus-visible:ring-offset-2 rounded-sm"
            onClick={() => setMobileOpen(false)}
          >
            <Image
              src="/winston-logo.png"
              alt="Winstone Finance"
              width={600}
              height={171}
              className="h-11 w-auto object-contain"
              priority
            />
          </Link>
          <button
            className="text-charcoal p-2 -mr-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green focus-visible:ring-offset-2 rounded-md"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation menu"
          >
            <X size={22} aria-hidden="true" />
          </button>
        </div>

        <nav
          aria-label="Mobile navigation"
          className="flex flex-col flex-1 px-6 pt-8 gap-1"
        >
          {navLinks.map((link) => {
            const isActive = isHome && activeSection === link.sectionId;
            const href = link.anchor
              ? isHome
                ? `#${link.anchor}`
                : `/#${link.anchor}`
              : "/";
            return (
              <Link
                key={link.sectionId}
                href={href}
                className={`font-body text-[18px] font-medium py-3.5 border-b border-mist transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green focus-visible:ring-offset-2 ${
                  isActive
                    ? "text-forest-green"
                    : "text-charcoal/80 hover:text-forest-green"
                }`}
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            );
          })}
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
