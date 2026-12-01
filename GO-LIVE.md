# One Trust Travel — Go-Live & Get-Enquiries Checklist

A website only produces enquiries once people can find it. This is the order to
do things in after the site is built.

## 1. Deploy the site
- [ ] Register **onetrusttravel.com** (Cloudflare Registrar = cheapest steady price).
- [ ] Deploy on **Vercel** (free, best for Next.js): push the project to GitHub → import on vercel.com → Deploy.
- [ ] In Vercel → Settings → Domains, add `onetrusttravel.com` and set the DNS as Vercel shows.
- [ ] Confirm the live site loads on the real domain.

## 2. Make Google aware of the site (this is what brings organic enquiries)
- [ ] Create a **Google Search Console** account → add `onetrusttravel.com` → verify (DNS or Vercel).
- [ ] Submit the sitemap: `https://onetrusttravel.com/sitemap.xml`.
- [ ] Use "URL Inspection" to request indexing of the homepage and top tour pages.
- [ ] Repeat the same in **Bing Webmaster Tools** (free, quick).

## 3. Turn on analytics (so you see where visitors come from)
- [ ] Create a **Google Analytics 4** property → copy the Measurement ID (`G-XXXXXXXXXX`).
- [ ] Paste it into `data/site.js` → `gaId: "G-XXXXXXXXXX"` → redeploy.
- [ ] After a few days, check **Reports → Acquisition** to see your real traffic sources
      (Organic Search / Direct / Referral / Social / Paid). That answers "where do enquiries come from".

## 4. Google Business Profile (the single biggest lever for a tour operator)
- [ ] Create/claim a **Google Business Profile** with your real Gwalior/Agra address.
- [ ] Primary category: **Tour operator**. Add photos, tours with prices, WhatsApp link, hours.
- [ ] Verify the profile (postcard, phone or video).

## 5. Enquiries: make sure they reach you
- [ ] **Formspree:** create a free form at formspree.io → set notification email →
      paste the form ID into `data/site.js` → `formspreeId: "..."`. Send a test enquiry to confirm.
- [ ] The floating **WhatsApp** button and the **Plan my trip** planner are already live.

## 6. Payments (optional) — Razorpay
- [ ] Create a **Razorpay** account and complete business KYC.
- [ ] In the dashboard: **Payment Products → Payment Button** → create a button (e.g. "Pay deposit").
- [ ] Copy its ID (`pl_XXXXXXXXXXXX`) → paste into `data/site.js` → `razorpayButtonId: "..."`.
      A secure "Pay a deposit" box then appears on the Contact page. No keys or backend needed.
- [ ] For international customers, enable **International Payments** in Razorpay (needs activation).

## 7. Trust signals (turn visitors into enquiries)
- [ ] Ask every past guest for a **Google review** (send the review link by WhatsApp on their last day).
- [ ] Aim for 8–10 new reviews a month. Reply to every review personally.
- [ ] List the business on **TripAdvisor**, and (for reach) **Viator / GetYourGuide**.

## 8. Faster traffic while SEO builds
- [ ] Run **Google Search Ads** on high-intent terms (e.g. "golden triangle tour", "taj mahal tour from delhi").
- [ ] Run **Meta (Instagram/Facebook) ads** to a tour page or the planner.
- [ ] Point ad links at the matching tour page, not just the homepage.

## 9. Keep it fresh (ongoing)
- [ ] Publish 2–4 new guides a month (next up: India e-Visa guide, Varanasi in 2 days, packing list).
- [ ] Refresh Taj ticket prices, visa facts and "last updated" dates each quarter.
- [ ] In Search Console, improve pages ranking in positions 5–20 each month.

---

### Reality check
- A brand-new domain takes **weeks to a few months** to rank organically. Ads + Google Business Profile
  bring enquiries fastest in the meantime.
- The website converts the visitor; **a traffic source brings the visitor.** Steps 2, 4 and 8 are the ones
  that actually put people on the site.
