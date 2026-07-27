# Gear Envy — Custom Marketplace Prototype · v2 "The Handover"

> **v2:** rebranded to the Handover identity system from `seblundy/GearEnvy`
> (`design-system.md`) — plum/dusk/chalk palette, Archivo 800 + DM Mono +
> Spectral + Instrument Serif, the bracket wordmark and photo framing device,
> "handed over by ——" owner lines, plum BOOK buttons, and the signature tagline
> *"Something better than you own."* v1 (amber/paper, Fraunces) is preserved at
> the `gear-envy-marketplace` repo and tagged `v1.0-handover-pre`.



A complete, clickable product prototype of the **Gear Envy** peer-to-peer gear-rental
marketplace — designed from scratch as the custom-build successor to the Sharetribe
MVP (decision D-016's migration target: Next.js + Supabase + Stripe Connect).

**Live demo:** hosted on GitHub Pages (see repo settings → Pages).

> Everything here is a design artefact. No backend, no real accounts, no real
> payments. All listings, people, bookings and payouts are fictional demo data
> (`js/data.js`).

---

## What's inside — 20 pages, both sides of the market

**Public layer**
| Page | What it demonstrates |
|---|---|
| `index.html` | Search hero, categories, featured listings, trust band |
| `search.html` | Live filtering (category, price, trust tier, availability) + sorting |
| `listing.html` | Gallery, specs, host card, reviews, interactive booking panel with range calendar + live price breakdown |
| `checkout.html` | 3-step flow: review → protection & deposit → payment |
| `confirmation.html` | Request-sent state + booking status timeline |
| `how-it-works.html` | Both flows, trust ladder, FAQ |
| `trust.html` | The six-layer trust stack, moderation rationale, dispute ladder |
| `auth.html` | Sign in / join with renter-vs-lender role chooser |

**Renter app** (demo user: Sam R., Trusted tier)
| Page | What it demonstrates |
|---|---|
| `trips.html` | Active/past bookings across every lifecycle state |
| `booking.html` | Status timeline, **photo check-out/check-in flow**, double-blind review |
| `saved.html` | Shortlist (localStorage-persisted) |
| `messages.html` | Inbox + thread, **off-platform moderation flag demo** |
| `account.html` | Trust-tier progress, ID-verification states, payment methods |

**Lender app** (demo lender: Dan K., Premium tier — toggle Rent ⇄ Lend in the header)
| Page | What it demonstrates |
|---|---|
| `dashboard.html` | Earnings/occupancy stats, request queue, smart nudges, mini calendar |
| `listings.html` | Per-listing performance, pause/edit/preview |
| `listing-new.html` | 5-step listing wizard: photos → details → pricing → availability → review |
| `calendar.html` | Availability with booked/blocked states, pricing rules |
| `requests.html` | Approve/decline with full renter context (tier, rating, history) |
| `earnings.html` | Payout ledger with the 15% fee maths, Stripe Connect payout method |
| `protection.html` | Deposit holds, condition reports, the damage-claim flow |

---

## Product decisions embodied (from the project's Decisions Log)

- **D-011** — 15% host service fee / 0% renter fee (working default): renter price
  breakdowns show $0 fees; lender earnings show the 15% line and where it goes.
- **D-017** — $200–$500 deposit as a **pre-authorisation hold**, never a charge.
- **D-018** — trust stack: manual ID review at MVP, Stripe Radar + 3DS at payment.
- **D-006** — 12% gear protection, $2K cap, self-funded pool. The UI never says
  "insurance" — deliberate, and called out in `protection.html`.
- **D-012 / D-013** — open decisions shown as tagged working assumptions
  (moderate cancellation; pickup-only).
- **D-021** — "Support & accessories" is a native category here (it didn't fit
  the old platform's taxonomy).
- **Trust ladder** (Brief §4) — Verified / Trusted / Premium / Elite badges and
  progress, wired through listings, hosts, accounts and requests.

## Design system

- `styles/tokens.css` — every colour/font/size/spacing value as a custom
  property; zero stray hex or px elsewhere. Warm paper `#f2ecdc`, forest ink
  `#0e2a22`, amber `#f3c13a`; Fraunces (display) + DM Sans (body) + Space Mono
  (data/eyebrows).
- Mobile-first, 6px baseline < 768px, 8px ≥ 768px; breakpoints 768/1024 only.
- `styles/base.css` — reset, type scale, layout primitives.
- `styles/components.css` — the 24-component library (searchbar, listing cards,
  calendar, booking panel, timelines, photo handoff, threads, dashboards…).
- `js/main.js` — shared runtime: chrome injection, calendar engine, price-quote
  maths, saves, toasts, reveals. `js/data.js` — the fictional demo world.
- WCAG 2.1 AA focus states, aria on interactive widgets, `prefers-reduced-motion`
  respected, no-JS pages still render content.

## Running locally

Static site, no build step. Serve the folder (so fonts/assets resolve cleanly):

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## What this is for

The clickable reference for the custom build. When the Next.js + Supabase +
Stripe Connect implementation starts, the tokens map to CSS variables/Tailwind
theme, each page maps to a route, and `js/data.js` maps to the Supabase schema.
