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
| **Status** | Kickoff — design phase |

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
| Heading font | Playfair Display |
| Body font | Inter |

**Brand personality:** Trustworthy, Aspirational, Assured, Warm, Prestigious

**Voice:** Confident friend who's a finance expert — premium without pretension, fast without feeling rushed.

## Design System Quick Reference

- Base unit: 8px
- Button border radius: 6px
- Card border radius: 12px
- Spacing scale: 4 / 8 / 16 / 24 / 32 / 48 / 64 / 96px
- Breakpoints: < 768px mobile | 768–1023px tablet | ≥ 1024px desktop
- Max content width: 1280px
- Icon library: Lucide Icons

## Services Offered

1. **Car Finance** — 0 deposit options, tailored repayments
2. **Personal Loans** — Quick approvals, flexible terms
3. **Insurance** — Comprehensive coverage at competitive rates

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

## Content Reference

Enigma Finance site (https://enigmaautomotive.co.nz/) is the structural and copy reference. Mirror their page sections but elevate the visual quality significantly — Winstone is positioned 1-2 tiers more premium.

## Conventions for This Project

- Stack: React (NextJS preferred), Tailwind CSS, TypeScript
- Mobile-first development
- No dark mode toggle — the site uses strategic dark sections (hero, footer, stats strip) within an overall light design
- Fonts loaded from Google Fonts: Playfair Display (700) + Inter (400, 500, 600)
- All CTAs lead to `/finance` (application form page)
- Loan calculator is a key interactive component — build as a standalone React component
- Testimonials: carousel format (36+ real reviews available from reference site)
- Images: placeholder with Unsplash car/lifestyle photos during build; replace with real photography for launch
- Gold (`#C9A227`) is used sparingly as a premium accent — do not overuse it
