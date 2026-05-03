"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const ease = [0.25, 0.46, 0.45, 0.94] as const;

const steps = [
  {
    number: "01",
    title: "Apply Online",
    body: "Complete our simple form in minutes from any device. No paperwork upfront — just the basics about you and what you're after.",
    bullets: [
      "Takes under 5 minutes",
      "No credit check upfront",
      "Apply from any device",
    ],
    image:
      "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=900&h=700&fit=crop&crop=center&auto=format&q=80",
    imageAlt: "Person completing a finance application on a laptop",
    bg: "bg-white border border-mist",
  },
  {
    number: "02",
    title: "Get Approved",
    body: "Our NZ-based team reviews your application and gets back to you — most decisions within 24 hours. We compare across our lending panel to find your best fit.",
    bullets: [
      "Decisions in as little as 1 hour",
      "Multiple lenders compared for you",
      "No obligation to proceed",
    ],
    image:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=900&h=700&fit=crop&crop=center&auto=format&q=80",
    imageAlt: "Finance advisor shaking hands with a client after loan approval",
    bg: "bg-frost border border-mist",
  },
  {
    number: "03",
    title: "Drive Away",
    body: "Sign your finance agreement and collect your vehicle. We handle all lender paperwork so you can focus on the open road ahead.",
    bullets: [
      "We handle all lender paperwork",
      "Choose your settlement date",
      "Full support throughout",
    ],
    image:
      "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=900&h=700&fit=crop&crop=center&auto=format&q=80",
    imageAlt: "Premium vehicle ready for collection after finance settlement",
    bg: "bg-white border border-mist",
  },
];

function StepCard({ step, i }: { step: (typeof steps)[number]; i: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const photoLeft = i % 2 === 0;

  return (
    <motion.article
      ref={ref}
      key={step.number}
      className={`relative rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-2 min-h-[400px] lg:min-h-[440px] shadow-[0_4px_32px_rgba(27,77,46,0.07)] ${step.bg}`}
      initial={{ opacity: 0, y: 48 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease }}
    >
      {/* Junction badge */}
      <div
        aria-hidden="true"
        className="hidden lg:flex absolute z-20 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-gold items-center justify-center ring-[3px] ring-white shadow-[0_4px_20px_rgba(201,162,39,0.45)]"
      >
        <span className="font-body text-[12px] font-bold text-midnight tracking-wider">
          {step.number}
        </span>
      </div>

      {/* Photo panel */}
      <motion.div
        className={`relative h-[260px] lg:h-auto ${photoLeft ? "lg:order-1" : "lg:order-2"}`}
        initial={{ opacity: 0, x: photoLeft ? -32 : 32 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.1, ease }}
      >
        <Image
          src={step.image}
          alt={step.imageAlt}
          fill
          loading="lazy"
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 640px"
        />
        <div
          aria-hidden="true"
          className={`absolute inset-0 ${photoLeft ? "bg-gradient-to-r from-transparent via-transparent to-black/15" : "bg-gradient-to-l from-transparent via-transparent to-black/15"}`}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-forest-green/20 via-transparent to-transparent"
        />
      </motion.div>

      {/* Content panel */}
      <motion.div
        className={`relative p-8 lg:p-12 xl:p-14 flex flex-col justify-center ${photoLeft ? "lg:order-2" : "lg:order-1"}`}
        initial={{ opacity: 0, x: photoLeft ? 32 : -32 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.15, ease }}
      >
        <span
          aria-hidden="true"
          className="absolute -top-3 right-4 lg:right-8 font-heading text-[130px] lg:text-[160px] font-bold text-forest-green/[0.045] leading-none select-none pointer-events-none"
        >
          {step.number}
        </span>
        <div
          aria-hidden="true"
          className={`hidden lg:block absolute top-8 bottom-8 w-px ${photoLeft ? "left-0" : "right-0"}`}
          style={{
            background:
              "linear-gradient(180deg, transparent 0%, rgba(201,162,39,0.45) 25%, rgba(201,162,39,0.45) 75%, transparent 100%)",
          }}
        />

        <div className="relative z-10 flex items-center gap-2 mb-5">
          <span
            className="w-5 h-[2px] rounded-full bg-gold/60"
            aria-hidden="true"
          />
          <span className="font-body text-[11px] font-semibold text-gold tracking-[0.1em] uppercase">
            Step {step.number}
          </span>
        </div>
        <h3 className="relative z-10 font-heading text-[28px] lg:text-[36px] font-bold text-charcoal leading-[1.1] mb-4">
          {step.title}
        </h3>
        <p className="relative z-10 font-body text-[15px] text-sage leading-[1.7] mb-7 max-w-[400px]">
          {step.body}
        </p>
        <ul className="relative z-10 flex flex-col gap-2.5">
          {step.bullets.map((bullet) => (
            <li key={bullet} className="flex items-center gap-2.5">
              <CheckCircle2
                size={15}
                className="text-gold shrink-0"
                aria-hidden="true"
              />
              <span className="font-body text-[13px] text-sage">{bullet}</span>
            </li>
          ))}
        </ul>
      </motion.div>
    </motion.article>
  );
}

export default function HowItWorksSection() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, amount: 0.3 });

  return (
    <section id="how-it-works" className="bg-white py-20 lg:py-28">
      <div className="max-w-[1280px] mx-auto px-2 lg:px-8">
        {/* Header */}
        <motion.div
          ref={headerRef}
          className="flex flex-col items-center text-center mb-12 lg:mb-16"
          initial={{ opacity: 0, y: 28 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, ease }}
        >
          <div className="inline-flex items-center gap-2 mb-4">
            <span
              className="w-6 h-[2px] rounded-full bg-gold"
              aria-hidden="true"
            />
            <span className="font-body text-[11px] font-semibold text-gold tracking-[0.1em] uppercase">
              3-Step Process
            </span>
            <span
              className="w-6 h-[2px] rounded-full bg-gold"
              aria-hidden="true"
            />
          </div>
          <h2 className="text-balance font-heading text-[34px] lg:text-[46px] font-bold text-charcoal leading-[1.1] tracking-[-0.01em] max-w-xl mb-4">
            From Application to Keys —{" "}
            <span className="relative inline-block text-forest-green">
              In Days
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
          <p className="font-body text-[16px] text-sage leading-[1.65] max-w-md">
            A simple three-step journey designed around you — fast, transparent,
            and fully NZ-based.
          </p>
        </motion.div>

        {/* Editorial cards stack */}
        <div className="flex flex-col gap-4 lg:gap-5">
          {steps.map((step, i) => (
            <StepCard key={step.number} step={step} i={i} />
          ))}
        </div>

        {/* CTA */}
        <div className="flex flex-col items-center mt-14 gap-3">
          <Link
            href="/finance"
            className="inline-flex items-center gap-2 font-body text-[15px] font-semibold text-warm-white bg-forest-green px-7 py-3.5 rounded-md hover:bg-emerald-green transition-colors duration-200 group shadow-[0_4px_16px_rgba(27,77,46,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green focus-visible:ring-offset-2"
          >
            Apply Now — It Only Takes Minutes
            <ArrowRight
              size={15}
              aria-hidden="true"
              className="group-hover:translate-x-0.5 transition-transform duration-200"
            />
          </Link>
          <p className="font-body text-[12px] text-sage">
            *Terms &amp; Conditions and Lending Criteria apply
          </p>
        </div>
      </div>
    </section>
  );
}
