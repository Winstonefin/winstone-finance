import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Star,
  ShieldCheck,
  Clock,
  BadgeCheck,
  ChevronDown,
} from "lucide-react";

const avatars = [
  {
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop&crop=face&auto=format",
    name: "James",
  },
  {
    src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=64&h=64&fit=crop&crop=face&auto=format",
    name: "Sarah",
  },
  {
    src: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=64&h=64&fit=crop&crop=face&auto=format",
    name: "Aroha",
  },
  {
    src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=64&h=64&fit=crop&crop=face&auto=format",
    name: "Mike",
  },
];

const trustItems = [
  "Fast 24-hour approvals",
  "0% deposit options available",
  "No hidden fees — ever",
];

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-frost via-frost to-white flex flex-col pt-[68px] [overflow:clip]">
      {/* Decorative concentric rings */}
      <div
        aria-hidden="true"
        className="absolute -right-48 top-1/2 -translate-y-1/2 pointer-events-none"
      >
        <div className="w-[600px] h-[600px] rounded-full border border-forest-green/[0.07]" />
        <div className="absolute inset-0 -m-16 rounded-full border border-forest-green/[0.05]" />
        <div className="absolute inset-0 -m-32 rounded-full border border-forest-green/[0.03]" />
        <div className="absolute inset-0 -m-52 rounded-full border border-forest-green/[0.02]" />
      </div>

      <div className="relative max-w-[1280px] mx-auto w-full px-6 lg:px-8 flex-1 flex">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 w-full">
          {/* ── Left column ── */}
          <div className="flex flex-col justify-center py-12 lg:py-20">
            {/* Eyebrow tag */}
            <div className="inline-flex items-center gap-2.5 self-start bg-white border border-mist rounded-full pl-2 pr-4 py-1.5 mb-7 shadow-sm">
              <span
                className="w-5 h-5 rounded-full bg-emerald-green/10 flex items-center justify-center"
                aria-hidden="true"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-green animate-pulse motion-reduce:animate-none" />
              </span>
              <span className="font-body text-[12px] font-semibold text-forest-green tracking-[0.05em] uppercase">
                NZ&apos;s Trusted Finance Partner
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-balance font-heading text-[46px] lg:text-[60px] font-bold text-charcoal leading-[1.06] tracking-[-0.02em] mb-6">
              Affordable Finance,{" "}
              <span className="relative inline-block text-forest-green">
                Made Simple
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1.5 left-0 right-0 h-[3px] rounded-full"
                  style={{
                    background:
                      "linear-gradient(90deg, #C9A227 0%, #e8bc3a 100%)",
                  }}
                />
              </span>
            </h1>

            {/* Subtext */}
            <p className="font-body text-[17px] text-sage leading-[1.7] mb-7 max-w-[440px]">
              Winstone Finance streamlines car loans, personal loans, and
              insurance — with fast approvals and flexible terms tailored for
              every New Zealander.
            </p>

            {/* Trust checklist */}
            <ul
              className="flex flex-col gap-2.5 mb-8"
              aria-label="Key benefits"
            >
              {trustItems.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span
                    className="w-5 h-5 rounded-full bg-forest-green flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    <svg
                      width="10"
                      height="8"
                      viewBox="0 0 10 8"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M1 4L3.5 6.5L9 1"
                        stroke="white"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className="font-body text-[14px] font-medium text-charcoal">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 mb-10">
              <Link
                href="/finance"
                className="inline-flex items-center justify-center gap-2 font-body text-[15px] font-semibold tracking-[0.01em] bg-gold text-midnight px-7 py-[14px] rounded-md hover:brightness-110 transition-[filter] duration-200 group shadow-[0_4px_20px_rgba(201,162,39,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
              >
                Apply Now
                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="group-hover:translate-x-0.5 transition-transform duration-200"
                />
              </Link>
              <Link
                href="#calculator"
                className="inline-flex items-center justify-center font-body text-[15px] font-semibold text-forest-green border-[1.5px] border-forest-green/40 bg-white px-7 py-[14px] rounded-md hover:border-forest-green hover:bg-forest-green/5 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green focus-visible:ring-offset-2"
              >
                Loan Calculator
              </Link>
            </div>

            {/* Social proof */}
            <div className="flex items-center gap-5 pt-6 border-t border-mist">
              <div className="flex -space-x-2.5" aria-hidden="true">
                {avatars.map((a) => (
                  <div
                    key={a.name}
                    className="w-9 h-9 rounded-full border-2 border-white overflow-hidden relative shadow-sm"
                  >
                    <Image
                      src={a.src}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="36px"
                    />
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
                    <Star
                      key={i}
                      size={12}
                      className="fill-gold text-gold"
                      aria-hidden="true"
                    />
                  ))}
                  <span
                    className="font-body text-[12px] text-sage ml-1"
                    aria-hidden="true"
                  >
                    4.9/5 Rating
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* ── Right column ── */}
          <div className="relative flex justify-center lg:justify-end items-end">
            {/* Soft ground glow beneath figure */}
            <div
              aria-hidden="true"
              className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[70%] h-20 rounded-full bg-forest-green/10 blur-3xl pointer-events-none"
            />

            {/* 3D PNG figure — bleeds above */}
            <div
              className="relative z-10"
              style={{
                filter:
                  "drop-shadow(0px 60px 80px rgba(27,77,46,0.28)) drop-shadow(0px 20px 30px rgba(27,77,46,0.16))",
              }}
            >
              <Image
                src="/images/hero.png"
                alt="Happy couple holding car keys outside their new vehicle"
                width={620}
                height={800}
                className="w-[460px] lg:w-[580px] h-auto object-contain"
                sizes="(max-width: 1024px) 460px, 580px"
                priority
              />
            </div>

            {/* Floating card — approval time */}
            <div className="absolute -left-4 lg:-left-8 top-16 z-20 bg-white rounded-xl shadow-[0_8px_32px_rgba(27,77,46,0.12)] p-4 w-[160px] border border-mist/60">
              <div className="flex items-center gap-2 mb-2.5">
                <div className="w-8 h-8 rounded-full bg-forest-green/10 flex items-center justify-center shrink-0">
                  <Clock
                    size={14}
                    className="text-forest-green"
                    aria-hidden="true"
                  />
                </div>
                <span className="font-body text-[10px] font-semibold text-sage uppercase tracking-wider">
                  Approval
                </span>
              </div>
              <div className="font-heading text-[30px] font-bold text-forest-green leading-none">
                24hrs
              </div>
              <div className="font-body text-[11px] text-sage mt-1">
                Average decision time
              </div>
              <div
                className="mt-3 h-[3px] w-8 rounded-full bg-gradient-to-r from-gold to-gold/40"
                aria-hidden="true"
              />
            </div>

            {/* Floating card — deposit */}
            <div className="absolute -right-4 lg:-right-6 bottom-28 z-20 bg-white rounded-xl shadow-[0_8px_32px_rgba(27,77,46,0.12)] p-4 w-[180px] border border-mist/60">
              <div className="flex items-center gap-2 mb-2.5">
                <div className="w-8 h-8 rounded-full bg-gold/15 flex items-center justify-center shrink-0">
                  <BadgeCheck
                    size={14}
                    className="text-gold"
                    aria-hidden="true"
                  />
                </div>
                <span className="font-body text-[10px] font-semibold text-sage uppercase tracking-wider">
                  Available
                </span>
              </div>
              <div className="font-heading text-[24px] font-bold text-charcoal leading-tight">
                0% Deposit
              </div>
              <div className="font-body text-[11px] text-sage mt-1">
                On most vehicles
              </div>
              <div
                className="mt-3 h-[3px] w-8 rounded-full bg-gradient-to-r from-forest-green to-emerald-green/40"
                aria-hidden="true"
              />
            </div>

            {/* Trust badge */}
            <div className="absolute bottom-20 left-1/2 -translate-x-1/2 lg:translate-x-0 lg:left-auto lg:right-10 z-20 bg-deep-grove/90 backdrop-blur-sm rounded-xl px-3.5 py-2.5 flex items-center gap-2.5 whitespace-nowrap border border-warm-white/5">
              <ShieldCheck
                size={16}
                className="text-gold shrink-0"
                aria-hidden="true"
              />
              <div>
                <div className="font-body text-[12px] font-semibold text-warm-white">
                  100% NZ Based
                </div>
                <div className="font-body text-[10px] text-warm-white/45">
                  Local team, local knowledge
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-charcoal/20"
        aria-hidden="true"
      >
        <span className="font-body text-[10px] tracking-[0.12em] uppercase">
          Scroll
        </span>
        <ChevronDown
          size={14}
          className="animate-bounce motion-reduce:animate-none"
        />
      </div>
    </section>
  );
}
