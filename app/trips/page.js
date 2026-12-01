import Link from "next/link";
import Reveal from "@/components/Reveal";
import StructuredData from "@/components/StructuredData";
import { trips } from "@/data/trips";
import { site } from "@/data/site";

export const metadata = {
  title: "Real Trips — India Tour Case Studies & Traveller Stories",
  description:
    "Real India trips we've planned — a London family's Golden Triangle, a US couple's sunrise Taj layover, a Sydney honeymoon in Rajasthan. See the itineraries and results.",
  alternates: { canonical: site.url + "/trips" },
};

export default function TripsIndex() {
  return (
    <>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: trips.map((t, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: t.title,
            url: `${site.url}/trips/${t.slug}`,
          })),
        }}
      />
      <section className="relative overflow-hidden pt-36 pb-16">
        <div className="pointer-events-none absolute inset-0">
          <img src="/img/photos/udaipur-lake-1600.webp" alt="" className="h-full w-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-b from-mist via-mist/90 to-mist" />
        </div>
        <div className="container-x relative text-center">
          <span className="eyebrow justify-center">Real trips</span>
          <h1 className="mt-4 font-display text-5xl font-semibold leading-tight text-graphite md:text-6xl">
            Journeys we've <span className="text-gradient-gold">planned</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-slate">
            Real itineraries, real travellers, honest detail — including what we
            changed on the ground. See how we'd plan yours.
          </p>
        </div>
      </section>

      <section className="pb-28">
        <div className="container-x grid gap-7 md:grid-cols-3">
          {trips.map((t, i) => (
            <Reveal key={t.slug} delay={(i % 3) * 0.08}>
              <Link
                href={`/trips/${t.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-black/5 bg-paper shadow-soft transition-shadow duration-500 hover:shadow-card"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img src={t.cover} alt={t.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1100ms] group-hover:scale-110" />
                  <span className="shine-band" />
                  <span className="absolute left-4 top-4 rounded-full bg-black/40 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                    {t.snapshot.days}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-xs font-semibold uppercase tracking-wider text-saffron-deep">
                    {t.snapshot.from}
                  </span>
                  <h2 className="mt-2 font-display text-xl leading-snug text-graphite transition-colors group-hover:text-saffron-deep">
                    {t.title}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate">{t.excerpt}</p>
                  <span className="mt-4 text-sm font-semibold text-saffron-deep">Read the trip →</span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
