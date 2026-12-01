import Link from "next/link";
import Reveal from "@/components/Reveal";
import StructuredData from "@/components/StructuredData";
import { destinations } from "@/data/destinations";
import { site } from "@/data/site";

export const metadata = {
  title: "India Tours by Destination — Agra, Delhi, Jaipur, Rajasthan & More",
  description:
    "Explore India tours by destination — the Taj Mahal and Agra, the Golden Triangle, Jaipur, Jodhpur, Udaipur, Jaisalmer, Varanasi and Ranthambore tiger safaris. Private, guided, honestly priced.",
  alternates: { canonical: site.url + "/destinations" },
};

export default function DestinationsIndex() {
  return (
    <>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: destinations.map((d, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: d.name,
            url: `${site.url}/destinations/${d.slug}`,
          })),
        }}
      />
      <section className="relative overflow-hidden pt-36 pb-16">
        <div className="pointer-events-none absolute inset-0">
          <img src="/img/photos/taj-garden-1600.webp" alt="" className="h-full w-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-b from-mist via-mist/90 to-mist" />
        </div>
        <div className="container-x relative text-center">
          <span className="eyebrow justify-center">Destinations</span>
          <h1 className="mt-4 font-display text-5xl font-semibold leading-tight text-graphite md:text-6xl">
            India tours by <span className="text-gradient-gold">destination</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-slate">
            From the Taj Mahal to the Thar Desert — choose where you want to go,
            and we'll shape a private, guided trip around it.
          </p>
        </div>
      </section>

      <section className="pb-28">
        <div className="container-x grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((d, i) => (
            <Reveal key={d.slug} delay={(i % 3) * 0.06}>
              <Link
                href={`/destinations/${d.slug}`}
                className="group relative block aspect-[5/4] overflow-hidden rounded-3xl shadow-soft"
              >
                <img src={d.cover} alt={d.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <span className="shine-band" />
                <div className="absolute inset-x-6 bottom-6">
                  <h2 className="font-display text-2xl text-white">{d.name}</h2>
                  <span className="mt-1 inline-block text-sm text-white/80 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    Explore {d.name} tours →
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
