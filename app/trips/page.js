import Reveal from "@/components/Reveal";
import PageHeader from "@/components/PageHeader";
import StoryCard from "@/components/StoryCard";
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
      <PageHeader
        image="/img/photos/udaipur-lake-1600.webp"
        alt="Udaipur's City Palace above Lake Pichola"
        title="Journeys we've planned"
        intro="Real itineraries, real travellers and honest detail, including what we changed on the ground. See how we'd plan yours."
      />

      <section className="py-16 md:py-24">
        <div className="container-x grid gap-6 md:grid-cols-3">
          {trips.map((t, i) => (
            <Reveal key={t.slug} delay={(i % 3) * 0.05}>
              <StoryCard
                href={`/trips/${t.slug}`}
                image={t.cover}
                title={t.title}
                meta={t.snapshot.from}
                aside={t.snapshot.days}
                text={t.excerpt}
                cta="Read the trip"
              />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
