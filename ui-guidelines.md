# Winstone Finance — UI Guidelines

## Design Philosophy

Every screen in the Winstone Finance website should do one thing above all else: reduce anxiety and build confidence. Applying for finance is a vulnerable act — people are committing to a financial obligation. The UI's job is to make that feel safe, simple, and even exciting. We achieve this through calm, deliberate layouts, generous white space, clear hierarchy, and gold accent moments that reward the user's eye and signal prestige. The design is premium but never cold — it warms up the luxury aesthetic with human photography and accessible copy.

---

## Layout & Grid

- **Grid system:** 12-column, 8px base unit
- **Max content width:** 1280px
- **Gutters:** 32px (desktop), 24px (tablet), 16px (mobile)
- **Breakpoints:** Mobile < 768px | Tablet 768px–1023px | Desktop ≥ 1024px
- **Spacing scale:** 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96 / 128px
- **Section vertical padding:** 80px (desktop), 64px (tablet), 48px (mobile)

---

## Color in UI

| Element | Color | Hex |
| --- | --- | --- |
| Page background (light sections) | Pure White | `#FFFFFF` |
| Hero / alternating section bg | Frost Green gradient | `#F6F8F5` → `#FFFFFF` |
| Footer / Stats Bar background | Midnight Grove | `#0B1410` |
| Floating dark badges | Deep Grove | `#152318` |
| Card / Panel surface | Pure White | `#FFFFFF` with border |
| Primary button bg | Forest Green | `#1B4D2E` |
| Primary button text | Warm White | `#F0F4F1` |
| Primary button hover bg | Emerald | `#2E7D47` |
| Gold CTA button bg | Prestige Gold | `#C9A227` |
| Gold CTA button text | Midnight Grove | `#0B1410` |
| Ghost button | White bg, `border-forest-green/40`, fills on hover | |
| Headings (light bg) | Charcoal Grove | `#111816` |
| Body text (light bg) | Charcoal Grove | `#111816` |
| Muted / secondary text | Sage | `#5C6B61` |
| Headings + body (dark bg) | Warm White | `#F0F4F1` |
| Borders / dividers | Mist | `#E0E8E2` |
| Subtle borders (floating cards) | Mist at 60% | `border-mist/60` |
| Focus rings | Forest Green | `#1B4D2E` (2px ring, 2px offset) |
| Error states | Red | `#EF4444` |
| Success states | Bright Green | `#22C55E` |
| Link colour | Forest Green | `#1B4D2E` |
| Active nav item | Gold underline strip | `#C9A227` |
| Gold gradient bar accent | `from-gold to-gold/40` | Floating card detail |
| Green gradient bar accent | `from-forest-green to-emerald-green/40` | Floating card detail |

---

## Typography Scale

| Element | Font | Size | Weight | Line Height | Letter Spacing |
| --- | --- | --- | --- | --- | --- |
| H1 | Playfair Display | 46–60px (clamp) | 700 | 1.06 | -0.02em |
| H2 | Playfair Display | 34–46px (clamp) | 700 | 1.12 | -0.01em |
| H3 | Playfair Display | 22px | 700 | 1.3 | 0 |
| H4 | Inter | 22px | 600 | 1.4 | 0 |
| Body Large | Inter | 17–18px | 400 | 1.7 | 0 |
| Body | Inter | 16px | 400 | 1.6 | 0 |
| Small | Inter | 14px | 400–500 | 1.5 | 0 |
| Caption | Inter | 12–13px | 400 | 1.4 | 0.01em |
| Label / Tag | Inter | 11–12px | 600 | 1.2 | 0.06–0.1em uppercase |
| Button | Inter | 14–15px | 600 | 1 | 0.01em |
| Nav item | Inter | 14px | 500 | 1 | 0 |
| Floating stat number | Playfair Display | 28–40px | 700 | 1 | 0 |

All `<h1>` and `<h2>` elements must use `text-balance` to prevent orphaned words.

---

## Component Patterns

### Navigation

- **Style:** Fixed white navbar — always white, no transparent phase
- **Logo:** Forest Green tile (rounded-lg) with SVG brand mark + Playfair "Winstone" + Inter "Finance" wordmark beside it
- **Active state:** Gold underline strip (`h-[2px] bg-gold`) pinned to the bottom of the header, detected via `usePathname`
- **Desktop nav links:** `text-[14px] font-medium`, charcoal/65 default, Forest Green on hover/active, frost bg pill on hover
- **CTA right:** Account icon button + Forest Green "Apply Now" solid button
- **Mobile:** Hamburger (`aria-expanded`) → full-screen white overlay with `role="dialog"`, `aria-modal="true"`, `overscroll-contain`; links are full-width with border-bottom dividers
- **Height:** 68px desktop and mobile

### Buttons

- **Border radius:** 6px (`rounded-md`) — firm and trustworthy
- **Padding:** 14px 28px (medium) | 10px 20px (small) | 18px 36px (large)
- **Primary (Forest Green):** bg `#1B4D2E`, text `#F0F4F1`, hover `#2E7D47`, shadow `0 4px 16px rgba(27,77,46,0.25)`, `transition-colors duration-200`
- **Primary Gold:** bg `#C9A227`, text `#0B1410`, hover `brightness-110`, shadow `0 4px 20px rgba(201,162,39,0.35)`, `transition-[filter] duration-200` — hero primary CTA only
- **Ghost:** `bg-white border-[1.5px] border-forest-green/40`, Forest Green text, hover fills Forest Green — use on light/frost backgrounds
- **Disabled:** opacity 0.4, cursor not-allowed
- **Focus:** `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green focus-visible:ring-offset-2` on all buttons and links
- **Arrow icon:** Always `aria-hidden="true"`, `group-hover:translate-x-0.5 transition-transform duration-200`

### Cards (standard)

- **Border radius:** 12px (`rounded-xl`)
- **Background:** `#FFFFFF`
- **Border:** `1px solid #E0E8E2`
- **Shadow:** `0 2px 12px rgba(0, 0, 0, 0.07)`
- **Hover:** `shadow-[0 8px 28px rgba(27,77,46,0.12)]`

### Service Cards (Dimensional Layering)

- **Photo container:** `rounded-2xl overflow-hidden`, `h-[270px]`
- **Photo overlay:** `bg-gradient-to-t from-black/40 via-black/10 to-transparent` for title legibility
- **Title:** On photo, absolute bottom-left, `font-heading text-[22px] font-bold text-white drop-shadow-sm`
- **Badge:** Absolute top-left on photo, `bg-gold text-midnight`, pill shape, uppercase
- **Content panel:** `mx-3 bg-white rounded-b-2xl rounded-t-xl px-5 pt-5 pb-6 -translate-y-4` — floats above photo bottom edge
- **Content panel shadow:** `0 8px 28px rgba(27,77,46,0.09)`, strengthens to `0 16px 48px rgba(27,77,46,0.14)` on hover
- **Card hover:** `hover:-translate-y-2 transition-transform duration-300` — whole card lifts
- **Featured card:** `ring-2 ring-gold/30 ring-offset-2` outline

### Feature Grid Cards (About section style)

- **Layout:** `grid sm:grid-cols-2 gap-3` — 2 columns desktop, stack on mobile
- **Each card:** `flex items-start gap-3.5 p-4 rounded-xl border border-mist bg-frost`
- **Hover:** `hover:border-forest-green/25 hover:bg-forest-green/[0.025] hover:shadow-[0_2px_12px_rgba(27,77,46,0.06)] transition-all duration-200`
- **Icon container:** `w-9 h-9 rounded-lg bg-white border border-mist shadow-sm` — white on frost gives lift
- **Odd count:** Last item gets `sm:col-span-2`

### Floating Stat Cards

- **Background:** White, `rounded-xl`, `border border-mist/60`
- **Shadow:** `0 8px 32px rgba(27,77,46,0.12)` — green-tinted for brand cohesion
- **Number:** Playfair Display, 28–40px, Forest Green
- **Label:** Inter 11px, Sage
- **Accent bar:** `h-[3px] w-8 rounded-full bg-gradient-to-r from-gold to-gold/40` (or green variant) at bottom

### Floating Dark Badges

- **Background:** `bg-deep-grove/90 backdrop-blur-sm`
- **Border:** `border border-warm-white/5`
- **Icon:** Gold (`text-gold`, `aria-hidden="true"`)
- **Text:** Warm White (primary), Warm White/45 (secondary)
- **Use:** Overlaid on photos to convey trust signals (NZ Based, Satisfaction, etc.)

### Eyebrow Labels

Two patterns — choose by context:

**Pill** (hero, prominent sections): `inline-flex items-center gap-2.5 bg-white border border-mist rounded-full pl-2 pr-4 py-1.5 shadow-sm` with a pulsing green dot inside a faint green circle, then uppercase Forest Green label.

**Dash** (section headers, cards): `inline-flex items-center gap-2` with `w-6 h-[2px] bg-gold rounded-full` dash then uppercase gold label.

### Headline Gold Underline

Key word or phrase in a headline (H1/H2) gets:

- `text-forest-green` colour
- A child `<span>` absolutely positioned: `absolute -bottom-1.5 left-0 right-0 h-[3px] rounded-full` with `style={{ background: "linear-gradient(90deg, #C9A227 0%, #e8bc3a 100%)" }}`
- Parent span: `relative inline-block`

### Photo Containers (split layout)

- **Main photo:** `rounded-2xl overflow-hidden`, `shadow-[0_20px_56px_rgba(27,77,46,0.14)]`
- **Gradient overlay:** `bg-gradient-to-t from-forest-green/30 via-transparent to-transparent`
- **Gold accent ring:** `rounded-2xl border-2 border-gold/20` offset (e.g. `translate-x-3 translate-y-3`) behind photo with `z-index` lower
- **Decorative bg block:** `bg-frost rounded-2xl` offset behind and below photo

### Background Decoration

- **Concentric rings:** 3 nested `rounded-full border border-forest-green/[0.07/0.05/0.03]` divs, absolutely positioned off-edge, pointer-events-none
- **Watermark text:** Large Playfair Display text at `text-forest-green/[0.03]`, positioned at section edge
- **Hex grid pattern:** Inline SVG `data:` URL repeated as `background-image`, `opacity-[0.03]`
- **Gradient bg:** Hero uses `bg-gradient-to-br from-frost via-frost to-white`

### Inputs & Forms

- **Border radius:** 6px
- **Border:** `1.5px solid #E0E8E2`, focus: `1.5px solid #1B4D2E`
- **Padding:** 12px 16px
- **Label position:** Above input, Inter 13px 600 weight, Sage colour
- **Placeholder:** Sage `#5C6B61` at 60% opacity
- **Error state:** Border `#EF4444` + red helper text (12px Inter) below
- **Success state:** Border `#22C55E` + green tick icon
- **Focus ring:** `0 0 0 3px rgba(201, 162, 39, 0.25)` — gold glow

### Loan Calculator (key interactive component)

- **Slider:** Forest Green track, gold thumb handle
- **Slider fill:** Linear gradient, Forest Green → Emerald
- **Result display:** Large Playfair Display number in Forest Green
- **Repayment period toggle:** Pill-style tab switcher, active state in Forest Green

### Stats Bar

- **Background:** Midnight Grove (dark strip for contrast impact)
- **Number:** 48–64px Playfair Display, Prestige Gold `#C9A227`
- **Label:** 16px Inter, Sage
- **Dividers:** 1px Mist vertical lines between stats

### Testimonial Cards

- **Quote mark:** 48px Playfair Display, gold, opacity 0.3
- **Quote text:** 18px Inter, Charcoal Grove, italic
- **Attribution:** 14px Inter 600, name in Forest Green; location in Sage
- **Star rating:** 5 gold stars (`#C9A227`), wrapped in `role="img" aria-label="Rated X out of 5 stars"`
- **Card bg:** Frost Green `#F6F8F5` with Mist border

### Process Steps (3-Step)

- **Step number:** 40px circle, Forest Green bg, Warm White Playfair Display numeral
- **Connector line:** Dashed, `#C9A227`, 1px, between steps
- **Step heading:** H3 Playfair Display, Charcoal Grove
- **Step description:** Body Inter, Sage
- **Layout:** Horizontal 3-column (desktop), vertical stack (mobile)

---

## Page Structure (Implemented Homepage)

1. **Navbar** — White fixed, Forest Green logo tile, active gold underline, green "Apply Now" CTA
2. **Hero** — Frost gradient bg, split 50/50: text left (headline + checklist + CTAs + social proof) | photo right (floating stat cards + dark trust badge)
3. **About / Why Winstone** — White bg, split 50/50: photo left (floating cards) | feature grid right (2-col cards + solid green CTA)
4. **Services** — Frost bg + hex pattern, centered header, 3-column dimensional layering cards
5. **Stats Bar** *(upcoming)* — Midnight Grove, gold Playfair numbers, Sage labels
6. **How It Works** *(upcoming)* — 3-step horizontal process
7. **Loan Calculator** *(upcoming)* — interactive slider component
8. **Testimonials** *(upcoming)* — Frost Green bg, carousel
9. **Apply CTA Banner** *(upcoming)* — Full-width Forest Green with gold headline
10. **Footer** *(upcoming)* — Midnight Grove, logo, nav, contact, social, legal

---

## Iconography

- **Style:** Outline with rounded ends — approachable but structured
- **Library:** Lucide Icons
- **Size standard:** 14–16px floating card icons | 17–20px feature icons | 24px standalone
- **Colour:** Forest Green on light backgrounds; Gold for premium/dark callouts; White on dark
- **All decorative icons:** `aria-hidden="true"` required
- **Icon-only buttons:** Must have `aria-label` on the button element

---

## Imagery & Illustration

- **Photography style:** High-quality lifestyle photography featuring real New Zealanders — diverse, aspirational but not unreachable. Cars should feature prominently: open roads, driveways, family moments. Images should feel bright, optimistic, and warmly lit.
- **Light section treatment:** Tall portrait-ratio photos (3:3.8 or 4:4.5) in rounded containers with a subtle `from-forest-green/20–30%` gradient overlay at the bottom
- **Dark overlay (when title on photo):** `bg-gradient-to-t from-black/40 via-black/10 to-transparent`
- **No illustration:** Photography only
- **Placeholders:** Unsplash during build (configured in `next.config.ts`); all images need descriptive `alt` text; decorative avatar stacks use `alt=""`

---

## Motion & Interactions

- **Philosophy:** Subtle and purposeful. Motion should reinforce trust — never feel gimmicky.
- **Duration:** Micro-interactions 150ms | Hover states 200ms | Card lift 300ms | Image scale 500ms
- **Easing:** `ease-out` for entrances, `ease-in-out` for interactive states
- **Never use:** `transition-all` — always list explicit properties (`transition-colors`, `transition-[filter]`, `transition-transform`, `transition-shadow`)
- **Reduced motion:** All animations must include `motion-reduce:animate-none` or equivalent
- **Hover patterns:**
  - Buttons: colour shift (`transition-colors`)
  - Gold CTA: `hover:brightness-110 transition-[filter]`
  - Cards: `-translate-y-2 transition-transform` (card lift)
  - Images inside cards: `scale-[1.03–1.04] transition-transform duration-500`
  - Arrow icons: `translate-x-0.5 transition-transform`
- **Continuous animation:** `animate-pulse` on eyebrow dots, `animate-bounce` on scroll indicator — both must have `motion-reduce:animate-none`

---

## Accessibility Standards

- Minimum contrast ratio: 4.5:1 for normal text, 3:1 for large text
- Focus: `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green focus-visible:ring-offset-2` on every interactive element — never remove without replacement
- Touch targets: minimum 44×44px
- Decorative icons and elements: `aria-hidden="true"`
- Star ratings: `role="img" aria-label="Rated X out of 5 stars"` on the container
- Mobile nav: `role="dialog"`, `aria-modal="true"`, `aria-label`, `aria-hidden={!open}`, `aria-expanded` on trigger
- Never rely on colour alone to convey information
- All form inputs: associated `<label>` elements, not just placeholder text
- Below-fold images: `loading="lazy"` explicit
- Hero image: `priority` prop on Next.js Image

---

## Inspiration References

| Source | URL | What to borrow |
| --- | --- | --- |
| AutoFin Credit (reference UI) | — | Split hero layout, social proof row, floating calculator card style |
| Auto Loans & Car Financing (Aminul Islam) | [dribbble.com/shots/25076423](https://dribbble.com/shots/25076423) | Loan calculator interaction, application status tracker |
| Loan & Finance Web Design (Ahmad Saleem) | [dribbble.com/shots/27158031](https://dribbble.com/shots/27158031) | Section rhythm, stats strip, trust-building layout |
| Finance Personal Loan Template (Feli) | [dribbble.com/shots/22592929](https://dribbble.com/shots/22592929) | Green palette implementation, page architecture |
| Landified SME Loan (Plainthing Studio) | [dribbble.com/shots/20763719](https://dribbble.com/shots/20763719) | Clean light sections, minimal nav, card layouts |
| Enigma Finance | [enigmaautomotive.co.nz](https://enigmaautomotive.co.nz/) | Content structure, copy tone, 3-step process, testimonial carousel |
