import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Star, ShieldCheck, Clock, BadgeCheck, ChevronDown } from "lucide-react";

const avatars = [
  { src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop&crop=face&auto=format", name: "James" },
  { src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=64&h=64&fit=crop&crop=face&auto=format", name: "Sarah" },
  { src: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=64&h=64&fit=crop&crop=face&auto=format", name: "Aroha" },
  { src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=64&h=64&fit=crop&crop=face&auto=format", name: "Mike" },
];

export default function Hero() {
  return (
    <section className="min-h-screen bg-frost flex flex-col justify-center pt-[68px]">
      <div className="max-w-[1280px] mx-auto w-full px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* ── Left column ── */}
          <div className="flex flex-col">
            {/* Eyebrow tag */}
            <div className="inline-flex items-center gap-2 self-start bg-white border border-mist rounded-full px-4 py-1.5 mb-6 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-green" aria-hidden="true" />
              <span className="font-body text-[12px] font-semibold text-forest-green tracking-[0.06em] uppercase">
                NZ&apos;s Trusted Finance Partner
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-balance font-heading text-[44px] lg:text-[58px] font-bold text-charcoal leading-[1.08] tracking-[-0.02em] mb-5">
              Affordable Finance,{" "}
              <span className="text-forest-green">Made Simple</span>
            </h1>

            {/* Subtext */}
            <p className="font-body text-[17px] text-sage leading-[1.7] mb-8 max-w-[460px]">
              Winstone Finance streamlines car loans, personal loans, and
              insurance — with fast approvals and flexible terms tailored for
              every New Zealander.
            </p>

            {/* Quick trust signals */}
            <ul className="flex flex-col gap-2 mb-8" aria-label="Key benefits">
              {["Fast 24-hour approvals", "0% deposit options available", "No hidden fees — ever"].map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-forest-green flex items-center justify-center shrink-0" aria-hidden="true">
                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none" aria-hidden="true">
                      <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <span className="font-body text-[14px] font-medium text-charcoal">{item}</span>
                </li>
              ))}
            </ul>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 mb-10">
              <Link
                href="/finance"
                className="inline-flex items-center justify-center gap-2 font-body text-[15px] font-semibold tracking-[0.01em] bg-gold text-midnight px-7 py-[14px] rounded-md hover:brightness-110 transition-[filter] duration-200 group shadow-[0_4px_16px_rgba(201,162,39,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
              >
                Apply Now
                <ArrowRight size={16} aria-hidden="true" className="group-hover:translate-x-0.5 transition-transform duration-200" />
              </Link>
              <Link
                href="#calculator"
                className="inline-flex items-center justify-center font-body text-[15px] font-semibold text-forest-green border-[1.5px] border-forest-green px-7 py-[14px] rounded-md hover:bg-forest-green hover:text-warm-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green focus-visible:ring-offset-2"
              >
                Loan Calculator
              </Link>
            </div>

            {/* Social proof */}
            <div className="flex items-center gap-5 pt-6 border-t border-mist">
              {/* Avatars */}
              <div className="flex -space-x-2.5" aria-hidden="true">
                {avatars.map((a) => (
                  <div key={a.name} className="w-9 h-9 rounded-full border-2 border-white overflow-hidden relative">
                    <Image src={a.src} alt="" fill className="object-cover" sizes="36px" />
                  </div>
                ))}
              </div>

              <div>
                <div className="font-body text-[14px] font-semibold text-charcoal">
                  1,500+ Happy Kiwis
                </div>
                <div
                  className="flex items-center gap-1 mt-0.5"
                  role="img"
                  aria-label="Rated 4.9 out of 5 stars"
                >
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={12} className="fill-gold text-gold" aria-hidden="true" />
                  ))}
                  <span className="font-body text-[12px] text-sage ml-1" aria-hidden="true">
                    4.9/5 Rating
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* ── Right column ── */}
          <div className="relative flex justify-center lg:justify-end">
            {/* Main photo */}
            <div className="relative w-full max-w-[520px] aspect-[4/4.5] rounded-2xl overflow-hidden shadow-[0_24px_64px_rgba(27,77,46,0.14)]">
              <Image
                src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=900&h=1000&fit=crop&crop=center&auto=format&q=80"
                alt="Happy couple holding car keys outside their new vehicle"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 520px"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-green/20 via-transparent to-transparent" aria-hidden="true" />
            </div>

            {/* Floating card — approval time */}
            <div className="absolute -left-4 lg:-left-10 top-8 bg-white rounded-xl shadow-[0_8px_32px_rgba(0,0,0,0.10)] p-4 w-[168px]">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-full bg-forest-green/10 flex items-center justify-center shrink-0">
                  <Clock size={14} className="text-forest-green" aria-hidden="true" />
                </div>
                <span className="font-body text-[11px] font-semibold text-sage uppercase tracking-wider">
                  Approval Time
                </span>
              </div>
              <div className="font-heading text-[28px] font-bold text-forest-green leading-none">
                24hrs
              </div>
              <div className="font-body text-[12px] text-sage mt-1">
                Average decision time
              </div>
            </div>

            {/* Floating card — deposit */}
            <div className="absolute -right-4 lg:-right-6 bottom-10 bg-white rounded-xl shadow-[0_8px_32px_rgba(0,0,0,0.10)] p-4 w-[192px]">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-full bg-gold/15 flex items-center justify-center shrink-0">
                  <BadgeCheck size={14} className="text-gold" aria-hidden="true" />
                </div>
                <span className="font-body text-[11px] font-semibold text-sage uppercase tracking-wider">
                  Quick check
                </span>
              </div>
              <div className="font-heading text-[22px] font-bold text-charcoal leading-tight">
                0% Deposit
              </div>
              <div className="font-body text-[12px] text-sage mt-1">
                Options available on most vehicles
              </div>
            </div>

            {/* Trust badge */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 lg:translate-x-0 lg:left-auto lg:right-12 bg-deep-grove/90 backdrop-blur-sm rounded-xl px-4 py-3 flex items-center gap-3 whitespace-nowrap">
              <ShieldCheck size={18} className="text-gold shrink-0" aria-hidden="true" />
              <div>
                <div className="font-body text-[12px] font-semibold text-warm-white">
                  100% NZ Based
                </div>
                <div className="font-body text-[11px] text-warm-white/50">
                  Local team, local knowledge
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="flex flex-col items-center gap-1 pb-8 text-charcoal/25" aria-hidden="true">
        <span className="font-body text-[10px] tracking-[0.1em] uppercase">Scroll</span>
        <ChevronDown size={14} className="animate-bounce motion-reduce:animate-none" />
      </div>
    </section>
  );
}
