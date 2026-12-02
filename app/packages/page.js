import PageHeader from "@/components/PageHeader";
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

      <section className="py-16 md:py-24">
        <div className="container-x">
          <PackagesExplorer initialCategory={initial} />
        </div>
      </section>
    </>
  );
}
