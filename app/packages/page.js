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
      {/* Page header */}
      <section className="relative overflow-hidden pt-36 pb-16">
        <div className="pointer-events-none absolute inset-0">
          <img
            src="/img/photos/amber-fort-1600.webp"
            alt=""
            className="h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-mist via-mist/90 to-mist" />
        </div>
        <div className="container-x relative text-center">
          <span className="eyebrow justify-center">Tour packages</span>
          <h1 className="mt-4 font-display text-5xl font-semibold leading-tight text-graphite md:text-6xl">
            Find your <span className="text-gradient-gold">India journey</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-slate">
            From a single sunrise at the Taj to a thirteen-day desert circuit —
            every tour is private and tailor-ready. Prices are per person and
            fully transparent.
          </p>
        </div>
      </section>

      <section className="pb-28">
        <div className="container-x">
          <PackagesExplorer initialCategory={initial} />
        </div>
      </section>
    </>
  );
}
