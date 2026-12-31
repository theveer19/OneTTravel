import PageHeader from "@/components/PageHeader";
import { generalFaqs } from "@/data/content";
import StructuredData from "@/components/StructuredData";
import FaqList from "@/components/FaqList";
import PackagesExplorer from "@/components/PackagesExplorer";
import { site } from "@/data/site";
import { categories } from "@/data/packages";

export const metadata = {
  title: "India Tour Packages — Taj Mahal, Golden Triangle & Rajasthan",
  description:
    "Browse every One Trust Travel tour — Taj Mahal day trips, Golden Triangle routes, Rajasthan circuits, Varanasi and wildlife safaris. Private cars, licensed guides, honest pricing.",
  alternates: { canonical: site.url + "/packages" },
};

export default function PackagesPage({ searchParams }) {
  const generalFaqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: generalFaqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const initial =
    categories.find((c) => c.slug === searchParams?.category)?.slug || "all";

  return (
    <>
      <PageHeader
        image="/img/photos/amber-fort-1600.webp"
        alt="Amber Fort above Maota Lake, Jaipur"
        title="India tour packages"
        intro="From a single sunrise at the Taj to a thirteen-day desert circuit. Every tour is private and can be tailored. Prices are per person and fully transparent."
      />

      <StructuredData data={generalFaqLd} />

      {/* FAQ */}
      <section className="border-t border-graphite/[0.06] py-24">
        <div className="container-x max-w-3xl">
          <FaqList items={generalFaqs} />
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-x">
          <PackagesExplorer initialCategory={initial} />
        </div>
      </section>
    </>
  );
}
