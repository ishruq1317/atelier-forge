<div align="center">

<img src="docs/banner.svg" alt="ATELIER FORGE: Precision in the Atelier. Power in the Forge." width="100%" />

# ATELIER FORGE

**A boutique Reformer Pilates & CrossFit studio website, built as a client-ready, white-label demo.**
Sunlit travertine for the Atelier, smoked basalt for the Forge, one membership, one booking flow.

[**▶ Live demo: atelier-forge-nu.vercel.app**](https://atelier-forge-nu.vercel.app) &nbsp;·&nbsp; [Features](#-flagship-features) &nbsp;·&nbsp; [Rebrand in 2 minutes](#-rebrand-for-a-new-studio-in-2-minutes) &nbsp;·&nbsp; [Deploy](#-deploy)

![React 19](https://img.shields.io/badge/React-19-171614?style=flat-square&logo=react&logoColor=F4F1EA)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-171614?style=flat-square&logo=typescript&logoColor=F4F1EA)
![Vite 7](https://img.shields.io/badge/Vite-7-171614?style=flat-square&logo=vite&logoColor=F4F1EA)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind-4-171614?style=flat-square&logo=tailwindcss&logoColor=F4F1EA)
![Languages](https://img.shields.io/badge/i18n-EN%20%7C%20DE-3E5245?style=flat-square)
![Currency](https://img.shields.io/badge/currency-CHF%20%7C%20€%20%7C%20£-8C2332?style=flat-square)
![GDPR / nDSG](https://img.shields.io/badge/GDPR%20%2F%20nDSG-ready-B0976D?style=flat-square)
![Lighthouse mobile](https://img.shields.io/badge/Lighthouse%20mobile-99%20%C2%B7%20100%20%C2%B7%20100%20%C2%B7%20100-3E5245?style=flat-square&logo=lighthouse&logoColor=F4F1EA)
![Lighthouse desktop](https://img.shields.io/badge/Lighthouse%20desktop-100%20%C2%B7%20100%20%C2%B7%20100%20%C2%B7%20100-3E5245?style=flat-square&logo=lighthouse&logoColor=F4F1EA)

</div>

---

<img src="docs/screenshots/hero.jpg" alt="Hero: Precision in the Atelier, Power in the Forge, with overlapping studio photography and live capacity badge" width="100%" />

## ✦ Why this exists

Boutique studio owners judge a website the way they judge a studio: by atmosphere and detail. This demo is built to be opened on a video call or on a phone over 4G and feel like a bespoke Zürich creative-studio build, not a template. Every button does something real: the schedule counts spots live, the body-map recommends classes, the calculator prices plans in CHF, and every path ends in a working three-step booking.

## ✦ Pages

| Page | URL | What's on it |
|---|---|---|
| **Home** | [`/`](https://atelier-forge-nu.vercel.app/) | Hero, dual-space comparer, a guide to every page, member stories |
| **Live Schedule** | [`/schedule`](https://atelier-forge-nu.vercel.app/schedule) | 7-day timetable with filters, live spots and booking |
| **Body-Map** | [`/body-map`](https://atelier-forge-nu.vercel.app/body-map) | Zone selector with Pilates + CrossFit matches |
| **Membership** | [`/membership`](https://atelier-forge-nu.vercel.app/membership) | CHF plan and savings calculator |
| **Coaches** | [`/coaches`](https://atelier-forge-nu.vercel.app/coaches) | Coach profiles and studio rituals |
| **FAQ** | [`/faq`](https://atelier-forge-nu.vercel.app/faq) | Beginner, grip-sock, cancellation and rebate answers |

Every page has its own URL and browser-tab title, so links can be shared and opened directly. Each page loads as its own small code chunk.

## ✦ Flagship features

| | Feature | What it does |
|:-:|---|---|
| 🗓️ | **Real-time class schedule** | Rolling 7-day strip from today's date, neu-depth filters (discipline · intensity · coach), live spot counters (`2 / 10 Reformers Left`, `Waitlist Only`) and one-tap **Reserve Spot** into the booking drawer. |
| 🧍 | **Body-map class finder** | Front/back SVG body with 6 zones and a **Target & Sculpt ↔ Injury-Safe Scaling** switch. Each zone gives a Reformer match, a CrossFit match (or joint-friendly modification), a coach tip, a weekly ratio and the next live slot. |
| 🧮 | **Membership & savings calculator** | 1–6+ sessions/week, 3 discipline mixes, 4 commitment tiers, Swiss complementary-insurance and corporate rebates. Shows best-value tier, monthly total, cost per class and yearly saving in `CHF`. |
| ↔️ | **Dual-space comparer** | Drag (mouse, touch or ← → keys) between the Atelier and the Forge. Horizontal drag never hijacks vertical scrolling on phones. |
| 🧾 | **3-step booking drawer** | Pre-filled from whichever CTA opened it, reformer bed / rack picker, validated details form (`+41` phone, GDPR consent), booking reference `AF-2026-####`, working **.ics** calendar download and **WhatsApp** confirmation. Bottom sheet on phones, focus trap, `Esc` to close. |
| 🇨🇭 | **European compliance** | GDPR / nDSG cookie banner with granular settings saved to `localStorage`, Impressum, Privacy Policy and AGB modals, real **EN ⇄ DE** switch, `CHF` formatting, floating Call / WhatsApp / Maps dock. |

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/schedule.jpg" alt="Live class schedule with filters and capacity bars" /></td>
    <td width="50%"><img src="docs/screenshots/bodymap.jpg" alt="Body-map zone selector with prescription panel" /></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/calculator.jpg" alt="Membership calculator priced in CHF" /></td>
    <td width="50%"><img src="docs/screenshots/booking.jpg" alt="Booking drawer with reformer bed picker" /></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/coaches.jpg" alt="Coaches on the smoked-basalt band with 3D tilt cards" /></td>
    <td width="50%" align="center"><img src="docs/screenshots/mobile-bodymap.jpg" alt="Body-map on a phone" width="46%" /></td>
  </tr>
</table>

## ✦ Design system

Architectural duality: **Travertine & Smoked Basalt**. No purple gradients, no neon, no bro-gym black and green.

| Token | Hex | Role |
|---|---|---|
| `--bg-canvas` | ![#F4F1EA](https://img.shields.io/badge/-F4F1EA-F4F1EA?style=flat-square) | Raw travertine canvas (Atelier) |
| `--bg-surface-warm` | ![#E9E4D8](https://img.shields.io/badge/-E9E4D8-E9E4D8?style=flat-square) | Honed limestone wells and bands |
| `--bg-obsidian` | ![#151513](https://img.shields.io/badge/-151513-151513?style=flat-square) | Smoked basalt band (Forge) |
| `--accent-forge` | ![#8C2332](https://img.shields.io/badge/-8C2332-8C2332?style=flat-square) | Oxblood primary CTA |
| `--accent-atelier` | ![#3E5245](https://img.shields.io/badge/-3E5245-3E5245?style=flat-square) | Sage pine, Pilates and recovery |
| `--accent-brass` | ![#B0976D](https://img.shields.io/badge/-B0976D-B0976D?style=flat-square) | Brushed brass hairlines and numerals |

- **Type:** Playfair Display (editorial serif with italic accents) + Plus Jakarta Sans, self-hosted variable fonts, preloaded, `font-display: swap` with metric-matched fallbacks. Tabular numerals on every time, count and price.
- **Surfaces:** frosted glass (nav, badges, drawer header, with an opaque fallback when `backdrop-filter` is unsupported), liquid pill buttons with a wave fill and refracted top edge, soft neu-depth only on tactile controls.
- **Motion (all `cubic-bezier(0.16, 1, 0.3, 1)`, GPU-only `transform`/`opacity`):** scroll-triggered stagger reveals, magnetic CTAs, 3D tilt coach cards with specular light, and smooth state changes (filters, FAQ, menu, drawer, language). Everything respects `prefers-reduced-motion`.

## ✦ Tech stack

> **Vite + React 19 + TypeScript (strict)** — static output, no server, deploys anywhere.
> **Tailwind CSS 4** for layout, with semantic CSS custom properties for the brand tokens.
> **Zero animation libraries:** CSS transitions and one `IntersectionObserver` keep the JS small for 90+ mobile Lighthouse.
> **Lazy overlays:** the booking drawer and legal modals load only when first opened.
> **Self-hosted WebP + fonts:** responsive `srcset`, explicit dimensions and shimmer skeletons for zero layout shift.

| Budget | Result |
|---|---|
| **Lighthouse, mobile** (PageSpeed, Moto G Power, slow 4G) | **99** performance · **100** accessibility · **100** best practices · **100** SEO |
| Mobile Core Web Vitals | LCP **1.4 s** · CLS **0** · TBT **0 ms** · FCP 1.4 s |
| **Lighthouse, desktop** | **100 · 100 · 100 · 100** · LCP 0.4 s · CLS 0 |
| Initial JS (gzip) | ~89 KB (React + Home + both languages); each other page adds 1–3 KB on first visit |
| CSS (gzip) | ~9 KB |
| Largest image | < 200 KB WebP, every photo ships in 2–3 widths |
| Booking drawer / legal modals | 3.6 KB / 1.9 KB, loaded on demand |

## ✦ Project structure

```text
src/
├── config/siteConfig.ts     ← the only file you edit to rebrand
├── i18n/en.ts · de.ts       ← every word on the page, English + German
├── router.tsx               ← page list (ROUTES), <Link>, tiny History-API router
├── pages/Home.tsx           ← home page; feature pages are the components below
├── state.tsx                ← language, booking drawer, legal + cookie state
├── styles.css               ← brand tokens, glass, liquid pills, neu-depth, motion
├── lib/                     ← magnetic / tilt / reveal helpers, focus-trap hook
└── components/              ← Navbar · Hero · Comparer · Schedule · BodyMap · Calculator
                               Showcase · Stories · Faq · Footer · CookieBanner · QuickDock
                               BookingDrawer · LegalModal · Picture · Seg · Icons
public/
├── img/                     ← WebP photography in 2–3 widths each
├── fonts/                   ← variable woff2 (Latin)
└── _redirects               ← Netlify: serve index.html for /schedule, /faq, …
vercel.json                  ← Vercel: same rewrite, so deep links never 404
```

**Add a page:** add `['/your-page', 'navKey']` to `ROUTES` in `src/router.tsx`, its label to `nav` in both language files, and a `lazy(() => import(...))` entry to `PAGES` in `src/App.tsx`.

## ✦ Run it locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + lint + production build into dist/
npm run preview    # serve the production build
```

Requires Node 20+.

## ✦ Rebrand for a new studio in 2 minutes

1. **`src/config/siteConfig.ts`**: studio name, address, UID, opening hours, phone, WhatsApp number, Google Maps link, currency (`CHF` → `€` / `£` and its number locale), trial price, coaches, the weekly class timetable, pricing per tier, rebate rules, and the `showCredit` toggle.
2. **`src/i18n/en.ts` / `de.ts`**: headlines, FAQ, coach bios, legal copy. TypeScript flags any key missing from the German file.
3. **`public/img/`**: swap the photos, keeping the file names (`atelier-hero-480.webp`, `-800`, `-1100`, …) or update the `name` prop on `<Picture>`.
4. **Colours** (optional): change the tokens at the top of `src/styles.css`.

## ✦ Deploy

The build is a static `dist/` folder, so any CDN works.

| Platform | One click | Settings |
|---|---|---|
| **Vercel** | [![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/ishruq1317/atelier-forge) | Framework preset **Vite** (auto-detected) |
| **Netlify** | [![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/ishruq1317/atelier-forge) | Build `npm run build`, publish `dist` |
| **Cloudflare Pages** | Dashboard → *Workers & Pages* → *Create* → *Pages* → connect this repo | Build `npm run build`, output `dist` (deep links work out of the box: no `404.html` means SPA mode) |

## ✦ Quality checklist

- [x] Travertine & Smoked Basalt palette only, no indigo/purple, no cyan-on-navy, no gym template
- [x] Editorial serif + sans loaded with `font-display: swap`; glass, liquid pills and neu-depth controls meet WCAG AA contrast
- [x] Schedule and body-map are live and hand their class straight to the booking drawer
- [x] CHF calculator, dual-space comparer and 3-step drawer with bed/rack picker work end-to-end
- [x] 4+ motion systems with `prefers-reduced-motion` support
- [x] WebP only, every image under 200 KB, `srcset`, skeletons, explicit dimensions
- [x] Lighthouse 90+ on mobile (99) and desktop (100), LCP 1.4 s mobile, CLS 0
- [x] No horizontal scroll from 360 px to 2560 px, `100dvh` and safe-area insets on phones
- [x] Cookie banner with settings, Impressum / Privacy / AGB, EN ⇄ DE, CHF, Call / WhatsApp / Maps
- [x] `npm run build` passes type-check, lint and bundling with zero errors

## ✦ Credits

- Photography from [Unsplash](https://unsplash.com) (Unsplash License), re-encoded as WebP.
- Fonts: [Playfair Display](https://fonts.google.com/specimen/Playfair+Display) and [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) (SIL Open Font License).
- ATELIER FORGE, its coaches, members, prices and registration numbers are **fictional demo content**.

<div align="center">

**Demo crafted by [Hasin Ishruq](https://github.com/ishruq1317)** · white-label web builds for European boutique studios

</div>
