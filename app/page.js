import Link from "next/link";
import Hero from "@/components/home/Hero";
import OfferBand from "@/components/OfferBand";
import WelcomePromise from "@/components/WelcomePromise";
import Reveal from "@/components/Reveal";
import PackageCard from "@/components/PackageCard";
import Parallax from "@/components/Parallax";
import Icon from "@/components/Icon";
import StructuredData from "@/components/StructuredData";
import { featuredPackages, packages } from "@/data/packages";
import { whyChooseUs, experiences } from "@/data/content";
import { destinations as destPages } from "@/data/destinations";
import { site, whatsappLink } from "@/data/site";

const homeDestinations = [
  "taj-mahal-tours",
  "golden-triangle-tours",
  "rajasthan-tours",
  "jaipur-tours",
  "udaipur-tours",
  "varanasi-tours",
]
  .map((s) => destPages.find((d) => d.slug === s))
  .filter(Boolean);

const guestPhotos = Array.from({ length: 9 }, (_, i) => `/img/guests/guest-${i + 1}.webp`);

export const metadata = {
  title: "Premium India Tours & Golden Triangle Packages",
  description: site.description,
};

const iconTiles = [
  "from-saffron to-saffron-deep",
  "from-rose to-rose-deep",
  "from-peacock to-peacock-deep",
  "from-saffron-deep to-rose",
  "from-peacock to-saffron",
  "from-rose-deep to-peacock",
];

export default function HomePage() {
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: packages.slice(0, 10).map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: p.title,
      url: `${site.url}/packages/${p.slug}`,
    })),
  };

  return (
    <>
      <StructuredData data={itemList} />
      <Hero />

      {/* FESTIVE OFFER BAND */}
      <OfferBand />

      {/* FEATURED TOURS */}
      <section id="tours" className="relative py-24 md:py-32">
        <div className="container-x">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <Reveal>
              <span className="eyebrow">
                <span className="h-px w-8 bg-gold-deep" /> Signature journeys
              </span>
              <h2 className="mt-4 max-w-2xl font-display text-4xl font-semibold leading-tight text-graphite md:text-5xl">
                Our most-loved <span className="text-gradient-gold">India tours</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <Link href="/packages" className="btn-ghost shrink-0">
                View all {packages.length} tours
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {featuredPackages.slice(0, 6).map((p, i) => (
              <PackageCard key={p.id} pkg={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="relative overflow-hidden bg-fog py-24 md:py-32">
        <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-gold-light/20 blur-3xl" />
        <div className="container-x relative">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow justify-center">Why travel with us</span>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-graphite md:text-5xl">
              Reasons travellers <span className="text-gradient-gold">choose One Trust</span>
            </h2>
            <p className="mt-5 text-slate">
              We're small on purpose — the person who plans your trip is the
              person who answers your messages. Here's what that gets you.
            </p>
          </Reveal>

          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {whyChooseUs.map((w, i) => (
              <Reveal key={w.title} delay={(i % 3) * 0.08}>
                <div className="surface group h-full p-7 transition duration-500 hover:-translate-y-1 hover:shadow-card">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${iconTiles[i % iconTiles.length]} text-white shadow-soft transition duration-500 group-hover:scale-110 group-hover:rotate-6`}>
                    <Icon name={w.icon} />
                  </div>
                  <h3 className="mt-5 font-display text-xl text-graphite">{w.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate">{w.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12 text-center">
            <Link href="/why-choose-us" className="btn-ghost">
              More about our promise
            </Link>
          </Reveal>
        </div>
      </section>

      {/* THE ONE TRUST WELCOME (gift, festival, jamming) */}
      <WelcomePromise />

      {/* FOUNDER NOTE */}
      <section className="py-20">
        <div className="container-x max-w-3xl">
          <Reveal>
            <span className="eyebrow">From the founder</span>
            <blockquote className="mt-5 font-display text-2xl leading-snug text-graphite md:text-[2rem]">
              “A first trip to India shouldn't mean a packed coach and a rushed
              Taj at midday. I built One Trust Travel so yours won't.”
            </blockquote>
            <div className="mt-6 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <img src="/img/founder.webp" alt="Brajesh Gurjar" className="h-12 w-12 rounded-full object-cover ring-2 ring-saffron/30" />
                <div>
                  <div className="font-semibold text-graphite">Brajesh Gurjar</div>
                  <div className="text-sm text-slate">Founder · Gwalior, India</div>
                </div>
              </div>
              <Link href="/about" className="shrink-0 text-sm font-semibold text-saffron-deep hover:underline">
                Read our story →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PARALLAX JOURNEY BAND (uploaded image) */}
      <Parallax src="/img/photos/taj-hero-1800.webp" alt="The Taj Mahal at sunrise">
        <Reveal>
          <span className="eyebrow justify-center text-gold-light">The world is waiting</span>
          <h2 className="mt-5 font-display text-4xl font-semibold leading-tight text-white md:text-6xl">
            Every great story begins
            <br /> the moment you <span className="text-gradient-gold">set out</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-white/85">
            Tell us how you like to travel, and we'll shape a private India
            itinerary around it — your pace, your comfort, your trust.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link href="/packages" className="btn-gold">Start planning</Link>
            <a
              href={whatsappLink("Hi One Trust Travel, I'd like a custom itinerary.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
            >
              Design a custom trip
            </a>
          </div>
        </Reveal>
      </Parallax>

      {/* DESTINATIONS */}
      <section className="py-24 md:py-32">
        <div className="container-x">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow justify-center">Where you'll go</span>
            <h2 className="mt-4 font-display text-4xl font-semibold text-graphite md:text-5xl">
              Iconic <span className="text-gradient-gold">destinations</span>
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {homeDestinations.map((d, i) => (
              <Reveal key={d.slug} delay={(i % 3) * 0.07}>
                <Link
                  href={`/destinations/${d.slug}`}
                  className="group relative block aspect-[5/4] overflow-hidden rounded-3xl shadow-soft"
                >
                  <img
                    src={d.cover}
                    alt={d.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                  <span className="shine-band" />
                  <div className="absolute inset-x-6 bottom-6 flex items-center justify-between">
                    <span className="font-display text-2xl text-white">{d.name}</span>
                    <span className="flex h-10 w-10 translate-x-2 items-center justify-center rounded-full border border-white/40 text-white opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
                      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCES MARQUEE */}
      <section className="overflow-hidden border-y border-black/5 bg-fog py-20">
        <Reveal className="container-x mb-10 text-center">
          <span className="eyebrow justify-center">Unmissable experiences</span>
        </Reveal>
        <div className="group relative flex overflow-hidden">
          <div className="flex shrink-0 animate-marquee gap-5 pr-5 group-hover:[animation-play-state:paused]">
            {[...experiences, ...experiences].map((e, i) => (
              <div
                key={i}
                className="relative h-56 w-80 shrink-0 overflow-hidden rounded-3xl shadow-soft"
              >
                <img src={e.img} alt={e.title} loading="lazy" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <span className="absolute bottom-5 left-5 font-display text-xl text-white">
                  {e.title}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REAL TRAVELLERS GALLERY */}
      <section className="py-24 md:py-32">
        <div className="container-x">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow justify-center">Real travellers</span>
            <h2 className="mt-3 font-display text-4xl font-semibold text-graphite md:text-5xl">
              Guests we've hosted
            </h2>
            <p className="mt-4 text-slate">
              A few of the travellers we've guided across India — many of these
              were snapped on the fast train to Agra, on the way to the Taj.
            </p>
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {guestPhotos.map((src, i) => (
              <Reveal key={src} delay={(i % 3) * 0.05}>
                <div className="group relative aspect-square overflow-hidden rounded-2xl shadow-soft">
                  <img
                    src={src}
                    alt="A One Trust Travel guest in India"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-24 md:py-28">
        <div className="container-x">
          <Reveal className="relative mx-auto max-w-4xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-saffron via-saffron-deep to-rose p-10 text-center shadow-card md:p-16">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-rose-deep/40 blur-3xl" />
            <div className="relative">
              <h2 className="font-display text-4xl font-semibold leading-tight text-white md:text-5xl">
                Ready to see India <span className="text-white underline decoration-white/50 decoration-4 underline-offset-4">the right way?</span>
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-white/85">
                Send us your dates and ideas. You'll get a clear, all-inclusive
                quotation and a private itinerary — no pressure, no hidden costs.
              </p>
              <div className="mt-9 flex flex-wrap justify-center gap-4">
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-saffron-deep shadow-soft transition hover:-translate-y-0.5">
                  Chat on WhatsApp
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/15"
                >
                  Request a quote
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
