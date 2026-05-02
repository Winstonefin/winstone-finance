@AGENTS.md
# Winstone Finance — Project Context

> Claude's briefing document for every session on this project.
> Update this file as the project evolves.

## Project Overview

| Field | Value |
|-------|-------|
| **Name** | Winstone Finance |
| **Type** | Marketing website (multi-page) |
| **What it does** | Vehicle finance, personal loans, and insurance for New Zealanders |
| **Tagline** | Bridge to Your Brighter Future |
| **Target audience** | Broad NZ market — first-time borrowers, families, new residents; united by aspiration |
| **Market** | New Zealand |
| **Status** | Active build — Navbar, Hero, About, Services sections complete |

## Brand Quick Reference

| Item | Value |
|------|-------|
| Primary (Forest Green) | `#1B4D2E` |
| Secondary (Emerald) | `#2E7D47` |
| Accent (Prestige Gold) | `#C9A227` |
| Background Dark (Midnight Grove) | `#0B1410` |
| Background Light | `#FFFFFF` |
| Surface (Frost Green) | `#F6F8F5` |
| Surface Dark (Deep Grove) | `#152318` |
| Text Primary | `#111816` |
| Text Secondary | `#5C6B61` |
| Text Light (on dark) | `#F0F4F1` |
| Border | `#E0E8E2` |
| Heading font | Playfair Display (700) |
| Body font | Inter (400, 500, 600) |

**Brand personality:** Trustworthy, Aspirational, Assured, Warm, Prestigious

**Voice:** Confident friend who's a finance expert — premium without pretension, fast without feeling rushed.

## Design System Quick Reference

- Base unit: 8px
- Button border radius: 6px (`rounded-md`)
- Card border radius: 12px (`rounded-xl`) / 16px (`rounded-2xl`) for large cards
- Spacing scale: 4 / 8 / 16 / 24 / 32 / 48 / 64 / 96px
- Breakpoints: < 768px mobile | 768–1023px tablet | ≥ 1024px desktop
- Max content width: 1280px
- Icon library: Lucide Icons (all decorative icons use `aria-hidden="true"`)

## Established UI Direction

The site uses a **light-primary design** with strategic dark accents. The hero and all main content sections use light/frost backgrounds — not dark. Dark (Midnight Grove / Deep Grove) is reserved for the footer, floating dark badges, and the stats bar.

### Visual Style: Dimensional Layering

The established style uses layered depth throughout:

- Floating stat cards with `border border-mist/60` and green-tinted shadows
- Gold accent rings (offset `border-gold/20`) placed behind photo containers
- Overlapping white content panels (negative margin / `-translate-y-4`) over service card photos
- Decorative concentric circle rings in backgrounds (low opacity, `border-forest-green/[0.07]`)
- Large faint watermark text at very low opacity (`text-forest-green/[0.03]`)
- Hex SVG pattern backgrounds at `opacity-[0.03]` on alternating sections

### Eyebrow Labels (two patterns)

**Pill variant** (used on Hero):

```tsx
<div className="inline-flex items-center gap-2.5 self-start bg-white border border-mist rounded-full pl-2 pr-4 py-1.5 shadow-sm">
  <span className="w-5 h-5 rounded-full bg-emerald-green/10 flex items-center justify-center">
    <span className="w-2 h-2 rounded-full bg-emerald-green animate-pulse motion-reduce:animate-none" />
  </span>
  <span className="font-body text-[12px] font-semibold text-forest-green tracking-[0.05em] uppercase">Label</span>
</div>
```

**Dash variant** (used on About, Services):

```tsx
<div className="inline-flex items-center gap-2">
  <span className="w-6 h-[2px] rounded-full bg-gold" aria-hidden="true" />
  <span className="font-body text-[11px] font-semibold text-gold tracking-[0.1em] uppercase">Label</span>
</div>
```

### Headline Treatment

H1/H2 always use `text-balance`. Key word in headline gets Forest Green colour + gold gradient underline:

```tsx
<span className="relative inline-block text-forest-green">
  Made Simple
  <span aria-hidden="true" className="absolute -bottom-1.5 left-0 right-0 h-[3px] rounded-full"
    style={{ background: "linear-gradient(90deg, #C9A227 0%, #e8bc3a 100%)" }} />
</span>
```

### Floating Stat Cards

White card with green-tinted shadow, gold gradient bar at the bottom, and border:

```tsx
<div className="bg-white rounded-xl shadow-[0_8px_32px_rgba(27,77,46,0.12)] p-4 border border-mist/60">
  {/* icon + label row */}
  <div className="font-heading text-[30px] font-bold text-forest-green leading-none">24hrs</div>
  <div className="font-body text-[11px] text-sage mt-1">Description</div>
  <div className="mt-3 h-[3px] w-8 rounded-full bg-gradient-to-r from-gold to-gold/40" aria-hidden="true" />
</div>
```

### Feature Grid Cards (About section style)

2-column grid, each item is a bordered card on frost bg:

```tsx
<ul className="grid sm:grid-cols-2 gap-3">
  <li className="flex items-start gap-3.5 p-4 rounded-xl border border-mist bg-frost hover:border-forest-green/25 hover:bg-forest-green/[0.025] hover:shadow-[0_2px_12px_rgba(27,77,46,0.06)] transition-all duration-200">
    <div className="w-9 h-9 rounded-lg bg-white border border-mist flex items-center justify-center shrink-0 shadow-sm" aria-hidden="true">
      <Icon size={17} className="text-forest-green" aria-hidden="true" />
    </div>
    <div>
      <div className="font-body text-[14px] font-semibold text-charcoal mb-0.5">Title</div>
      <div className="font-body text-[13px] text-sage leading-[1.55]">Body copy.</div>
    </div>
  </li>
</ul>
```

Last item (if count is odd) gets `sm:col-span-2` to span full width.

### Service Cards (Dimensional Layering)

Photo on top with title and badge overlaid; white content panel floats up with `-translate-y-4`:

```tsx
<article className="group flex flex-col hover:-translate-y-2 transition-transform duration-300">
  <div className="relative h-[270px] rounded-2xl overflow-hidden">
    <Image ... />
    {/* Title on photo */}
    <div className="absolute bottom-0 left-0 right-0 px-5 pb-3">
      <h3 className="font-heading text-[22px] font-bold text-white drop-shadow-sm">{title}</h3>
    </div>
  </div>
  {/* Floating content panel */}
  <div className="mx-3 bg-white rounded-b-2xl rounded-t-xl px-5 pt-5 pb-6 shadow-[0_8px_28px_rgba(27,77,46,0.09)] -translate-y-4 flex flex-col flex-1">
    ...
  </div>
</article>
```

## Completed Components

| File | Section | Status |
| --- | --- | --- |
| `app/components/Navbar.tsx` | Navigation | ✅ Complete |
| `app/components/Hero.tsx` | Hero | ✅ Complete |
| `app/components/AboutSection.tsx` | Why Winstone | ✅ Complete |
| `app/components/ServicesSection.tsx` | Services | ✅ Complete |
| `app/page.tsx` | Homepage assembly | ✅ Active |

## Services Offered

1. **Car Finance** — 0 deposit options, tailored repayments (`/car-finance`)
2. **Personal Loans** — Quick approvals, flexible terms (`/personal-loans`)
3. **Insurance** — Comprehensive coverage at competitive rates (`/insurance`)

## 3-Step Process

1. Apply Now → 2. Get Approved → 3. Sign and Collect

## Key Competitors (NZ)

| Competitor | Differentiator | Winstone's Edge |
|------------|---------------|-----------------|
| AA Money | Most trusted brand, wide recognition | Premium phoenix brand, more aspirational feel |
| MTF Finance | 50+ years, vehicle specialist | More modern UX, faster perceived process |
| CFS Finance | Fast flexible auto loans | Broader service offering (loans + insurance) |
| Kiwi Car Loans | Broker model, works with many lenders | Direct lender feel, more premium positioning |
| Motor Vehicle Finance | Tailored vehicle solutions | Stronger brand identity, gold/green vs generic |

## Key Project Files

- `brand-guidelines.md` — Full brand guidelines (colors, typography, voice, logo direction)
- `ui-guidelines.md` — Full UI design system (components, layout, motion, page structure)
- `app/components/` — All built React components

## Content Reference

Enigma Finance site (https://enigmaautomotive.co.nz/) is the structural and copy reference. Mirror their page sections but elevate the visual quality significantly — Winstone is positioned 1-2 tiers more premium.

## Conventions for This Project

- Stack: Next.js 16, Tailwind CSS v4, TypeScript
- Mobile-first development
- No dark mode toggle — strategic dark accents (footer, stats bar, floating badges) within an overall light design
- Fonts loaded via `next/font/google`: Playfair Display (700) as `--font-playfair`, Inter (400, 500, 600) as `--font-inter`
- Tailwind tokens defined in `app/globals.css` `@theme inline` block — use `font-heading`, `font-body`, `text-forest-green`, `bg-midnight`, etc.
- All CTAs lead to `/finance` (application form page)
- Loan calculator is a key interactive component — build as a standalone React component
- Testimonials: carousel format
- Images: Unsplash placeholders during build (`images.unsplash.com` allowed in `next.config.ts`); replace with real photography for launch
- Gold (`#C9A227`) is used sparingly as a premium accent — do not overuse it
- All decorative icons must have `aria-hidden="true"`; all interactive icon-only elements need `aria-label`
- All interactive elements need `focus-visible:ring-2 focus-visible:ring-forest-green focus-visible:ring-offset-2 focus-visible:outline-none`
- Use `transition-colors`, `transition-[filter]`, `transition-transform` etc — never `transition-all`
- All animations must include `motion-reduce:animate-none` or equivalent
- All `<h1>` and `<h2>` elements use `text-balance`
