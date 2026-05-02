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

const features = [
  {
    icon: Zap,
    title: "Fast 24-Hour Decisions",
    body: "No waiting weeks for an answer. Most applications are assessed and approved within one business day.",
  },
  {
    icon: Banknote,
    title: "0% Deposit Options",
    body: "Drive away sooner. We offer zero-deposit finance on most vehicles so you keep more cash in your pocket.",
  },
  {
    icon: Users,
    title: "100% NZ Based Team",
    body: "Real people, local knowledge. Our team understands the New Zealand market and your unique situation.",
  },
  {
    icon: Eye,
    title: "No Hidden Fees",
    body: "Complete transparency from day one. What we quote is what you pay — no nasty surprises down the road.",
  },
  {
    icon: ShieldCheck,
    title: "Flexible Repayment Terms",
    body: "Repayments structured around your life, not a rigid template. Weekly, fortnightly, or monthly — your call.",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="bg-white py-20 lg:py-28">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* ── Left — photo ── */}
          <div className="relative flex justify-center lg:justify-start order-2 lg:order-1">
            {/* Decorative bg shape */}
            <div className="absolute -left-4 -bottom-4 w-[85%] h-[90%] rounded-2xl bg-frost" aria-hidden="true" />

            {/* Main image */}
            <div className="relative w-full max-w-[480px] aspect-[3/3.8] rounded-2xl overflow-hidden shadow-[0_16px_48px_rgba(27,77,46,0.12)] z-10">
              <Image
                src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&h=1000&fit=crop&crop=center&auto=format&q=80"
                alt="New Zealander driving their financed vehicle on an open road"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 480px"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-green/30 via-transparent to-transparent" aria-hidden="true" />
            </div>

            {/* Floating years card */}
            <div className="absolute top-8 -right-4 lg:-right-8 z-20 bg-white rounded-xl shadow-[0_8px_28px_rgba(0,0,0,0.10)] p-4 w-[152px]">
              <div className="font-heading text-[42px] font-bold text-forest-green leading-none">
                5+
              </div>
              <div className="font-body text-[13px] text-sage leading-snug mt-1">
                Years helping Kiwis get moving
              </div>
              <div className="mt-3 w-8 h-[2px] bg-gold rounded-full" aria-hidden="true" />
            </div>

            {/* Floating satisfaction card */}
            <div className="absolute -bottom-2 left-4 lg:left-0 z-20 bg-deep-grove rounded-xl shadow-[0_8px_28px_rgba(0,0,0,0.15)] px-4 py-3 flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-gold/15 flex items-center justify-center shrink-0" aria-hidden="true">
                <ShieldCheck size={16} className="text-gold" aria-hidden="true" />
              </div>
              <div>
                <div className="font-body text-[13px] font-semibold text-warm-white">
                  98% Satisfaction
                </div>
                <div className="font-body text-[11px] text-warm-white/45">
                  Based on customer reviews
                </div>
              </div>
            </div>
          </div>

          {/* ── Right — content ── */}
          <div className="order-1 lg:order-2">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 mb-5" aria-hidden="true">
              <span className="w-6 h-[2px] bg-gold rounded-full" />
              <span className="font-body text-[11px] font-semibold text-gold tracking-[0.1em] uppercase">
                Why Choose Winstone
              </span>
            </div>

            {/* Headline */}
            <h2 className="text-balance font-heading text-[36px] lg:text-[44px] font-bold text-charcoal leading-[1.1] tracking-[-0.01em] mb-5">
              More Than a Lender —{" "}
              <span className="text-forest-green">A Partner in Your Journey</span>
            </h2>

            {/* Body */}
            <p className="font-body text-[16px] text-sage leading-[1.7] mb-8 max-w-[480px]">
              At Winstone Finance, we believe getting a loan shouldn&apos;t feel
              like an interrogation. We&apos;re a New Zealand team that takes the
              time to understand your goals and structure finance that actually
              works for your life — not just a box we tick.
            </p>

            {/* Feature list */}
            <ul className="flex flex-col gap-5 mb-10">
              {features.map((f) => {
                const Icon = f.icon;
                return (
                  <li key={f.title} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-forest-green/8 flex items-center justify-center shrink-0 mt-0.5" aria-hidden="true">
                      <Icon size={18} className="text-forest-green" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="font-body text-[15px] font-semibold text-charcoal mb-0.5">
                        {f.title}
                      </div>
                      <div className="font-body text-[14px] text-sage leading-[1.6]">
                        {f.body}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            {/* CTA */}
            <Link
              href="/finance"
              className="inline-flex items-center gap-2 font-body text-[15px] font-semibold text-forest-green border-[1.5px] border-forest-green px-6 py-3 rounded-md hover:bg-forest-green hover:text-warm-white transition-colors duration-200 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green focus-visible:ring-offset-2"
            >
              Get Started Today
              <ArrowRight
                size={15}
                aria-hidden="true"
                className="group-hover:translate-x-0.5 transition-transform duration-200"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
