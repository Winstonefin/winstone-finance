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
|---------|-------|-----|
| Page background (light sections) | Pure White | `#FFFFFF` |
| Hero / Footer background | Midnight Grove | `#0B1410` |
| Alternating section bg | Frost Green | `#F6F8F5` |
| Card / Panel surface | Pure White | `#FFFFFF` with border |
| Primary button bg | Forest Green | `#1B4D2E` |
| Primary button text | Warm White | `#F0F4F1` |
| Primary button hover bg | Emerald | `#2E7D47` |
| Gold CTA button bg | Prestige Gold | `#C9A227` |
| Gold CTA button text | Midnight Grove | `#0B1410` |
| Secondary button | Ghost — Forest Green border + text on white | |
| Headings (light bg) | Charcoal Grove | `#111816` |
| Body text (light bg) | Charcoal Grove | `#111816` |
| Muted / secondary text | Sage | `#5C6B61` |
| Headings + body (dark bg) | Warm White | `#F0F4F1` |
| Borders / dividers | Mist | `#E0E8E2` |
| Focus rings | Prestige Gold | `#C9A227` |
| Error states | Red | `#EF4444` |
| Success states | Bright Green | `#22C55E` |
| Link colour | Forest Green | `#1B4D2E` |
| Active nav item | Prestige Gold underline | `#C9A227` |

---

## Typography Scale

| Element | Font | Size | Weight | Line Height | Letter Spacing |
|---------|------|------|--------|-------------|----------------|
| Display | Playfair Display | 72px | 700 | 1.05 | -0.02em |
| H1 | Playfair Display | 56px | 700 | 1.1 | -0.01em |
| H2 | Playfair Display | 40px | 700 | 1.15 | -0.01em |
| H3 | Playfair Display | 30px | 600 | 1.3 | 0 |
| H4 | Inter | 22px | 600 | 1.4 | 0 |
| Body Large | Inter | 18px | 400 | 1.7 | 0 |
| Body | Inter | 16px | 400 | 1.6 | 0 |
| Small | Inter | 14px | 400 | 1.5 | 0 |
| Caption | Inter | 12px | 400 | 1.4 | 0.01em |
| Label / Tag | Inter | 12px | 600 | 1.2 | 0.06em uppercase |
| Button | Inter | 15px | 600 | 1 | 0.02em |
| Nav item | Inter | 15px | 500 | 1 | 0 |

---

## Component Patterns

### Navigation
- **Style:** Fixed top navbar with transparent-to-solid scroll behaviour
- **Dark bg variant:** Used on hero — logo + nav links in Warm White, gold CTA button
- **Light bg variant:** Logo + nav links in Charcoal Grove, Forest Green CTA button
- **Active state:** Gold underline (`#C9A227`), 2px, beneath active link
- **Mobile:** Hamburger → full-screen overlay in Midnight Grove with centred links
- **Height:** 72px desktop, 64px mobile

### Buttons
- **Border radius:** 6px (firm, trustworthy — not too rounded, not sharp)
- **Padding:** 14px 28px (medium) | 10px 20px (small) | 18px 36px (large)
- **Primary (Forest Green):** bg `#1B4D2E`, text `#F0F4F1`, hover `#2E7D47`, transition 200ms ease
- **Primary Gold:** bg `#C9A227`, text `#0B1410`, hover brightness 110%, for key hero CTAs
- **Secondary / Ghost:** transparent bg, `1.5px` border in `#1B4D2E`, text `#1B4D2E`, hover: fill Forest Green
- **Disabled:** opacity 0.4, cursor not-allowed
- **Loading state:** Spinner (white on green) replaces label

### Cards
- **Border radius:** 12px
- **Background:** `#FFFFFF`
- **Border:** `1px solid #E0E8E2`
- **Shadow:** `0 2px 12px rgba(0, 0, 0, 0.07)`
- **Padding:** 32px (desktop), 24px (mobile)
- **Hover:** `box-shadow: 0 8px 28px rgba(27, 77, 46, 0.12)` — a subtle green-tinted lift

### Service / Feature Cards (dark variant)
- **Background:** `#152318` (Deep Grove)
- **Border:** `1px solid rgba(201, 162, 39, 0.2)` (faint gold)
- **Icon:** Gold circle with white icon inside
- **Text:** Warm White heading, Sage secondary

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

### Stats / Numbers Section
- **Number:** 64px Playfair Display, Prestige Gold `#C9A227`
- **Label:** 16px Inter, Sage
- **Dividers:** 1px Mist vertical lines between stats
- **Background:** Midnight Grove (dark section for maximum contrast impact)

### Testimonial Cards
- **Quote mark:** 48px Playfair Display, gold, opacity 0.3
- **Quote text:** 18px Inter, Charcoal Grove, italic
- **Attribution:** 14px Inter 600, name in Forest Green; location in Sage
- **Star rating:** 5 gold stars (`#C9A227`)
- **Card bg:** Frost Green `#F6F8F5` with Mist border

### Process Steps (3-Step)
- **Step number:** 40px circle, Forest Green bg, Warm White Playfair Display numeral
- **Connector line:** Dashed, `#C9A227`, 1px, between steps
- **Step heading:** H3 Playfair Display, Charcoal Grove
- **Step description:** Body Inter, Sage
- **Layout:** Horizontal 3-column (desktop), vertical stack (mobile)

---

## Iconography
- **Style:** Outline with rounded ends — approachable but structured
- **Recommended library:** Lucide Icons (lightweight, consistent, React-compatible)
- **Size standard:** 20px inline, 24px standalone, 32px feature icons
- **Colour:** Forest Green on light backgrounds; Warm White on dark; Gold for premium callouts

---

## Imagery & Illustration
- **Photography style:** High-quality lifestyle photography featuring real New Zealanders — diverse, aspirational but not unreachable. Cars should feature prominently: open roads, driveways, family moments. Images should feel bright, optimistic, and warmly lit.
- **Dark section treatment:** Images used as subtle background with dark overlay `rgba(11, 20, 16, 0.75)` to maintain text legibility and brand atmosphere
- **No illustration:** Photography only — illustration would undercut the premium, trustworthy positioning
- **Avoid:** Stock-photo-obvious images, overly corporate "handshake" imagery, anything that feels cold or clinical

---

## Page Structure (Recommended Homepage)

1. **Hero** — Dark bg (Midnight Grove), large Playfair Display headline, gold CTA button, car photography
2. **Stats Bar** — Dark strip: approval rate, loan volume, years in market, customer count (in gold numbers)
3. **Services** — Light bg, 3-column cards: Car Finance | Personal Loans | Insurance
4. **Why Winstone** — Split layout, photography left, bullet features right
5. **How It Works** — Dark bg, 3-step horizontal process
6. **Loan Calculator** — Light bg, interactive slider component
7. **Testimonials** — Frost Green bg, carousel of review cards
8. **Apply CTA Banner** — Full-width Forest Green with gold headline and white button
9. **Footer** — Midnight Grove, logo, nav links, contact, social, legal

---

## Motion & Interactions

- **Philosophy:** Subtle and purposeful. Motion should reinforce trust — never feel gimmicky or distracting.
- **Duration:** Micro-interactions 100–150ms | Hover states 200ms | Page transitions 250ms | Scroll reveals 400ms
- **Easing:** `ease-out` for entrances, `ease-in` for exits, `ease-in-out` for interactive states
- **Scroll reveals:** Cards and stats fade-up as they enter viewport (translateY 20px → 0, opacity 0 → 1)
- **Number counters:** Stats animate counting up when section enters viewport — high impact, builds excitement
- **Avoid:** Parallax on mobile, bounce effects, animations that delay content access

---

## Accessibility

- Minimum contrast ratio: 4.5:1 for normal text, 3:1 for large text (all palette combinations verified)
- All interactive elements have visible gold focus rings
- Touch targets: minimum 44×44px
- Never rely on colour alone to convey information (always pair with icon or label)
- All form inputs have associated labels (not just placeholder text)
- Alt text required on all images; decorative images use `alt=""`

---

## Inspiration References

| Source | URL | What to borrow |
|--------|-----|----------------|
| Auto Loans & Car Financing (Aminul Islam) | https://dribbble.com/shots/25076423-Auto-Loans-Car-Financing-Website-Design-LIVE | Loan calculator interaction, application status tracker, dashboard layout |
| Loan & Finance Web Design (Ahmad Saleem) | https://dribbble.com/shots/27158031-Loan-Finance-Web-Design-UX-UI-Design | Dark navy hero → light content section rhythm, stats strip above fold |
| Finance Personal Loan Template (Feli) | https://dribbble.com/shots/22592929-Finance-Personal-Loan-Landing-Page-Template | Green/moss palette implementation, page count and section architecture for full site |
| Landified SME Loan (Plainthing Studio) | https://dribbble.com/shots/20763719-Landified-SME-Loan-Landing-Page | Clean light sections, minimal nav, readable card layouts |
| Enigma Finance | https://enigmaautomotive.co.nz/ | Content structure, copy tone, 3-step process section, testimonial carousel pattern |
