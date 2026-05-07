"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import SilverFern from "./SilverFern";
import Image from "next/image";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    quote:
      "I was nervous about applying for finance, but the Winstone team made it genuinely easy. Approved in under a day, and I drove away in my new Hilux that weekend. Best experience I've had with any lender.",
    name: "Sarah M.",
    location: "Auckland",
    vehicle: "Toyota Hilux",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=faces&auto=format&q=80",
    rating: 5,
  },
  {
    quote:
      "After being declined by my bank, Winstone found me a rate I could actually afford. Transparent the whole way — no hidden costs, no surprises at signing.",
    name: "James K.",
    location: "Wellington",
    vehicle: "Mazda CX-5",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=faces&auto=format&q=80",
    rating: 5,
  },
  {
    quote:
      "As a sole trader I thought finance would be a nightmare. Winstone sorted everything in two days. Highly recommend to anyone who's self-employed.",
    name: "Aroha T.",
    location: "Christchurch",
    vehicle: "Ford Ranger",
    avatar:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=200&h=200&fit=crop&crop=faces&auto=format&q=80",
    rating: 5,
  },
  {
    quote:
      "The repayment plan they built fits perfectly around our household budget. The team actually listened instead of pushing a one-size-fits-all deal.",
    name: "Mike P.",
    location: "Hamilton",
    vehicle: "Toyota RAV4",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=faces&auto=format&q=80",
    rating: 5,
  },
];

function useVisibleCount() {
  const [count, setCount] = useState(1);
  useEffect(() => {
    const update = () => setCount(window.innerWidth >= 1024 ? 3 : 1);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return count;
}

export default function TestimonialsSection() {
  const visibleCount = useVisibleCount();
  const maxIndex = testimonials.length - visibleCount;
  const [current, setCurrent] = useState(0);
  const touchStartX = useRef(0);

  // Keep current in bounds when viewport resizes
  useEffect(() => {
    setCurrent((c) => Math.min(c, maxIndex));
  }, [maxIndex]);

  const prev = useCallback(() => {
    setCurrent((c) => (c <= 0 ? maxIndex : c - 1));
  }, [maxIndex]);

  const next = useCallback(() => {
    setCurrent((c) => (c >= maxIndex ? 0 : c + 1));
  }, [maxIndex]);

  // Auto-advance — timer resets on every current change
  useEffect(() => {
    const id = setInterval(next, 6000);
    return () => clearInterval(id);
  }, [next, current]);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 48) diff > 0 ? next() : prev();
  };

  const slideWidthPct = 100 / visibleCount;
  const translateX = current * slideWidthPct;
  const dotCount = maxIndex + 1;

  return (
    <section
      id="testimonials"
      className="relative bg-forest-green py-20 lg:py-28 overflow-hidden"
    >
      <SilverFern className="absolute -left-16 bottom-0 w-[480px] lg:w-[580px] opacity-[0.07] text-warm-white pointer-events-none select-none" aria-hidden="true" />
      {/* Decorative rings — top right */}
      <div
        aria-hidden="true"
        className="absolute -right-24 -top-24 w-[480px] h-[480px] rounded-full border border-warm-white/[0.06] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -right-12 -top-12 w-[320px] h-[320px] rounded-full border border-warm-white/[0.05] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute right-4 top-4 w-[180px] h-[180px] rounded-full border border-warm-white/[0.04] pointer-events-none"
      />
      {/* Decorative rings — bottom left */}
      <div
        aria-hidden="true"
        className="absolute -left-20 -bottom-20 w-[360px] h-[360px] rounded-full border border-warm-white/[0.05] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -left-8 -bottom-8 w-[220px] h-[220px] rounded-full border border-warm-white/[0.04] pointer-events-none"
      />

      <div className="relative max-w-[1280px] mx-auto px-2 lg:px-8">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-4">
            <span
              className="w-6 h-[2px] rounded-full bg-gold/60"
              aria-hidden="true"
            />
            <span className="font-body text-[11px] font-semibold text-gold tracking-[0.1em] uppercase">
              Customer Reviews
            </span>
            <span
              className="w-6 h-[2px] rounded-full bg-gold/60"
              aria-hidden="true"
            />
          </div>
          <h2 className="text-balance font-heading text-[34px] lg:text-[46px] font-bold text-warm-white leading-[1.1] tracking-[-0.01em] max-w-xl mb-4">
            Real Stories from{" "}
            <span className="relative inline-block text-gold">
              Real Kiwis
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
          <p className="font-body text-[16px] text-warm-white/60 leading-[1.65] max-w-md">
            Over 1,500 Kiwis financed. Here&apos;s what they have to say.
          </p>
        </div>

        {/* Slider track */}
        <div
          className="overflow-hidden"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          aria-roledescription="carousel"
          aria-label="Customer testimonials"
        >
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${translateX}%)` }}
          >
            {testimonials.map((t, i) => (
              <div
                key={t.name}
                style={{ minWidth: `${slideWidthPct}%` }}
                className="px-2"
                role="group"
                aria-roledescription="slide"
                aria-label={`Testimonial ${i + 1} of ${testimonials.length}`}
                aria-hidden={i < current || i >= current + visibleCount}
              >
                <div className="rounded-2xl bg-warm-white/[0.07] border border-warm-white/[0.10] p-6 flex flex-col h-full min-h-[260px] hover:bg-warm-white/[0.10] transition-colors duration-200">
                  {/* Stars */}
                  <div
                    className="flex gap-0.5 mb-4"
                    role="img"
                    aria-label={`Rated ${t.rating} out of 5 stars`}
                  >
                    {[...Array(t.rating)].map((_, si) => (
                      <Star
                        key={si}
                        size={13}
                        className="fill-gold text-gold"
                        aria-hidden="true"
                      />
                    ))}
                  </div>

                  {/* Quote */}
                  <blockquote className="font-body text-[14px] text-warm-white/75 leading-[1.72] line-clamp-5 flex-1 mb-5">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>

                  {/* Divider */}
                  <div
                    className="h-px bg-warm-white/[0.10] mb-4"
                    aria-hidden="true"
                  />

                  {/* Avatar + name */}
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full overflow-hidden ring-1 ring-gold/30 shrink-0">
                      <Image
                        src={t.avatar}
                        alt={t.name}
                        width={40}
                        height={40}
                        className="object-cover"
                        loading="lazy"
                      />
                    </div>
                    <div>
                      <div className="font-body text-[13px] font-semibold text-warm-white">
                        {t.name}
                      </div>
                      <div className="font-body text-[11px] text-warm-white/40 mt-0.5">
                        {t.location} &middot; {t.vehicle}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-5 mt-7">
          <button
            onClick={prev}
            aria-label="Previous testimonial"
            className="w-10 h-10 rounded-full flex items-center justify-center bg-warm-white/[0.08] border border-warm-white/[0.12] text-warm-white hover:bg-gold hover:border-gold hover:text-midnight transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-forest-green"
          >
            <ChevronLeft size={18} aria-hidden="true" />
          </button>

          <div
            className="flex items-center gap-2"
            role="tablist"
            aria-label="Testimonial navigation"
          >
            {Array.from({ length: dotCount }).map((_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={i === current}
                aria-label={`Go to position ${i + 1}`}
                onClick={() => setCurrent(i)}
                className={`rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-forest-green ${
                  i === current
                    ? "w-6 h-2 bg-gold"
                    : "w-2 h-2 bg-warm-white/25 hover:bg-warm-white/50"
                }`}
              />
            ))}
          </div>

          <button
            onClick={next}
            aria-label="Next testimonial"
            className="w-10 h-10 rounded-full flex items-center justify-center bg-warm-white/[0.08] border border-warm-white/[0.12] text-warm-white hover:bg-gold hover:border-gold hover:text-midnight transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-forest-green"
          >
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>

        <p className="text-center font-body text-[12px] text-warm-white/30 mt-8">
          Reviews collected from Google and direct post-settlement customer
          surveys.
        </p>
      </div>
    </section>
  );
}
