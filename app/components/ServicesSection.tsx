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
    href: "/car-finance",
    featured: true,
    badge: "Most Popular",
    image:
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=700&h=520&fit=crop&crop=center&auto=format&q=80",
    imageAlt: "Happy family with new car keys at a dealership",
  },
  {
    title: "Personal Loans",
    description:
      "Quick approvals and flexible repayment terms for whatever life throws your way.",
    icon: Wallet,
    href: "/personal-loans",
    featured: false,
    badge: null,
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=700&h=520&fit=crop&crop=center&auto=format&q=80",
    imageAlt: "Person reviewing loan options on a laptop",
  },
  {
    title: "Insurance",
    description:
      "Comprehensive coverage at competitive rates so you drive away with complete peace of mind.",
    icon: ShieldCheck,
    href: "/insurance",
    featured: false,
    badge: null,
    image:
      "https://images.unsplash.com/photo-1560472355-536de3962603?w=700&h=520&fit=crop&crop=center&auto=format&q=80",
    imageAlt: "Couple reviewing insurance documents with an advisor",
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
        {/* Section header */}
        <motion.div
          className="flex flex-col items-center text-center mb-14"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.65, ease }}
        >
          <div className="inline-flex items-center gap-2 mb-4">
            <Car size={14} className="text-gold" aria-hidden="true" />
            <span className="font-body text-[11px] font-semibold text-gold tracking-[0.1em] uppercase">
              Our Services
            </span>
          </div>
          <h2 className="text-balance font-heading text-[34px] lg:text-[46px] font-bold text-charcoal leading-[1.1] tracking-[-0.01em] max-w-lg">
            Comprehensive Finance Solutions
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

                  {/* Service title on photo */}
                  <div className="absolute bottom-0 left-0 right-0 px-5 pb-3">
                    <h3 className="font-heading text-[22px] font-bold text-white drop-shadow-sm">
                      {service.title}
                    </h3>
                  </div>
                </div>

                {/* Content panel — overlaps photo with negative margin */}
                <div className="relative -mt-0 mx-3 bg-white rounded-b-2xl rounded-t-xl px-5 pt-5 pb-6 shadow-[0_8px_28px_rgba(27,77,46,0.09)] group-hover:shadow-[0_16px_48px_rgba(27,77,46,0.14)] transition-shadow duration-300 flex flex-col flex-1 -translate-y-4">
                  <div className="flex items-start gap-3.5 mb-5">
                    <div
                      className="w-10 h-10 rounded-xl bg-forest-green/8 flex items-center justify-center shrink-0"
                      aria-hidden="true"
                    >
                      <Icon
                        size={19}
                        className="text-forest-green"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="font-body text-[14px] text-sage leading-[1.65] pt-1">
                      {service.description}
                    </p>
                  </div>

                  <div
                    className="border-t border-mist mb-4 mt-auto"
                    aria-hidden="true"
                  />

                  <Link
                    href={service.href}
                    className="inline-flex items-center gap-1.5 font-body text-[14px] font-semibold text-forest-green hover:text-emerald-green transition-colors duration-150 group/link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green focus-visible:ring-offset-2 rounded-sm"
                    aria-label={`Learn more about ${service.title}`}
                  >
                    Learn More
                    <ArrowRight
                      size={14}
                      aria-hidden="true"
                      className="group-hover/link:translate-x-0.5 transition-transform duration-150"
                    />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </motion.div>

        {/* Bottom CTA row */}
        <motion.div
          className="flex items-center justify-center mt-12 gap-3"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={viewport}
          transition={{ duration: 0.6, ease }}
        >
          <span className="font-body text-[14px] text-sage">
            Need help choosing the right product?
          </span>
          <Link
            href="/finance"
            className="font-body text-[14px] font-semibold text-forest-green hover:text-emerald-green transition-colors duration-150 inline-flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green focus-visible:ring-offset-2 rounded-sm"
          >
            Talk to our team
            <ArrowRight size={13} aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
