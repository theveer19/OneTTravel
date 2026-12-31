// Central site configuration — edit brand, contact and SEO details here.
export const site = {
  name: "One Trust Travel",
  shortName: "One Trust",
  tagline: "India, travelled the way it deserves",
  // Festive / seasonal offer. Set enabled:false to hide it everywhere instantly.
  // The discount is applied at quotation time (so secure deposit flow is unaffected);
  // travellers mention the code when they enquire or book on WhatsApp.
  offer: {
    enabled: false,
    badge: "Christmas & New Year Special",
    percent: 25,
    headline: "25% off every India tour this festive season",
    sub: "Our gift to travellers this Christmas — the saving is applied to your final quote.",
    code: "XMAS25",
    until: "Book by 2 Jan 2026",
  },
  description:
    "One Trust Travel crafts private, expertly guided journeys across India — the Taj Mahal, the Golden Triangle, Rajasthan, Varanasi and wildlife trails. Private cars, licensed guides and honest, all-inclusive pricing.",
  // Must match the primary domain in Vercel (the apex 308-redirects to www).
  // Used for canonicals, sitemap, robots.txt, Open Graph and JSON-LD.
  url: "https://www.onetrusttravel.com",
  locale: "en_IN",
  // Contact details — update to the travel brand's own line/inbox when ready.
  phoneDisplay: "+91 70004 18227",
  phoneIntl: "917000418227",
  whatsapp: "917000418227",
  email: "onetrusttravel@zohomail.in",
  // Paste your Google Analytics 4 Measurement ID here (e.g. "G-XXXXXXXXXX")
  // to see who visits, from where, and how they found you. Leave empty to disable.
  gaId: "G-12ZSKFP2KL",
  clarityId: "zyhy7h3c7a",
  web3formsKey: "2bee567a-626f-43b4-83c6-0bcc6540cda9",
  // Formspree form ID — create a free form at formspree.io, copy the ID from
  // the endpoint https://formspree.io/f/XXXXXXXX and paste just the "XXXXXXXX"
  // here. Enquiries from the contact form will then land in your Formspree
  // inbox (and email). Leave empty to fall back to WhatsApp only.
  formspreeId: "",
  // Razorpay Payment Button ID — no-code option. In the Razorpay dashboard
  // create a Payment Button, copy its ID ("pl_XXXXXXXXXXXX") and paste here.
  // Used only when razorpayEnabled is false. Leave empty to hide.
  razorpayButtonId: "",
  // Full Razorpay Checkout (custom amounts, server-verified). Set this to true
  // AFTER you add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET to a .env.local file
  // (see .env.example). This shows a secure "Pay a deposit" box on the Contact
  // page. Requires a Node host (e.g. Vercel) — not static export.
  razorpayEnabled: true,
  // Max amount (₹) Razorpay will accept per transaction on your account.
  // If a tour costs more, the checkout charges only this as a booking deposit
  // and tells the traveller the balance is paid on arrival. Raise this once
  // Razorpay increases your per-transaction limit.
  razorpayMaxPerTxn: 40000,
  address: {
    line1: "Kailash Vihar, 225, City Centre",
    city: "Gwalior",
    state: "Madhya Pradesh",
    pin: "474002",
    country: "India",
  },
  // Paste full profile URLs (e.g. "https://instagram.com/yourhandle").
  // Empty values are left out of the TravelAgency schema's sameAs.
  social: {
    instagram: "",
    facebook: "",
    youtube: "",
  },
  // Approx. conversion rates from INR. Update periodically or wire to a live API.
  currencyRates: {
    INR: { rate: 1, symbol: "₹", label: "Indian Rupee" },
    USD: { rate: 0.012, symbol: "$", label: "US Dollar" },
    EUR: { rate: 0.011, symbol: "€", label: "Euro" },
    GBP: { rate: 0.0094, symbol: "£", label: "British Pound" },
    AED: { rate: 0.044, symbol: "AED ", label: "UAE Dirham" },
  },
};

export const whatsappLink = (text) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    text || "Hello One Trust Travel, I'd like to know more about your India tours."
  )}`;
