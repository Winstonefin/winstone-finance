"use client";

import Image from "next/image";
import Link from "next/link";
import { Car, Wallet, ShieldCheck, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const ease = [0.25, 0.46, 0.45, 0.94] as const;

const services = [
  {
    title: "Car Finance",
    description:
      "Get behind the wheel today with 0 deposit options tailored to fit your budget perfectly.",
    icon: Car,

    featured: true,
    badge: "Most Popular",
    image: "/images/service-car-finance.jpg",
    imageAlt: "Happy family with new car keys at a dealership",
  },
  {
    title: "Personal Loans",
    description:
      "Quick approvals and flexible repayment terms for whatever life throws your way.",
    icon: Wallet,

    featured: false,
    badge: null,
    image: "/images/service-personal-loans.jpg",
    imageAlt: "Person reviewing loan options on a laptop",
  },
  {
    title: "Vehicle Insurance",
    description:
      "Comprehensive coverage at competitive rates so you drive away with complete peace of mind.",
    icon: ShieldCheck,

    featured: false,
    badge: null,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop&auto=format",
    imageAlt: "Car protected under umbrella symbolising vehicle insurance coverage",
  },
];

const viewport = { once: true, amount: 0.2 } as const;

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="relative bg-frost py-20 lg:py-28 overflow-hidden"
    >
      {/* Subtle geometric background */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        aria-hidden="true"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='92' viewBox='0 0 80 92'%3E%3Cpolygon fill='none' stroke='%231B4D2E' stroke-width='1.5' points='40 1 79 23 79 69 40 91 1 69 1 23'/%3E%3C/svg%3E")`,
          backgroundSize: "80px 92px",
        }}
      />

      <div className="relative max-w-[1280px] mx-auto px-2 lg:px-8">
        {/* Section header — centered */}
        <motion.div
          className="flex flex-col items-center text-center mb-14"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.65, ease }}
        >
          <div className="inline-flex items-center gap-2 mb-5">
            <span
              className="w-6 h-[2px] rounded-full bg-gold"
              aria-hidden="true"
            />
            <span className="font-body text-[14px] font-semibold text-gold tracking-[0.1em] uppercase">
              What We Offer
            </span>
            <span
              className="w-6 h-[2px] rounded-full bg-gold"
              aria-hidden="true"
            />
          </div>
          <h2 className="text-balance font-heading text-[34px] lg:text-[46px] font-bold text-charcoal leading-[1.1] tracking-[-0.01em] max-w-lg">
            Finance Solutions{" "}
            <span className="relative inline-block text-forest-green">
              Built for Everyone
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
          <p className="font-body text-[16px] text-sage mt-4 max-w-md leading-[1.65]">
            Everything you need to get moving — under one roof, with one team.
          </p>
        </motion.div>

        {/* Cards grid — dimensional layering style */}
        <motion.div
          className="grid md:grid-cols-3 gap-6 lg:gap-7"
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.14 } },
          }}
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.title}
                variants={{
                  hidden: { opacity: 0, y: 36 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.6, ease },
                  },
                }}
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className={`group flex flex-col ${
                  service.featured
                    ? "ring-2 ring-gold/30 ring-offset-2 ring-offset-frost rounded-[20px]"
                    : ""
                }`}
              >
                {/* Photo */}
                <div className="relative h-[270px] rounded-2xl overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    loading="lazy"
                    className="object-cover group-hover:scale-[1.04] transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 33vw, 420px"
                  />
                  {/* Gradient for legibility */}
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent"
                    aria-hidden="true"
                  />

                  {/* Badge */}
                  {service.badge && (
                    <div className="absolute top-4 left-4 bg-gold text-midnight font-body text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
                      {service.badge}
                    </div>
                  )}
                </div>

                {/* Content panel — overlaps photo with negative margin */}
                <div className="relative mx-3 bg-white rounded-b-2xl rounded-t-xl px-5 pt-5 pb-6 shadow-[0_8px_28px_rgba(27,77,46,0.09)] group-hover:shadow-[0_16px_48px_rgba(27,77,46,0.14)] transition-shadow duration-300 flex flex-col flex-1 -translate-y-4">
                  {/* Title + icon row */}
                  <div className="flex items-center gap-3 mb-3">
                    <div
                      className="w-9 h-9 rounded-lg bg-forest-green/8 flex items-center justify-center shrink-0"
                      aria-hidden="true"
                    >
                      <Icon
                        size={17}
                        className="text-forest-green"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="font-heading text-[20px] font-bold text-charcoal leading-tight">
                      {service.title}
                    </h3>
                  </div>

                  <p className="font-body text-[14px] text-sage leading-[1.65]">
                    {service.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </motion.div>

        {/* Bottom — secondary help text */}
        <motion.p
          className="text-center font-body text-[16px] text-sage mt-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={viewport}
          transition={{ duration: 0.6, ease }}
        >
          Not sure which product fits you best?{" "}
          <Link
            href="/finance"
            className="font-semibold text-forest-green hover:text-emerald-green transition-colors duration-150 underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green focus-visible:ring-offset-2 rounded-sm"
          >
            Talk to our team
          </Link>{" "}
          — we&apos;ll point you in the right direction.
        </motion.p>
      </div>
    </section>
  );
}
