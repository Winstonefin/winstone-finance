# Winstone Finance — Brand Guidelines

## Brand Overview

**Winstone Finance** — Vehicle finance, personal loans, and insurance for New Zealanders ready to move forward.

**Tagline:** Bridge to Your Brighter Future

**Positioning:** The premium vehicle finance partner for ambitious New Zealanders — fast approvals, human service, and a brand that feels as aspirational as the car you're about to drive away in.

---

## Brand Personality

**Core adjectives:** Trustworthy, Aspirational, Assured, Warm, Prestigious

**Voice:** Winstone Finance speaks like a knowledgeable friend who happens to be a finance expert — confident without being cold, premium without being pretentious. We make complex finance feel simple and exciting, not intimidating.

**Tone examples:**

- ✅ Do say: "Get behind the wheel today — we'll handle the finance."
- ❌ Don't say: "Subject to credit approval and lending criteria assessment."
- ✅ Do say: "Your dream car is closer than you think. Let's make it happen."
- ❌ Don't say: "We offer competitive interest rate solutions for vehicle acquisition."
- ✅ Do say: "Fast approvals. Flexible terms. Zero hassle."
- ❌ Don't say: "Our streamlined loan origination process ensures efficient processing."

---

## Target Audience

Winstone Finance serves a broad New Zealand audience — from first-time borrowers in their mid-20s buying their first car, to established families upgrading the family vehicle, to newcomers to NZ building their financial footing. What unites them is aspiration: they see their next vehicle as a step forward, and they want a finance partner who matches that energy. They are digitally comfortable but value human support when it matters.

---

## Color Palette

| Role | Name | Hex | Usage |
|------|------|-----|-------|
| Primary | Forest Green | `#1B4D2E` | Hero sections, nav, primary buttons, key brand moments |
| Secondary | Emerald | `#2E7D47` | Hover states, secondary buttons, icon accents |
| Accent | Prestige Gold | `#C9A227` | CTAs, highlights, badges, premium callouts, underlines |
| Background Dark | Midnight Grove | `#0B1410` | Hero, footer, dark feature sections |
| Background Light | Pure White | `#FFFFFF` | Main content areas, page base |
| Surface | Frost Green | `#F6F8F5` | Cards, alternating section backgrounds |
| Surface Dark | Deep Grove | `#152318` | Dark cards, dark mode surfaces |
| Text – Primary | Charcoal Grove | `#111816` | Headings and body on light backgrounds |
| Text – Secondary | Sage | `#5C6B61` | Captions, labels, supporting copy on light bg |
| Text – Light | Warm White | `#F0F4F1` | All text on dark backgrounds |
| Border | Mist | `#E0E8E2` | Dividers, card borders, input outlines |

**Why these colors:** Deep forest green is the most powerful underused color in NZ finance — while every competitor defaults to blue or orange, Winstone's green-and-gold palette aligns directly with the brand's phoenix logo and signals wealth, growth, and permanence. Green reduces anxiety (critical for finance decisions) while gold elevates the brand into aspirational territory.

**Usage in the implemented UI:**

- **Midnight Grove + Deep Grove** are reserved for the footer, stats bar, and floating dark trust badges overlaid on photos — not the hero or main content sections
- **Frost Green** (`#F6F8F5`) is the primary section background, used as a gradient (`from-frost via-frost to-white`) in the hero and as solid surface in alternating sections
- **Forest Green** (`#1B4D2E`) appears as the logo tile background, primary buttons, feature icons, active nav state, and the key-word colour in headlines
- **Prestige Gold** (`#C9A227`) is used as the primary hero CTA (gold button), nav active underline strip, eyebrow dash accents, floating card bottom bars, and the headline gradient underline — used sparingly for maximum impact

---

## Typography

**Heading Font:** Playfair Display
- Why: A refined serif that conveys authority, trust, and a sense of permanence — qualities essential in finance branding. Its elegant proportions and high contrast strokes complement the gold accent beautifully, creating a luxury-adjacent feel without being stuffy. It differentiates Winstone sharply from competitors using generic sans-serif headings.
- Source: [Google Fonts — Playfair Display](https://fonts.google.com/specimen/Playfair+Display)

**Body Font:** Inter
- Why: The gold standard of modern UI typography. Clean, highly legible at all sizes, and neutral enough to let Playfair Display do the personality work. Inter builds trust through clarity — users can read loan terms, process steps, and FAQs with zero friction.
- Source: [Google Fonts — Inter](https://fonts.google.com/specimen/Inter)

---

## Logo Direction

The existing phoenix/eagle mark in forest green with gold veining on black is a strong foundation. Three directions for any logo evolution or sub-brand applications:

1. **The Phoenix Rising** — The current mark leaning into upward motion. The bird ascending from left to right symbolises forward momentum and transformation — "bridging" the customer from their current situation to a brighter future.

2. **The Verdant Shield** — An alternative where the phoenix is enclosed within a subtle shield/crest shape. Adds institutional credibility. Ideal for formal documents, compliance materials, and partnership communications.

3. **The Wordmark** — Playfair Display "Winstone" with Inter "Finance" beneath, in Forest Green on white. For contexts where the mark isn't practical (small print, email signatures, legal documents).

**Implemented navbar logo (code):** Forest Green `rounded-lg` tile containing a geometric SVG mark (diamond outline in gold, cross in Warm White), paired with the Playfair "Winstone" + Inter "Finance" wordmark to the right. This is the current in-code representation until the real brand asset is available.

---

## Inspiration References

| Source | URL | What to take from it |
| --- | --- | --- |
| AutoFin Credit (direct UI reference) | — | Split hero layout, social proof row, floating stat cards, service card photo style |
| Auto Loans & Car Financing (Aminul Islam) | [dribbble.com/shots/25076423](https://dribbble.com/shots/25076423-Auto-Loans-Car-Financing-Website-Design-LIVE) | Loan calculator UI, loan status dashboard layout, real-time application tracking |
| Loan & Finance Web Design (Ahmad Saleem) | [dribbble.com/shots/27158031](https://dribbble.com/shots/27158031-Loan-Finance-Web-Design-UX-UI-Design) | Trust-building layout structure, clean section separation |
| Finance Personal Loan Landing Page (Feli) | [dribbble.com/shots/22592929](https://dribbble.com/shots/22592929-Finance-Personal-Loan-Landing-Page-Template) | Green palette validation, page architecture, React/Tailwind pattern |
| Landified SME Loan (Plainthing Studio) | [dribbble.com/shots/20763719](https://dribbble.com/shots/20763719-Landified-SME-Loan-Landing-Page) | Light content sections, minimal nav, approachable CTA hierarchy |
| Enigma Finance (content reference) | [enigmaautomotive.co.nz](https://enigmaautomotive.co.nz/) | Page structure, copy tone, 3-step process, testimonial carousel pattern |
