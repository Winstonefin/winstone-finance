import Image from "next/image";
import Link from "next/link";
import { Clock, BadgeCheck, ShieldCheck, Star, ArrowRight, Users, Eye, Banknote } from "lucide-react";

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

export default function WhyChooseSection() {
  return (
    <section id="why-choose-us" className="bg-white py-20 lg:py-28">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">

        {/* Section header */}
        <div className="flex flex-col items-center text-center mb-10">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="w-6 h-[2px] rounded-full bg-gold" aria-hidden="true" />
            <span className="font-body text-[11px] font-semibold text-gold tracking-[0.1em] uppercase">
              Why Choose Us
            </span>
            <span className="w-6 h-[2px] rounded-full bg-gold" aria-hidden="true" />
          </div>
          <h2 className="text-balance font-heading text-[34px] lg:text-[46px] font-bold text-charcoal leading-[1.1] tracking-[-0.01em] max-w-xl">
            The Finance Partner{" "}
            <span className="relative inline-block text-forest-green">
              Kiwis Actually Trust
              <span
                aria-hidden="true"
                className="absolute -bottom-1.5 left-0 right-0 h-[3px] rounded-full"
                style={{ background: "linear-gradient(90deg, #C9A227 0%, #e8bc3a 100%)" }}
              />
            </span>
          </h2>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5 mb-4 lg:mb-5">

          {/* A — Hero card (open road bg image, 2 cols) */}
          <div className="md:col-span-2 relative rounded-2xl overflow-hidden flex flex-col min-h-[280px]">
            {/* Background image */}
            <Image
              src="https://images.unsplash.com/photo-1469285994282-454ceb49e63c?w=1000&h=560&fit=crop&crop=center&auto=format&q=80"
              alt=""
              fill
              className="object-cover"
              aria-hidden="true"
              sizes="(max-width: 768px) 100vw, 66vw"
            />
            {/* Diagonal overlay — lighter at top-right so the road peeks through */}
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(135deg, rgba(27,77,46,0.96) 0%, rgba(27,77,46,0.90) 45%, rgba(27,77,46,0.72) 100%)",
              }}
            />

            {/* Content layer */}
            <div className="relative z-10 p-8 lg:p-10 flex flex-col justify-between flex-1">
              {/* Decorative rings */}
              <div aria-hidden="true" className="absolute -right-16 -top-16 w-[280px] h-[280px] rounded-full border border-warm-white/10 pointer-events-none" />
              <div aria-hidden="true" className="absolute -right-8 -top-8 w-[180px] h-[180px] rounded-full border border-warm-white/8 pointer-events-none" />
              {/* Gold accent dot */}
              <div aria-hidden="true" className="absolute top-8 right-8 w-3 h-3 rounded-full bg-gold/60" />

              <div>
                <div className="inline-flex items-center gap-2 mb-5">
                  <span className="w-4 h-[2px] rounded-full bg-gold/60" aria-hidden="true" />
                  <span className="font-body text-[11px] font-semibold text-gold tracking-[0.1em] uppercase">
                    Built for New Zealanders
                  </span>
                </div>
                <h3 className="font-heading text-[28px] lg:text-[34px] font-bold text-warm-white leading-[1.1] mb-3 max-w-sm">
                  Finance that feels human, not corporate.
                </h3>
                <p className="font-body text-[15px] text-warm-white/65 leading-[1.65] max-w-sm">
                  We cut through the jargon, move fast, and keep it honest — because getting finance should feel like a win, not a headache.
                </p>
              </div>

              <Link
                href="/finance"
                className="mt-8 self-start inline-flex items-center gap-2 font-body text-[14px] font-semibold bg-gold text-midnight px-5 py-3 rounded-md hover:brightness-110 transition-[filter] duration-200 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-forest-green"
              >
                Apply Now
                <ArrowRight size={14} aria-hidden="true" className="group-hover:translate-x-0.5 transition-transform duration-200" />
              </Link>
            </div>
          </div>

          {/* B — Social proof stat card */}
          <div className="relative rounded-2xl bg-frost border border-mist p-6 flex flex-col min-h-[280px]">
            <div className="flex items-center gap-2 mb-auto">
              <div className="w-9 h-9 rounded-full bg-white border border-mist shadow-sm flex items-center justify-center" aria-hidden="true">
                <Users size={16} className="text-forest-green" aria-hidden="true" />
              </div>
              <span className="font-body text-[11px] font-semibold text-sage uppercase tracking-wider">
                Happy Customers
              </span>
            </div>

            <div className="mt-6">
              <div className="font-heading text-[56px] font-bold text-forest-green leading-none mb-1">
                1,500<span className="text-gold">+</span>
              </div>
              <div className="font-body text-[14px] text-sage mb-4">
                Kiwis financed and driving
              </div>
              <div
                className="flex items-center gap-1"
                role="img"
                aria-label="Rated 4.9 out of 5 stars"
              >
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="fill-gold text-gold" aria-hidden="true" />
                ))}
                <span className="font-body text-[13px] font-semibold text-charcoal ml-1.5">4.9/5</span>
                <span className="font-body text-[13px] text-sage ml-1">rating</span>
              </div>
            </div>

            <div className="mt-5 h-[3px] w-10 rounded-full bg-gradient-to-r from-gold to-gold/30" aria-hidden="true" />
          </div>
        </div>

        {/* Row 2 — three stat/feature cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-5 mb-10">

          {/* C — 24hr Approval */}
          <div className="rounded-2xl bg-white border border-mist p-6 hover:shadow-[0_8px_28px_rgba(27,77,46,0.08)] hover:border-forest-green/20 transition-all duration-200">
            <div className="w-10 h-10 rounded-xl bg-forest-green/8 flex items-center justify-center mb-4" aria-hidden="true">
              <Clock size={20} className="text-forest-green" aria-hidden="true" />
            </div>
            <div className="font-heading text-[42px] font-bold text-forest-green leading-none mb-1">
              24<span className="text-[28px]">hrs</span>
            </div>
            <div className="font-body text-[13px] font-semibold text-charcoal mb-1">Average Approval Time</div>
            <div className="font-body text-[13px] text-sage leading-[1.55]">
              Most decisions made within one business day — no long waits.
            </div>
          </div>

          {/* D — 0% Deposit */}
          <div className="rounded-2xl bg-white border border-mist p-6 hover:shadow-[0_8px_28px_rgba(27,77,46,0.08)] hover:border-forest-green/20 transition-all duration-200">
            <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center mb-4" aria-hidden="true">
              <BadgeCheck size={20} className="text-gold" aria-hidden="true" />
            </div>
            <div className="font-heading text-[42px] font-bold text-charcoal leading-none mb-1">
              0<span className="text-gold text-[28px]">%</span>
            </div>
            <div className="font-body text-[13px] font-semibold text-charcoal mb-1">Deposit Options</div>
            <div className="font-body text-[13px] text-sage leading-[1.55]">
              Drive away sooner — zero deposit finance available on most vehicles.
            </div>
          </div>

          {/* E — Satisfaction (dark card with lifestyle bg image) */}
          <div className="rounded-2xl overflow-hidden relative">
            {/* Background image — happy couple with keys */}
            <Image
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&h=420&fit=crop&crop=faces,center&auto=format&q=80"
              alt=""
              fill
              className="object-cover"
              aria-hidden="true"
              sizes="(max-width: 640px) 100vw, 33vw"
            />
            {/* Deep grove tinted overlay */}
            <div aria-hidden="true" className="absolute inset-0 bg-deep-grove/85" />

            {/* Content */}
            <div className="relative z-10 p-6">
              <div aria-hidden="true" className="absolute -right-8 -bottom-8 w-32 h-32 rounded-full border border-warm-white/5 pointer-events-none" />
              <div className="w-10 h-10 rounded-xl bg-gold/15 flex items-center justify-center mb-4" aria-hidden="true">
                <ShieldCheck size={20} className="text-gold" aria-hidden="true" />
              </div>
              <div className="font-heading text-[42px] font-bold text-gold leading-none mb-1">
                98<span className="text-[28px]">%</span>
              </div>
              <div className="font-body text-[13px] font-semibold text-warm-white mb-1">Satisfaction Rate</div>
              <div className="font-body text-[13px] text-warm-white/50 leading-[1.55]">
                Based on post-settlement customer surveys.
              </div>
            </div>
          </div>
        </div>

        {/* Bottom — 3 feature strips */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {bottomCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="flex items-start gap-4 p-5 rounded-xl border border-mist bg-frost hover:border-forest-green/25 hover:bg-forest-green/[0.025] transition-colors duration-200"
              >
                <div
                  className="w-9 h-9 rounded-lg bg-white border border-mist shadow-sm flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <Icon size={17} className="text-forest-green" aria-hidden="true" />
                </div>
                <div>
                  <div className="font-body text-[14px] font-semibold text-charcoal mb-1">
                    {card.title}
                  </div>
                  <div className="font-body text-[13px] text-sage leading-[1.55]">
                    {card.body}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
