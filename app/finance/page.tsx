"use client";

import Image from "next/image";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import ApplicationForm from "./ApplicationForm";
import { motion } from "framer-motion";
import {
  Car,
  Home,
  Globe,
  Banknote,
  Briefcase,
  Clock,
  ShieldCheck,
  Users,
  BadgeCheck,
  Lock,
  Phone,
  Mail,
  Star,
  ArrowRight,
  Check,
  ChevronDown,
} from "lucide-react";

const ease = [0.25, 0.46, 0.45, 0.94] as const;
const viewport = { once: true, amount: 0.18 } as const;

const benefits = [
  "Fast 24-hour approval decisions",
  "0% deposit options available",
  "100% NZ-based team, no overseas call centres",
  "No hidden fees — ever",
];

const avatars = [
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop&crop=face&auto=format",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=64&h=64&fit=crop&crop=face&auto=format",
  "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=64&h=64&fit=crop&crop=face&auto=format",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=64&h=64&fit=crop&crop=face&auto=format",
];

const security = [
  { icon: Lock, label: "256-bit SSL" },
  { icon: ShieldCheck, label: "No credit check" },
  { icon: BadgeCheck, label: "Data stays private" },
];

const eligibility = [
  {
    icon: Car,
    title: "All Licence Types",
    desc: "Learner · Restricted · Full · Overseas",
  },
  {
    icon: Home,
    title: "Residents & Citizens",
    desc: "NZ Citizens · Permanent Residents · Visa Holders",
  },
  {
    icon: Globe,
    title: "All Visa Categories",
    desc: "Work · Refugee · Student · Partner Visa",
  },
  {
    icon: Banknote,
    title: "All Income Groups",
    desc: "Including Govt. Beneficiaries",
  },
  {
    icon: Briefcase,
    title: "All Job Categories",
    desc: "Full Time · Part Time · Casual · Self-Employed",
  },
];

const financeTypes = [
  {
    title: "Car Finance",
    tagline: "0% Deposit Options",
    desc: "Get behind the wheel sooner with flexible car loans tailored to your budget.",
    image:
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600&h=900&fit=crop&crop=center&auto=format&q=80",
    imageAlt: "Sleek sports car on an open road",
    icon: Car,
    badge: "Most Popular",
  },
  {
    title: "Personal Loans",
    tagline: "Quick Approvals",
    desc: "Home repairs, education, travel — flexible personal loans for every situation.",
    image:
      "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=600&h=900&fit=crop&crop=center&auto=format&q=80",
    imageAlt: "Person reviewing personal finance on a laptop",
    icon: Banknote,
    badge: null,
  },
  {
    title: "Insurance",
    tagline: "Comprehensive Coverage",
    desc: "Competitive insurance packages so you drive away with complete peace of mind.",
    image:
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&h=900&fit=crop&crop=center&auto=format&q=80",
    imageAlt: "Adviser reviewing insurance documents with a client",
    icon: ShieldCheck,
    badge: null,
  },
];

const stats = [
  { value: "1,500+", label: "Kiwis Financed", icon: Users },
  { value: "24hrs", label: "Avg. Approval Time", icon: Clock },
  { value: "0%", label: "Deposit Options", icon: BadgeCheck },
  { value: "98%", label: "Satisfaction Rate", icon: Star },
];

const howItWorks = [
  {
    number: "01",
    title: "Apply Online",
    desc: "Complete our simple 4-step form in under 5 minutes from any device.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=700&h=500&fit=crop&crop=center&auto=format&q=80",
    imageAlt: "Person applying for finance on a laptop",
  },
  {
    number: "02",
    title: "Get Approved",
    desc: "Our NZ-based team reviews your application and responds within 24 hours.",
    image:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=700&h=500&fit=crop&crop=center&auto=format&q=80",
    imageAlt: "Finance advisor approving an application",
  },
  {
    number: "03",
    title: "Drive Away",
    desc: "Sign your agreement and collect your vehicle — it's really that simple.",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=700&h=500&fit=crop&crop=center&auto=format&q=80",
    imageAlt: "Happy customer driving away in their new car",
  },
];

export default function FinancePage() {
  return (
    <>
      <Navbar />

      <main className="pt-[68px]">
        {/* ══════════════════════════════════════════
            HERO — full-width, image background
        ══════════════════════════════════════════ */}
        <section className="relative min-h-[520px] lg:min-h-[560px] flex items-center overflow-hidden">
          {/* Background image */}
          <div className="absolute inset-0" aria-hidden="true">
            <Image
              src="https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=1400&h=800&fit=crop&crop=center&auto=format&q=85"
              alt=""
              fill
              className="object-cover"
              priority
            />
            {/* Mobile: strong dark overlay for readability */}
            <div className="absolute inset-0 bg-gradient-to-b from-forest-green/80 via-forest-green/70 to-deep-grove/90 lg:hidden" />
            {/* Desktop: left-heavy gradient, image shows through on the right */}
            <div className="absolute inset-0 hidden lg:block bg-gradient-to-r from-deep-grove/92 via-forest-green/80 to-forest-green/30" />
          </div>

          {/* Decorative ring — desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full border border-white/[0.05] pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 translate-x-28 w-[700px] h-[700px] rounded-full border border-white/[0.03] pointer-events-none"
          />

          <div className="relative w-full max-w-[1280px] mx-auto px-2 lg:px-8 py-16 lg:py-20">
            <motion.div
              className="max-w-[600px]"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: {
                  transition: { staggerChildren: 0.1, delayChildren: 0.1 },
                },
              }}
            >
              {/* Eyebrow */}
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.5, ease },
                  },
                }}
                className="inline-flex items-center gap-2 mb-5"
              >
                <span
                  className="w-6 h-[2px] rounded-full bg-gold"
                  aria-hidden="true"
                />
                <span className="font-body text-[11px] font-semibold text-gold tracking-[0.1em] uppercase">
                  Finance Application
                </span>
                <span
                  className="w-6 h-[2px] rounded-full bg-gold"
                  aria-hidden="true"
                />
              </motion.div>

              {/* Headline */}
              <motion.h1
                variants={{
                  hidden: { opacity: 0, y: 28 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.65, ease },
                  },
                }}
                className="text-balance font-heading text-[40px] lg:text-[56px] font-bold text-warm-white leading-[1.06] tracking-[-0.02em] mb-5"
              >
                Your Finance <span className="text-gold">Journey</span> Starts
                Here
              </motion.h1>

              {/* Sub-text */}
              <motion.p
                variants={{
                  hidden: { opacity: 0, y: 22 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.6, ease },
                  },
                }}
                className="font-body text-[16px] text-warm-white/75 leading-[1.72] mb-7 max-w-[480px]"
              >
                Complete our simple application in under 5 minutes. Most
                decisions come back within 24 hours — no long waits, no jargon.
              </motion.p>

              {/* Benefits */}
              <motion.ul
                className="flex flex-col gap-2.5 mb-8"
                variants={{
                  hidden: {},
                  visible: { transition: { staggerChildren: 0.07 } },
                }}
              >
                {benefits.map((item) => (
                  <motion.li
                    key={item}
                    variants={{
                      hidden: { opacity: 0, x: -16 },
                      visible: {
                        opacity: 1,
                        x: 0,
                        transition: { duration: 0.4, ease },
                      },
                    }}
                    className="flex items-center gap-3"
                  >
                    <span
                      className="w-5 h-5 rounded-full bg-gold/20 border border-gold/40 flex items-center justify-center shrink-0"
                      aria-hidden="true"
                    >
                      <Check size={10} className="text-gold" />
                    </span>
                    <span className="font-body text-[14px] text-warm-white/85">
                      {item}
                    </span>
                  </motion.li>
                ))}
              </motion.ul>

              {/* CTA + social proof row */}
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.55, ease },
                  },
                }}
                className="flex flex-col sm:flex-row sm:items-center gap-5"
              >
                <a
                  href="#application"
                  className="inline-flex items-center justify-center gap-2 font-body text-[15px] font-semibold bg-gold text-midnight px-7 py-[14px] rounded-md hover:brightness-110 transition-[filter] duration-200 shadow-[0_4px_20px_rgba(201,162,39,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 group self-start"
                >
                  Apply Now — It&apos;s Free
                  <ArrowRight
                    size={15}
                    aria-hidden="true"
                    className="group-hover:translate-x-0.5 transition-transform duration-200"
                  />
                </a>

                {/* Social proof */}
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2" aria-hidden="true">
                    {avatars.map((src, i) => (
                      <div
                        key={i}
                        className="w-8 h-8 rounded-full border-2 border-white/20 overflow-hidden relative"
                      >
                        <Image
                          src={src}
                          alt=""
                          fill
                          className="object-cover"
                          sizes="32px"
                        />
                      </div>
                    ))}
                  </div>
                  <div>
                    <div className="flex items-center gap-1 mb-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={10}
                          className="fill-gold text-gold"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <span className="font-body text-[11px] text-warm-white/55">
                      1,500+ Kiwis financed
                    </span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Scroll cue */}
          <motion.a
            href="#application"
            aria-label="Scroll to application form"
            className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-warm-white/30 hover:text-warm-white/60 transition-colors duration-200 focus-visible:outline-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.2 }}
          >
            <span className="font-body text-[9px] tracking-[0.12em] uppercase">
              Apply
            </span>
            <ChevronDown
              size={14}
              className="animate-bounce motion-reduce:animate-none"
            />
          </motion.a>
        </section>

        {/* ══════════════════════════════════════════
            APPLICATION FORM — full-width centered
        ══════════════════════════════════════════ */}
        <section id="application" className="bg-frost py-12 lg:py-16">
          <div className="max-w-[760px] mx-auto px-2 lg:px-8">
            {/* Section heading */}
            <motion.div
              className="text-center mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewport}
              transition={{ duration: 0.55, ease }}
            >
              <div className="inline-flex items-center gap-2 mb-3 justify-center">
                <span
                  className="w-6 h-[2px] rounded-full bg-gold"
                  aria-hidden="true"
                />
                <span className="font-body text-[11px] font-semibold text-gold tracking-[0.1em] uppercase">
                  Apply Now
                </span>
                <span
                  className="w-6 h-[2px] rounded-full bg-gold"
                  aria-hidden="true"
                />
              </div>
              <h2 className="font-heading text-[28px] lg:text-[34px] font-bold text-charcoal tracking-[-0.01em] mb-2">
                Start Your Application
              </h2>
              <p className="font-body text-[14px] text-sage">
                Takes under 5 minutes. No credit check required to apply.
              </p>
            </motion.div>

            {/* Form card */}
            <motion.div
              className="bg-white rounded-2xl shadow-[0_8px_48px_rgba(27,77,46,0.11)] border border-mist/60 overflow-hidden"
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewport}
              transition={{ duration: 0.65, ease }}
            >
              {/* Card header */}
              <div className="px-6 sm:px-8 lg:px-10 py-5 bg-gradient-to-r from-forest-green to-emerald-green flex items-center justify-between">
                <div>
                  <h3 className="font-heading text-[20px] font-bold text-warm-white leading-tight">
                    Submit Your Details
                  </h3>
                  <p className="font-body text-[12px] text-warm-white/60 mt-0.5">
                    All information is encrypted &amp; kept strictly
                    confidential
                  </p>
                </div>
                <div
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <Lock size={15} className="text-gold" />
                </div>
              </div>

              {/* Form */}
              <div className="p-6 sm:p-8 lg:p-10">
                <ApplicationForm />
              </div>
            </motion.div>

            {/* Security row */}
            <motion.div
              className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={viewport}
              transition={{ duration: 0.5, ease }}
            >
              {security.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-1.5">
                  <Icon
                    size={12}
                    className="text-sage/60 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-body text-[11px] text-sage/70">
                    {label}
                  </span>
                </div>
              ))}
            </motion.div>

            {/* Help row */}
            <motion.div
              className="mt-4 rounded-xl bg-white border border-mist px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewport}
              transition={{ duration: 0.5, ease }}
            >
              <span className="font-body text-[13px] text-sage">
                Need help filling out the form?
              </span>
              <div className="flex items-center gap-5">
                <a
                  href="tel:0800946786"
                  className="inline-flex items-center gap-1.5 group focus-visible:outline-none"
                >
                  <Phone
                    size={13}
                    className="text-forest-green shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-body text-[13px] font-semibold text-charcoal group-hover:text-forest-green transition-colors duration-150">
                    0800 946 786
                  </span>
                </a>
                <a
                  href="mailto:info@winstonefinance.co.nz"
                  className="inline-flex items-center gap-1.5 group focus-visible:outline-none"
                >
                  <Mail
                    size={13}
                    className="text-forest-green shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-body text-[13px] text-sage group-hover:text-charcoal transition-colors duration-150">
                    Email us
                  </span>
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ══════════════════════════════════════════
            SUPPORTING CONTENT — for undecided users
        ══════════════════════════════════════════ */}

        {/* Who Can Apply */}
        <section className="bg-white py-10 border-y border-mist">
          <div className="max-w-[1280px] mx-auto px-2 lg:px-8">
            <motion.p
              className="text-center font-body text-[11px] font-semibold text-gold tracking-[0.1em] uppercase mb-5"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewport}
              transition={{ duration: 0.5, ease }}
            >
              We welcome applications from
            </motion.p>
            <motion.div
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3"
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.1 } },
              }}
            >
              {eligibility.map(({ icon: Icon, title, desc }) => (
                <motion.div
                  key={title}
                  variants={{
                    hidden: { opacity: 0, y: 24 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.5, ease },
                    },
                  }}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="flex flex-col items-center text-center p-4 rounded-xl border border-mist bg-frost hover:border-forest-green/25 hover:bg-forest-green/[0.025] transition-colors duration-200"
                >
                  <div
                    className="w-10 h-10 rounded-xl bg-forest-green/8 flex items-center justify-center mb-3"
                    aria-hidden="true"
                  >
                    <Icon size={18} className="text-forest-green" />
                  </div>
                  <div className="font-body text-[13px] font-semibold text-charcoal mb-1">
                    {title}
                  </div>
                  <div className="font-body text-[11px] text-sage leading-snug">
                    {desc}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* What We Finance */}
        <section className="bg-frost py-14 lg:py-24 overflow-hidden">
          <div className="max-w-[1280px] mx-auto px-2 lg:px-8">
            <motion.div
              className="mb-10 lg:mb-14"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewport}
              transition={{ duration: 0.6, ease }}
            >
              <div className="inline-flex items-center gap-2 mb-4">
                <span
                  className="w-6 h-[2px] rounded-full bg-gold"
                  aria-hidden="true"
                />
                <span className="font-body text-[11px] font-semibold text-gold tracking-[0.1em] uppercase">
                  What We Finance
                </span>
              </div>
              <h2 className="text-balance font-heading text-[30px] lg:text-[42px] font-bold text-charcoal leading-[1.1] tracking-[-0.01em] max-w-lg">
                Finance Tailored{" "}
                <span className="text-forest-green">to Your Life</span>
              </h2>
            </motion.div>

            <motion.div
              className="flex gap-5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden snap-x snap-mandatory pb-4 lg:grid lg:grid-cols-3 lg:overflow-visible lg:snap-none lg:pb-0"
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.14 } },
              }}
            >
              {financeTypes.map((ft) => {
                const Icon = ft.icon;
                return (
                  <motion.article
                    key={ft.title}
                    variants={{
                      hidden: { opacity: 0, y: 40 },
                      visible: {
                        opacity: 1,
                        y: 0,
                        transition: { duration: 0.6, ease },
                      },
                    }}
                    whileHover={{ y: -6, transition: { duration: 0.25 } }}
                    className="shrink-0 w-[78vw] max-w-[300px] snap-center lg:w-auto lg:max-w-none group flex flex-col rounded-2xl overflow-hidden shadow-[0_8px_32px_rgba(27,77,46,0.10)]"
                  >
                    <div className="relative h-[360px] lg:h-[420px] overflow-hidden">
                      <Image
                        src={ft.image}
                        alt={ft.imageAlt}
                        fill
                        loading="lazy"
                        className="object-cover group-hover:scale-[1.04] transition-transform duration-500"
                        sizes="(max-width: 1024px) 80vw, 420px"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent"
                        aria-hidden="true"
                      />
                      {ft.badge && (
                        <div className="absolute top-4 left-4 bg-gold text-midnight font-body text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
                          {ft.badge}
                        </div>
                      )}
                      <div className="absolute bottom-0 left-0 right-0 p-5">
                        <div className="flex items-center gap-2 mb-2">
                          <div
                            className="w-7 h-7 rounded-lg bg-white/15 backdrop-blur-sm flex items-center justify-center shrink-0"
                            aria-hidden="true"
                          >
                            <Icon
                              size={14}
                              className="text-white"
                              aria-hidden="true"
                            />
                          </div>
                          <span className="font-body text-[10px] font-semibold text-gold uppercase tracking-wider">
                            {ft.tagline}
                          </span>
                        </div>
                        <h3 className="font-heading text-[24px] font-bold text-white mb-1.5 drop-shadow-sm">
                          {ft.title}
                        </h3>
                        <p className="font-body text-[13px] text-white/75 leading-snug mb-4">
                          {ft.desc}
                        </p>
                        <a
                          href="#application"
                          className="inline-flex items-center gap-1.5 font-body text-[13px] font-semibold text-white border border-white/30 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-md hover:bg-white/20 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white group/link"
                        >
                          Apply Now
                          <ArrowRight
                            size={13}
                            aria-hidden="true"
                            className="group-hover/link:translate-x-0.5 transition-transform duration-150"
                          />
                        </a>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* Stats strip */}
        <section className="relative py-14 lg:py-20 bg-deep-grove overflow-hidden">
          <div className="absolute inset-0" aria-hidden="true">
            <Image
              src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=1400&h=600&fit=crop&crop=center&auto=format&q=60"
              alt=""
              fill
              className="object-cover opacity-[0.12]"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-deep-grove via-transparent to-deep-grove" />
          </div>
          <div className="relative max-w-[1280px] mx-auto px-2 lg:px-8">
            <motion.div
              className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6"
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.12 } },
              }}
            >
              {stats.map((s) => {
                const Icon = s.icon;
                return (
                  <motion.div
                    key={s.label}
                    variants={{
                      hidden: { opacity: 0, y: 28 },
                      visible: {
                        opacity: 1,
                        y: 0,
                        transition: { duration: 0.55, ease },
                      },
                    }}
                    className="flex flex-col items-center text-center py-6 px-4 rounded-2xl bg-white/[0.04] border border-white/[0.06]"
                  >
                    <div
                      className="w-9 h-9 rounded-xl bg-gold/15 flex items-center justify-center mb-3 shrink-0"
                      aria-hidden="true"
                    >
                      <Icon
                        size={17}
                        className="text-gold"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="font-heading text-[36px] lg:text-[44px] font-bold text-gold leading-none mb-1.5">
                      {s.value}
                    </div>
                    <div className="font-body text-[12px] text-warm-white/55 leading-snug">
                      {s.label}
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* How It Works */}
        <section className="bg-white py-14 lg:py-24 overflow-hidden">
          <div className="max-w-[1280px] mx-auto px-2 lg:px-8">
            <motion.div
              className="text-center mb-10 lg:mb-14"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewport}
              transition={{ duration: 0.6, ease }}
            >
              <div className="inline-flex items-center gap-2 mb-4 justify-center">
                <span
                  className="w-6 h-[2px] rounded-full bg-gold"
                  aria-hidden="true"
                />
                <span className="font-body text-[11px] font-semibold text-gold tracking-[0.1em] uppercase">
                  Simple Process
                </span>
                <span
                  className="w-6 h-[2px] rounded-full bg-gold"
                  aria-hidden="true"
                />
              </div>
              <h2 className="text-balance font-heading text-[30px] lg:text-[42px] font-bold text-charcoal leading-[1.1] tracking-[-0.01em]">
                Ready in{" "}
                <span className="relative inline-block text-forest-green">
                  3 Easy Steps
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1.5 left-0 right-0 h-[3px] rounded-full"
                    style={{
                      background:
                        "linear-gradient(90deg, #C9A227 0%, #e8bc3a 100%)",
                    }}
                  />
                </span>
              </h2>
            </motion.div>

            <motion.div
              className="grid grid-cols-1 sm:grid-cols-3 gap-5 lg:gap-7"
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.15 } },
              }}
            >
              {howItWorks.map((step, i) => (
                <motion.div
                  key={step.number}
                  variants={{
                    hidden: { opacity: 0, y: 36 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.6, ease },
                    },
                  }}
                  className="group relative rounded-2xl overflow-hidden shadow-[0_8px_32px_rgba(27,77,46,0.10)]"
                >
                  <div className="relative h-[220px] overflow-hidden">
                    <Image
                      src={step.image}
                      alt={step.imageAlt}
                      fill
                      loading="lazy"
                      className="object-cover group-hover:scale-[1.04] transition-transform duration-500"
                      sizes="(max-width: 640px) 100vw, 33vw"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
                      aria-hidden="true"
                    />
                    <div
                      className="absolute top-3 right-4 font-heading text-[64px] font-bold text-white/[0.12] leading-none select-none pointer-events-none"
                      aria-hidden="true"
                    >
                      {step.number}
                    </div>
                    <div className="absolute top-4 left-4 w-9 h-9 rounded-full bg-gold flex items-center justify-center shadow-md">
                      <span className="font-body text-[13px] font-bold text-midnight">
                        {i + 1}
                      </span>
                    </div>
                  </div>
                  <div className="bg-white px-5 py-5">
                    <h3 className="font-heading text-[19px] font-bold text-charcoal mb-2">
                      {step.title}
                    </h3>
                    <p className="font-body text-[13px] text-sage leading-[1.6]">
                      {step.desc}
                    </p>
                  </div>
                  {i < howItWorks.length - 1 && (
                    <div
                      className="hidden sm:flex absolute -right-3.5 top-[110px] z-10 w-7 h-7 rounded-full bg-gold items-center justify-center shadow-md"
                      aria-hidden="true"
                    >
                      <ArrowRight size={13} className="text-midnight" />
                    </div>
                  )}
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              className="text-center mt-10"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewport}
              transition={{ duration: 0.5, ease }}
            >
              <a
                href="#application"
                className="inline-flex items-center gap-2 font-body text-[15px] font-semibold bg-forest-green text-warm-white px-7 py-[14px] rounded-md hover:bg-emerald-green transition-colors duration-200 shadow-[0_4px_20px_rgba(27,77,46,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green focus-visible:ring-offset-2 group"
              >
                Begin My Application
                <ArrowRight
                  size={15}
                  aria-hidden="true"
                  className="group-hover:translate-x-0.5 transition-transform duration-200"
                />
              </a>
            </motion.div>
          </div>
        </section>

        <div className="bg-frost border-t border-mist py-6 text-center">
          <p className="font-body text-[12px] text-sage px-6">
            *Terms &amp; Conditions and Lending Criteria apply. Winstone Finance
            Ltd is a Registered Financial Service Provider.
          </p>
        </div>
      </main>

      <Footer />
    </>
  );
}
