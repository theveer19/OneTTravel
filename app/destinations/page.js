import Reveal from "@/components/Reveal";
import PageHeader from "@/components/PageHeader";
import DestinationTile from "@/components/DestinationTile";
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
      <PageHeader
        image="/img/photos/taj-garden-1600.webp"
        alt="The Taj Mahal seen across its gardens"
        title="India tours by destination"
        intro="From the Taj Mahal to the Thar Desert. Choose where you want to go, and we'll shape a private, guided trip around it."
      />

      <section className="py-16 md:py-24">
        <div className="container-x grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((d, i) => (
            <Reveal key={d.slug} delay={(i % 3) * 0.05}>
              <DestinationTile href={`/destinations/${d.slug}`} image={d.cover} name={d.name} as="h2" />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
