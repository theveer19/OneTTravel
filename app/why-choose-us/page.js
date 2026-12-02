import Reveal from "@/components/Reveal";
import Icon from "@/components/Icon";
import PageHeader from "@/components/PageHeader";
import CtaPanel from "@/components/CtaPanel";
import { packages } from "@/data/packages";
import { whyChooseUs } from "@/data/content";
import { site } from "@/data/site";

export const metadata = {
  title: "Why Choose Us — Private, Trusted India Tours",
  description:
    "Local experts, fully private tours, licensed guides, hand-picked hotels, transparent pricing and 24/7 support. Here's why travellers choose One Trust Travel for India.",
  alternates: { canonical: site.url + "/why-choose-us" },
};

export default function WhyPage() {
  const stats = [
    [String(packages.length), "Signature tours"],
    ["6", "States covered"],
    ["100%", "Private trips"],
    ["24/7", "WhatsApp support"],
  ];

  return (
    <>
      <PageHeader
        image="/img/photos/haveli-1600.webp"
        alt="A carved sandstone haveli courtyard in Rajasthan"
        title="Why travellers choose One Trust"
        intro="We keep our tours private, our guides licensed and our pricing honest, so you can relax and simply enjoy India."
      />

      {/* Stats */}
      <section className="border-b border-graphite/[0.06] bg-paper">
        <dl className="container-x grid grid-cols-2 md:grid-cols-4">
          {stats.map(([n, l], i) => (
            <div key={l} className={`py-8 md:py-10 ${i > 0 ? "md:border-l md:border-graphite/[0.08] md:pl-8" : ""}`}>
              <dt className="text-sm leading-5 text-muted">{l}</dt>
              <dd className="mt-2 text-4xl font-medium leading-none tracking-[-0.02em] tabular-nums text-graphite">{n}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Detailed reasons */}
      <section className="py-24">
        <ol className="container-x">
          {whyChooseUs.map((w, i) => (
            <Reveal
              as="li"
              key={w.title}
              className="grid gap-4 border-t border-graphite/10 py-8 last:border-b md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-10"
            >
              <div className="flex items-start gap-4">
                <span className="mt-2 w-6 shrink-0 font-mono text-[13px] leading-5 text-muted">0{i + 1}</span>
                <h2 className="font-display text-2xl leading-8 text-graphite">{w.title}</h2>
              </div>
              <div className="flex items-start gap-4 md:pt-1">
                <Icon name={w.icon} className="mt-0.5 hidden h-5 w-5 shrink-0 text-muted md:block" />
                <p className="max-w-2xl leading-relaxed text-slate">{w.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </section>

      <CtaPanel
        title="Let's plan your India trip"
        text="Tell us your dates and how you like to travel. You'll get a private itinerary and one written price."
        primary={{ label: "Chat with us" }}
        secondary={{ label: "Browse tours", href: "/packages" }}
      />
    </>
  );
}
