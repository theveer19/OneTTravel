# One Trust Travel — Premium India Tours Website

A premium tour-and-travel website built with **Next.js 14 (App Router)**, Tailwind
CSS, Framer Motion and Lenis smooth scroll. Designed to feel high-end: glassmorphism
navigation, maximalist hero and sections, an Apple-style minimal footer, page-to-page
transitions, and strong SEO.

## Features

- **17 tour packages** pulled from the Tajview itinerary set, each priced **+₹10,000**.
- **Glassmorphism navbar** with a mega-menu, **minimal footer**.
- **Book-style page transitions** between every route (`app/template.js`).
- **Smooth scrolling** (Lenis) and scroll-reveal animations throughout.
- **Floating WhatsApp button** on every page.
- **Currency converter** (INR → USD / EUR / GBP / AED) that updates all prices live.
- **Language translator** (Google Translate) in the navbar, on every page.
- **"Why Choose Us"** section + dedicated page, written for SEO.
- Full **SEO**: per-page metadata, Open Graph, JSON-LD (TravelAgency + TouristTrip),
  `sitemap.xml` and `robots.txt`.

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000

To build for production:

```bash
npm run build
npm start
```

## Where to edit things

| What | File |
|------|------|
| Brand name, phone, email, address, currency rates | `data/site.js` |
| Tour packages (titles, prices, images, details) | `data/packages.js` |
| "Why choose us", testimonials, destinations | `data/content.js` |
| Colours / theme | `tailwind.config.js` |
| Photos | `public/img/photos/` |

### Prices
Every price in `data/packages.js` already includes the **+₹10,000** adjustment over
the original Tajview rates. Change `priceINR` on any package to adjust.

### Contact details
`data/site.js` currently uses the OneT business phone/WhatsApp (`+91 70004 18227`) and
a placeholder email (`info@onetrusttravel.com`). Update these to the travel brand's own
line and inbox before going live.

### Deploy
The site is a standard Next.js app — deploy to **Vercel** in one click, or any Node host.
After deploying, set the live domain in `data/site.js` (`site.url`) so SEO tags, the
sitemap and structured data use the correct URL.

## Tech

- Next.js 14 · React 18
- Tailwind CSS 3
- Framer Motion 11
- Lenis (smooth scroll)
