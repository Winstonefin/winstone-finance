"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Zap,
  Users,
  ShieldCheck,
  Banknote,
  Eye,
  ArrowRight,
} from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: Zap,
    title: "Fast 24-Hour Decisions",
    body: "Most applications assessed and approved within one business day.",
  },
  {
    icon: Banknote,
    title: "0% Deposit Options",
    body: "Drive away sooner — zero-deposit finance available on most vehicles.",
  },
  {
    icon: Users,
    title: "100% NZ Based Team",
    body: "Real people with local knowledge who understand your situation.",
  },
  {
    icon: Eye,
    title: "No Hidden Fees",
    body: "What we quote is what you pay. Complete transparency, always.",
  },
  {
    icon: ShieldCheck,
    title: "Flexible Repayments",
    body: "Weekly, fortnightly, or monthly — structured around your life, not a template.",
  },
];

const ease = [0.25, 0.46, 0.45, 0.94] as const;
const viewport = { once: true, amount: 0.25 } as const;

export default function AboutSection() {
  return (
    <section id="about" className="bg-white py-20 lg:py-28">
      <div className="max-w-[1280px] mx-auto px-2 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* ── Left — photo ── */}
          <motion.div
            className="relative flex justify-center lg:justify-start order-2 lg:order-1"
            initial={{ opacity: 0, x: -48 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewport}
            transition={{ duration: 0.75, ease }}
          >
            <div
              className="absolute -left-4 -bottom-4 w-[82%] h-[88%] rounded-2xl bg-frost"
              aria-hidden="true"
            />
            <div
              className="absolute top-4 right-0 lg:-right-4 w-[75%] h-[85%] rounded-2xl border-2 border-gold/20"
              aria-hidden="true"
            />

            <div className="relative w-full max-w-[560px] aspect-[3/3.8] rounded-2xl overflow-hidden shadow-[0_20px_56px_rgba(27,77,46,0.14)] z-10">
              <Image
                src="/images/why-choose-us-car.avif"
                alt="New Zealander driving their financed vehicle on an open road"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 460px"
                loading="lazy"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-forest-green/30 via-transparent to-transparent"
                aria-hidden="true"
              />
            </div>

            {/* Floating years card */}
            <motion.div
              className="absolute top-6 -right-4 lg:-right-10 z-20 bg-white rounded-xl shadow-[0_8px_32px_rgba(27,77,46,0.12)] p-4 w-[148px] border border-mist/60"
              initial={{ opacity: 0, x: 20, y: -10 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={viewport}
              transition={{ duration: 0.55, delay: 0.25, ease }}
            >
              <div className="font-heading text-[40px] font-bold text-forest-green leading-none">
                5+
              </div>
              <div className="font-body text-[12px] text-sage leading-snug mt-1.5">
                Years helping Kiwis get moving
              </div>
              <div
                className="mt-3 h-[3px] w-8 rounded-full bg-gradient-to-r from-gold to-gold/30"
                aria-hidden="true"
              />
            </motion.div>

            {/* Floating satisfaction card */}
            <motion.div
              className="absolute -bottom-4 left-2 lg:left-0 z-20 bg-deep-grove rounded-xl shadow-[0_8px_32px_rgba(0,0,0,0.18)] px-4 py-3 flex items-center gap-3 border border-warm-white/5"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewport}
              transition={{ duration: 0.55, delay: 0.35, ease }}
            >
              <div
                className="w-9 h-9 rounded-full bg-gold/15 flex items-center justify-center shrink-0"
                aria-hidden="true"
              >
                <ShieldCheck
                  size={16}
                  className="text-gold"
                  aria-hidden="true"
                />
              </div>
              <div>
                <div className="font-body text-[13px] font-semibold text-warm-white">
                  98% Satisfaction
                </div>
                <div className="font-body text-[11px] text-warm-white/40">
                  Based on customer reviews
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* ── Right — content ── */}
          <motion.div
            className="order-1 lg:order-2"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.09 } },
            }}
          >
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
              <span className="font-body text-[14px] font-semibold text-gold tracking-[0.1em] uppercase">
                Why Choose Winstone
              </span>
            </motion.div>

            <motion.h2
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.6, ease },
                },
              }}
              className="text-balance font-heading text-[34px] lg:text-[42px] font-bold text-charcoal leading-[1.12] tracking-[-0.01em] mb-5"
            >
              Financial Support Beyond Friendship,{" "}
              <span className="text-forest-green">
                When It Matters Most
              </span>
            </motion.h2>

            <motion.p
              variants={{
                hidden: { opacity: 0, y: 16 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.55, ease },
                },
              }}
              className="font-body text-[16px] text-sage leading-[1.7] mb-8 max-w-[460px]"
            >
              At Winstone Finance, we believe getting a loan shouldn&apos;t feel
              like an interview. Our dedicated New Zealand finance specialists
              take the time to understand your needs, goals, and circumstances
              to provide tailored finance solutions that work for your lifestyle
              and future.
            </motion.p>

            <motion.ul
              className="grid sm:grid-cols-2 gap-3 mb-10"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.07 } },
              }}
            >
              {features.map((f, i) => {
                const Icon = f.icon;
                const isLast = i === features.length - 1;
                return (
                  <motion.li
                    key={f.title}
                    variants={{
                      hidden: { opacity: 0, y: 20 },
                      visible: {
                        opacity: 1,
                        y: 0,
                        transition: { duration: 0.45, ease },
                      },
                    }}
                    className={`flex items-start gap-3.5 p-4 rounded-xl border border-mist bg-frost hover:border-forest-green/25 hover:bg-forest-green/[0.025] hover:shadow-[0_2px_12px_rgba(27,77,46,0.06)] transition-all duration-200 ${isLast ? "sm:col-span-2" : ""}`}
                  >
                    <div
                      className="w-9 h-9 rounded-lg bg-white border border-mist flex items-center justify-center shrink-0 shadow-sm"
                      aria-hidden="true"
                    >
                      <Icon
                        size={17}
                        className="text-forest-green"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="font-body text-[14px] font-semibold text-charcoal mb-0.5">
                        {f.title}
                      </div>
                      <div className="font-body text-[13px] text-sage leading-[1.55]">
                        {f.body}
                      </div>
                    </div>
                  </motion.li>
                );
              })}
            </motion.ul>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 12 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.45, ease },
                },
              }}
            >
              <Link
                href="/finance"
                className="inline-flex items-center gap-2 font-body text-[15px] font-semibold text-warm-white bg-forest-green px-6 py-3.5 rounded-md hover:bg-emerald-green transition-colors duration-200 group shadow-[0_4px_16px_rgba(27,77,46,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green focus-visible:ring-offset-2"
              >
                Get Started Today
                <ArrowRight
                  size={15}
                  aria-hidden="true"
                  className="group-hover:translate-x-0.5 transition-transform duration-200"
                />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
