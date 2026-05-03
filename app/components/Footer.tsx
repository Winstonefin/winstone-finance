import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";

const services = [
  { label: "Car Finance", href: "/car-finance" },
  { label: "Personal Loans", href: "/personal-loans" },
  { label: "Insurance", href: "/insurance" },
  { label: "Apply Now", href: "/finance" },
];

const company = [
  { label: "About Us", href: "#about" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Why Choose Us", href: "#why-choose-us" },
  { label: "Reviews", href: "#testimonials" },
  { label: "Contact", href: "/contact" },
];

const legal = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Use", href: "/terms" },
  { label: "Responsible Lending", href: "/responsible-lending" },
];

const socialLinks = [
  {
    name: "Facebook",
    href: "#",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-4 h-4"
        aria-hidden="true"
      >
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "#",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-4 h-4"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "#",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-4 h-4"
        aria-hidden="true"
      >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
];

function ColHeading({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 mb-6">
      <span
        className="w-4 h-[1.5px] rounded-full bg-gold/50"
        aria-hidden="true"
      />
      <span className="font-body text-[11px] font-semibold text-gold tracking-[0.1em] uppercase">
        {children}
      </span>
    </div>
  );
}

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <li>
      <Link
        href={href}
        className="font-body text-[14px] text-warm-white/50 hover:text-warm-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-midnight rounded-sm"
      >
        {children}
      </Link>
    </li>
  );
}

export default function Footer() {
  return (
    <footer className="relative bg-midnight overflow-hidden">
      {/* Decorative rings — top right */}
      <div
        aria-hidden="true"
        className="absolute -right-28 -top-28 w-[500px] h-[500px] rounded-full border border-warm-white/[0.04] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -right-14 -top-14 w-[340px] h-[340px] rounded-full border border-warm-white/[0.03] pointer-events-none"
      />

      {/* Decorative rings — bottom left */}
      <div
        aria-hidden="true"
        className="absolute -left-24 -bottom-24 w-[420px] h-[420px] rounded-full border border-warm-white/[0.04] pointer-events-none"
      />

      {/* Main grid */}
      <div className="relative max-w-[1280px] mx-auto px-2 lg:px-8 pt-16 lg:pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link
              href="/"
              className="inline-block mb-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-midnight rounded-sm"
            >
              <Image
                src="/winston-logo.png"
                alt="Winstone Finance"
                width={600}
                height={171}
                className="h-10 w-auto object-contain brightness-0 invert"
              />
            </Link>
            <p className="font-body text-[14px] text-warm-white/45 leading-[1.75] mb-7 max-w-[260px]">
              Vehicle finance, personal loans, and insurance for New Zealanders
              ready to move forward.
            </p>

            {/* Social icons */}
            <div className="flex gap-2.5">
              {socialLinks.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  aria-label={s.name}
                  className="w-9 h-9 rounded-full border border-warm-white/[0.12] bg-warm-white/[0.04] flex items-center justify-center text-warm-white/45 hover:text-gold hover:border-gold/40 hover:bg-gold/10 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-midnight"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <ColHeading>Services</ColHeading>
            <ul className="flex flex-col gap-3.5">
              {services.map((s) => (
                <FooterLink key={s.href} href={s.href}>
                  {s.label}
                </FooterLink>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <ColHeading>Company</ColHeading>
            <ul className="flex flex-col gap-3.5">
              {company.map((c) => (
                <FooterLink key={c.href} href={c.href}>
                  {c.label}
                </FooterLink>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <ColHeading>Get In Touch</ColHeading>
            <ul className="flex flex-col gap-4 mb-8">
              <li className="flex items-start gap-3">
                <Phone
                  size={15}
                  className="text-gold/70 mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <a
                  href="tel:0800946786"
                  className="font-body text-[14px] text-warm-white/50 hover:text-warm-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-midnight rounded-sm"
                >
                  0800 946 786
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail
                  size={15}
                  className="text-gold/70 mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <a
                  href="mailto:info@winstonefinance.co.nz"
                  className="font-body text-[14px] text-warm-white/50 hover:text-warm-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-midnight rounded-sm"
                >
                  info@winstonefinance.co.nz
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin
                  size={15}
                  className="text-gold/70 mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <span className="font-body text-[14px] text-warm-white/50">
                  Auckland, New Zealand
                </span>
              </li>
            </ul>

            {/* CTA */}
            <Link
              href="/finance"
              className="inline-flex items-center gap-2 font-body text-[13px] font-semibold text-midnight bg-gold px-4 py-2.5 rounded-md hover:brightness-110 transition-[filter] duration-200 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-midnight"
            >
              Apply Now
              <ArrowRight
                size={13}
                aria-hidden="true"
                className="group-hover:translate-x-0.5 transition-transform duration-200"
              />
            </Link>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-warm-white/[0.07]">
        <div className="max-w-[1280px] mx-auto px-2 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
            <p className="font-body text-[12px] text-warm-white/25">
              © {new Date().getFullYear()} Winstone Finance Ltd. All rights
              reserved.
            </p>
            <span
              className="hidden sm:block text-warm-white/15"
              aria-hidden="true"
            >
              ·
            </span>
            <p className="font-body text-[12px] text-warm-white/25">
              Registered Financial Service Provider
            </p>
          </div>
          <nav
            aria-label="Legal links"
            className="flex items-center gap-4 flex-wrap justify-center"
          >
            {legal.map((l, i) => (
              <span key={l.href} className="flex items-center gap-4">
                {i > 0 && (
                  <span
                    className="text-warm-white/15 text-[10px]"
                    aria-hidden="true"
                  >
                    ·
                  </span>
                )}
                <Link
                  href={l.href}
                  className="font-body text-[12px] text-warm-white/30 hover:text-warm-white/60 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-midnight rounded-sm"
                >
                  {l.label}
                </Link>
              </span>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
