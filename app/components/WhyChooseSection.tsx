"use client";

import Image from "next/image";
import Link from "next/link";
import SilverFern from "./SilverFern";
import {
  Clock,
  BadgeCheck,
  ShieldCheck,
  Star,
  ArrowRight,
  Users,
  Eye,
  Banknote,
} from "lucide-react";
import { motion } from "framer-motion";

const ease = [0.25, 0.46, 0.45, 0.94] as const;
const spring = { type: "spring", stiffness: 280, damping: 22 } as const;

const bottomCards = [
  {
    icon: Users,
    title: "100% NZ Based",
    body: "Our team lives and works here. We understand NZ roads, NZ lenders, and NZ life.",
  },
  {
    icon: Eye,
    title: "Zero Hidden Fees",
    body: "What we quote is exactly what you pay. No surprises at signing, ever.",
  },
  {
    icon: Banknote,
    title: "Flexible Repayments",
    body: "Weekly, fortnightly, or monthly — structured to fit your income, not a bank's schedule.",
  },
];

const viewport = { once: true, amount: 0.25 } as const;

export default function WhyChooseSection() {
  return (
    <section id="why-choose-us" className="relative bg-white py-20 lg:py-28 overflow-hidden">
      <SilverFern className="absolute -right-24 top-1/2 -translate-y-1/2 w-[500px] lg:w-[600px] opacity-[0.05] text-forest-green pointer-events-none select-none" aria-hidden="true" />
      <div className="max-w-[1280px] mx-auto px-2 lg:px-8">
        {/* Section header */}
        <motion.div
          className="flex flex-col items-center text-center mb-10"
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
              Why Choose Us
            </span>
            <span
              className="w-6 h-[2px] rounded-full bg-gold"
              aria-hidden="true"
            />
          </div>
          <h2 className="text-balance font-heading text-[34px] lg:text-[46px] font-bold text-charcoal leading-[1.1] tracking-[-0.01em] max-w-xl">
            The Finance Partner{" "}
            <span className="relative inline-block text-forest-green">
              Kiwis Actually Trust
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

        {/* Bento grid — row 1 */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5 mb-4 lg:mb-5"
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.12 } },
          }}
        >
          {/* A — Hero card: slide in from left */}
          <motion.div
            className="md:col-span-2 relative rounded-2xl overflow-hidden flex flex-col min-h-[280px] cursor-default"
            variants={{
              hidden: { opacity: 0, x: -56 },
              visible: {
                opacity: 1,
                x: 0,
                transition: { duration: 0.7, ease },
              },
            }}
            whileHover="hovered"
            transition={spring}
          >
            <motion.div
              className="absolute inset-0"
              variants={{ hovered: { scale: 1.04 } }}
              transition={{ duration: 0.5, ease }}
            >
              <Image
                src="/images/why-choose-us-car.avif"
                alt=""
                fill
                className="object-cover"
                aria-hidden="true"
                sizes="(max-width: 768px) 100vw, 66vw"
              />
            </motion.div>
            <div
              aria-hidden="true"
              className="absolute inset-0 z-[1]"
              style={{
                background:
                  "linear-gradient(135deg, rgba(27,77,46,0.96) 0%, rgba(27,77,46,0.90) 45%, rgba(27,77,46,0.72) 100%)",
              }}
            />

            <div className="relative z-10 p-8 lg:p-10 flex flex-col justify-between flex-1">
              <div
                aria-hidden="true"
                className="absolute -right-16 -top-16 w-[280px] h-[280px] rounded-full border border-warm-white/10 pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute -right-8 -top-8 w-[180px] h-[180px] rounded-full border border-warm-white/8 pointer-events-none"
              />
              <motion.div
                aria-hidden="true"
                className="absolute top-8 right-8 w-3 h-3 rounded-full bg-gold/60"
                variants={{
                  hovered: {
                    scale: 1.8,
                    backgroundColor: "rgba(201,162,39,0.9)",
                  },
                }}
                transition={{ duration: 0.3 }}
              />

              <div>
                <div className="inline-flex items-center gap-2 mb-5">
                  <span
                    className="w-4 h-[2px] rounded-full bg-gold/60"
                    aria-hidden="true"
                  />
                  <span className="font-body text-[11px] font-semibold text-gold tracking-[0.1em] uppercase">
                    Built for New Zealanders
                  </span>
                </div>
                <h3 className="font-heading text-[28px] lg:text-[34px] font-bold text-warm-white leading-[1.1] mb-3 max-w-sm">
                  Finance that feels human, not corporate.
                </h3>
                <p className="font-body text-[15px] text-warm-white/65 leading-[1.65] max-w-sm">
                  We cut through the jargon, move fast, and keep it honest —
                  because getting finance should feel like a win, not a
                  headache.
                </p>
              </div>

              <Link
                href="/finance"
                className="mt-8 self-start inline-flex items-center gap-2 font-body text-[14px] font-semibold bg-gold text-midnight px-5 py-3 rounded-md hover:brightness-110 transition-[filter] duration-200 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-forest-green"
              >
                Apply Now
                <ArrowRight
                  size={14}
                  aria-hidden="true"
                  className="group-hover:translate-x-0.5 transition-transform duration-200"
                />
              </Link>
            </div>
          </motion.div>

          {/* B — Social proof: slide in from right + scale */}
          <motion.div
            className="relative rounded-2xl bg-frost border border-mist p-6 flex flex-col min-h-[280px] cursor-default"
            variants={{
              hidden: { opacity: 0, x: 48, scale: 0.94 },
              visible: {
                opacity: 1,
                x: 0,
                scale: 1,
                transition: { duration: 0.65, ease },
              },
            }}
            whileHover="hovered"
            transition={spring}
          >
            {/* Header */}
            <div className="flex items-center gap-2 mb-5">
              <motion.div
                className="w-9 h-9 rounded-full bg-white border border-mist shadow-sm flex items-center justify-center"
                aria-hidden="true"
                variants={{ hovered: { scale: 1.15, rotate: 10 } }}
                transition={spring}
              >
                <Users
                  size={16}
                  className="text-forest-green"
                  aria-hidden="true"
                />
              </motion.div>
              <span className="font-body text-[11px] font-semibold text-sage uppercase tracking-wider">
                Happy Customers
              </span>
            </div>

            {/* Mini testimonial */}
            <div className="bg-white rounded-xl border border-mist px-4 py-3.5 mb-5">
              <p className="font-body text-[13px] text-charcoal leading-[1.6] mb-2.5">
                &ldquo;Got approved the same day. Couldn&apos;t believe how smooth
                the whole process was — highly recommend.&rdquo;
              </p>
              <div className="flex items-center gap-2.5">
                <div className="flex -space-x-2" aria-hidden="true">
                  {[
                    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop&crop=face&auto=format",
                    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=64&h=64&fit=crop&crop=face&auto=format",
                    "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=64&h=64&fit=crop&crop=face&auto=format",
                  ].map((src, i) => (
                    <div
                      key={i}
                      className="w-6 h-6 rounded-full border-2 border-white overflow-hidden relative"
                    >
                      <Image
                        src={src}
                        alt=""
                        fill
                        className="object-cover"
                        sizes="24px"
                      />
                    </div>
                  ))}
                </div>
                <span className="font-body text-[11px] font-semibold text-sage">
                  James T., Auckland
                </span>
              </div>
            </div>

            {/* Stat + rating */}
            <div className="mt-auto">
              <motion.div
                className="font-heading text-[52px] font-bold text-forest-green leading-none mb-1"
                variants={{ hovered: { scale: 1.05, originX: 0 } }}
                transition={spring}
              >
                1,500<span className="text-gold">+</span>
              </motion.div>
              <div className="font-body text-[14px] text-sage mb-4">
                Kiwis financed and driving
              </div>
              <div
                className="flex items-center gap-1"
                role="img"
                aria-label="Rated 4.9 out of 5 stars"
              >
                {[...Array(5)].map((_, i) => (
                  <motion.span
                    key={i}
                    variants={{ hovered: { y: -3, scale: 1.2 } }}
                    transition={{ ...spring, delay: i * 0.05 }}
                  >
                    <Star
                      size={14}
                      className="fill-gold text-gold"
                      aria-hidden="true"
                    />
                  </motion.span>
                ))}
                <span className="font-body text-[13px] font-semibold text-charcoal ml-1.5">
                  4.9/5
                </span>
                <span className="font-body text-[13px] text-sage ml-1">
                  rating
                </span>
              </div>
            </div>

            <div
              className="mt-5 h-[3px] w-10 rounded-full bg-gradient-to-r from-gold to-gold/30"
              aria-hidden="true"
            />
          </motion.div>
        </motion.div>

        {/* Row 2 — three stat cards */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-5 mb-10"
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.12 } },
          }}
        >
          {/* C — 24hr: scale up from centre */}
          <motion.div
            className="rounded-2xl bg-white border border-mist p-6 hover:shadow-[0_8px_28px_rgba(27,77,46,0.08)] hover:border-forest-green/20 transition-shadow transition-colors duration-200 cursor-default"
            variants={{
              hidden: { opacity: 0, scale: 0.82, y: 16 },
              visible: {
                opacity: 1,
                scale: 1,
                y: 0,
                transition: { duration: 0.55, ease },
              },
            }}
            whileHover="hovered"
            transition={spring}
          >
            <motion.div
              className="w-10 h-10 rounded-xl bg-forest-green/8 flex items-center justify-center mb-4"
              aria-hidden="true"
              variants={{
                hovered: {
                  rotate: 180,
                  backgroundColor: "rgba(27,77,46,0.15)",
                },
              }}
              transition={{ duration: 0.4, ease }}
            >
              <Clock
                size={20}
                className="text-forest-green"
                aria-hidden="true"
              />
            </motion.div>
            <motion.div
              className="font-heading text-[42px] font-bold text-forest-green leading-none mb-1"
              variants={{ hovered: { x: 4 } }}
              transition={spring}
            >
              24<span className="text-[28px]">hrs</span>
            </motion.div>
            <div className="font-body text-[13px] font-semibold text-charcoal mb-1">
              Average Approval Time
            </div>
            <div className="font-body text-[13px] text-sage leading-[1.55]">
              Most decisions made within one business day — no long waits.
            </div>
          </motion.div>

          {/* D — 0% Deposit: rotate + rise */}
          <motion.div
            className="rounded-2xl bg-white border border-mist p-6 hover:shadow-[0_8px_28px_rgba(27,77,46,0.08)] hover:border-forest-green/20 transition-shadow transition-colors duration-200 cursor-default"
            variants={{
              hidden: { opacity: 0, rotate: -4, y: 28 },
              visible: {
                opacity: 1,
                rotate: 0,
                y: 0,
                transition: { duration: 0.6, ease },
              },
            }}
            whileHover="hovered"
            transition={spring}
          >
            <motion.div
              className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center mb-4"
              aria-hidden="true"
              variants={{ hovered: { y: -5, scale: 1.2 } }}
              transition={{ type: "spring", stiffness: 400, damping: 12 }}
            >
              <BadgeCheck size={20} className="text-gold" aria-hidden="true" />
            </motion.div>
            <motion.div
              className="font-heading text-[42px] font-bold text-charcoal leading-none mb-1"
              variants={{ hovered: { scale: 1.06, originX: 0, originY: 0 } }}
              transition={spring}
            >
              0<span className="text-gold text-[28px]">%</span>
            </motion.div>
            <div className="font-body text-[13px] font-semibold text-charcoal mb-1">
              Deposit Options
            </div>
            <div className="font-body text-[13px] text-sage leading-[1.55]">
              Drive away sooner — zero deposit finance available on most
              vehicles.
            </div>
          </motion.div>

          {/* E — Satisfaction: slide from right + rotate */}
          <motion.div
            className="rounded-2xl overflow-hidden relative cursor-default"
            variants={{
              hidden: { opacity: 0, x: 48, rotate: 3 },
              visible: {
                opacity: 1,
                x: 0,
                rotate: 0,
                transition: { duration: 0.6, ease },
              },
            }}
            whileHover="hovered"
            transition={spring}
          >
            <motion.div
              className="absolute inset-0"
              variants={{ hovered: { scale: 1.06 } }}
              transition={{ duration: 0.5, ease }}
            >
              <Image
                src="/images/why-choose-us-people.avif"
                alt=""
                fill
                className="object-cover"
                aria-hidden="true"
                sizes="(max-width: 640px) 100vw, 33vw"
              />
            </motion.div>
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-deep-grove/85 z-[1]"
            />

            <div className="relative z-10 p-6">
              <div
                aria-hidden="true"
                className="absolute -right-8 -bottom-8 w-32 h-32 rounded-full border border-warm-white/5 pointer-events-none"
              />
              <motion.div
                className="w-10 h-10 rounded-xl bg-gold/15 flex items-center justify-center mb-4"
                aria-hidden="true"
                variants={{ hovered: { scale: 1.25, rotate: -10 } }}
                transition={{ type: "spring", stiffness: 350, damping: 14 }}
              >
                <ShieldCheck
                  size={20}
                  className="text-gold"
                  aria-hidden="true"
                />
              </motion.div>
              <motion.div
                className="font-heading text-[42px] font-bold text-gold leading-none mb-1"
                variants={{ hovered: { x: 3 } }}
                transition={spring}
              >
                98<span className="text-[28px]">%</span>
              </motion.div>
              <div className="font-body text-[13px] font-semibold text-warm-white mb-1">
                Satisfaction Rate
              </div>
              <div className="font-body text-[13px] text-warm-white/50 leading-[1.55]">
                Based on post-settlement customer surveys.
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom — 3 feature strips */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-3 gap-3"
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.12 } },
          }}
        >
          {bottomCards.map((card, i) => {
            const Icon = card.icon;
            const cardVariants = [
              {
                hidden: { opacity: 0, x: -32 },
                visible: {
                  opacity: 1,
                  x: 0,
                  transition: { duration: 0.5, ease },
                },
              },
              {
                hidden: { opacity: 0, y: 32, scale: 0.9 },
                visible: {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: { duration: 0.5, ease },
                },
              },
              {
                hidden: { opacity: 0, x: 32 },
                visible: {
                  opacity: 1,
                  x: 0,
                  transition: { duration: 0.5, ease },
                },
              },
            ];
            return (
              <motion.div
                key={card.title}
                className="flex items-start gap-4 p-5 rounded-xl border border-mist bg-frost hover:border-forest-green/25 hover:bg-forest-green/[0.025] transition-colors duration-200 cursor-default"
                variants={cardVariants[i]}
                whileHover="hovered"
                transition={spring}
              >
                <motion.div
                  className="w-9 h-9 rounded-lg bg-white border border-mist shadow-sm flex items-center justify-center shrink-0"
                  aria-hidden="true"
                  variants={{
                    hovered: {
                      scale: 1.18,
                      rotate: 8,
                      borderColor: "rgba(27,77,46,0.3)",
                    },
                  }}
                  transition={spring}
                >
                  <Icon
                    size={17}
                    className="text-forest-green"
                    aria-hidden="true"
                  />
                </motion.div>
                <motion.div
                  variants={{ hovered: { x: 3 } }}
                  transition={spring}
                >
                  <div className="font-body text-[14px] font-semibold text-charcoal mb-1">
                    {card.title}
                  </div>
                  <div className="font-body text-[13px] text-sage leading-[1.55]">
                    {card.body}
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
