import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const services = [
  { label: "Car Finance", href: "/car-finance" },
  { label: "Personal Loans", href: "/personal-loans" },
  { label: "Insurance", href: "/insurance" },
  { label: "Apply Now", href: "/finance" },
];

const company = [
  { label: "About Us", href: "/#about" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Why Choose Us", href: "/#why-choose-us" },
  { label: "Reviews", href: "/#testimonials" },
];

const legal = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Use", href: "/terms" },
  { label: "Responsible Lending", href: "/responsible-lending" },
];

const hours = [
  { days: "Mon – Fri", time: "9:00 AM – 5:30 PM" },
  { days: "Sat / Sun", time: "9:00 AM – 2:00 PM" },
];

const socialLinks = [
  {
    name: "Facebook",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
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
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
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
      <span className="w-4 h-[1.5px] rounded-full bg-gold/50" aria-hidden="true" />
      <span className="font-body text-[11px] font-semibold text-gold tracking-[0.1em] uppercase">
        {children}
      </span>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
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
      <div aria-hidden="true" className="absolute -right-28 -top-28 w-[500px] h-[500px] rounded-full border border-warm-white/[0.04] pointer-events-none" />
      <div aria-hidden="true" className="absolute -right-14 -top-14 w-[340px] h-[340px] rounded-full border border-warm-white/[0.03] pointer-events-none" />
      {/* Decorative rings — bottom left */}
      <div aria-hidden="true" className="absolute -left-24 -bottom-24 w-[420px] h-[420px] rounded-full border border-warm-white/[0.04] pointer-events-none" />

      {/* Main body */}
      <div className="max-w-[1280px] mx-auto px-2 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">

          {/* Col 1 — Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="inline-block mb-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-midnight rounded-sm">
              <Image
                src="/winston-logo.png"
                alt="Winstone Finance"
                width={600}
                height={171}
                className="h-10 w-auto object-contain brightness-0 invert"
              />
            </Link>
            <p className="font-body text-[13px] text-warm-white/45 leading-[1.7] mb-6 max-w-[240px]">
              Helping New Zealanders get moving with fast, flexible finance — car loans, personal loans, and insurance under one roof.
            </p>
            {/* Social */}
            <div className="flex items-center gap-2">
              {socialLinks.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  aria-label={s.name}
                  className="w-8 h-8 rounded-full border border-warm-white/10 flex items-center justify-center text-warm-white/40 hover:text-warm-white hover:border-warm-white/30 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-midnight"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Col 2 — Services */}
          <div>
            <ColHeading>Services</ColHeading>
            <ul className="flex flex-col gap-3">
              {services.map((s) => (
                <FooterLink key={s.href} href={s.href}>{s.label}</FooterLink>
              ))}
            </ul>
          </div>

          {/* Col 3 — Company */}
          <div>
            <ColHeading>Company</ColHeading>
            <ul className="flex flex-col gap-3">
              {company.map((c) => (
                <FooterLink key={c.href} href={c.href}>{c.label}</FooterLink>
              ))}
            </ul>
          </div>

          {/* Col 4 — Contact & Hours */}
          <div>
            <ColHeading>Contact</ColHeading>
            <ul className="flex flex-col gap-4">
              <li>
                <a
                  href="tel:0278844006"
                  className="flex items-start gap-2.5 group focus-visible:outline-none"
                >
                  <Phone size={13} className="text-gold/70 mt-0.5 shrink-0" aria-hidden="true" />
                  <span className="font-body text-[14px] text-warm-white/50 group-hover:text-warm-white transition-colors duration-150">
                    027 884 4006
                  </span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@winstonefinance.co.nz"
                  className="flex items-start gap-2.5 group focus-visible:outline-none"
                >
                  <Mail size={13} className="text-gold/70 mt-0.5 shrink-0" aria-hidden="true" />
                  <span className="font-body text-[14px] text-warm-white/50 group-hover:text-warm-white transition-colors duration-150">
                    info@winstonefinance.co.nz
                  </span>
                </a>
              </li>
              <li>
                <a
                  href="https://maps.google.com/?q=21+Canal+Road+Avondale+Auckland"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 group focus-visible:outline-none"
                >
                  <MapPin size={13} className="text-gold/70 mt-0.5 shrink-0" aria-hidden="true" />
                  <span className="font-body text-[14px] text-warm-white/50 group-hover:text-warm-white transition-colors duration-150 leading-[1.6]">
                    21 Canal Road, Avondale,<br />Auckland 1026, New Zealand
                  </span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock size={13} className="text-gold/70 mt-0.5 shrink-0" aria-hidden="true" />
                <div className="flex flex-col gap-1">
                  {hours.map((h) => (
                    <div key={h.days} className="flex items-baseline gap-2">
                      <span className="font-body text-[12px] font-semibold text-warm-white/35 w-[58px] shrink-0">{h.days}</span>
                      <span className="font-body text-[13px] text-warm-white/50">{h.time}</span>
                    </div>
                  ))}
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-warm-white/[0.07]">
        <div className="max-w-[1280px] mx-auto px-2 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1">
            <p className="font-body text-[12px] text-warm-white/25">
              © {new Date().getFullYear()} Winstone Finance Ltd. All rights reserved.
            </p>
            <span className="text-warm-white/15 text-[10px]" aria-hidden="true">·</span>
            <p className="font-body text-[12px] text-warm-white/25">
              FSP Registration No. <span className="font-semibold">FSP1012196</span>
            </p>
          </div>
          <nav aria-label="Legal links" className="flex items-center gap-4 flex-wrap justify-center">
            {legal.map((l, i) => (
              <span key={l.href} className="flex items-center gap-4">
                {i > 0 && (
                  <span className="text-warm-white/15 text-[10px]" aria-hidden="true">·</span>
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
