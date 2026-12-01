import Link from "next/link";
import Reveal from "@/components/Reveal";
import Icon from "@/components/Icon";
import { whyChooseUs } from "@/data/content";
import { site, whatsappLink } from "@/data/site";

export const metadata = {
  title: "Why Choose Us — Private, Trusted India Tours",
  description:
    "Local experts, fully private tours, licensed guides, hand-picked hotels, transparent pricing and 24/7 support. Here's why travellers choose One Trust Travel for India.",
  alternates: { canonical: site.url + "/why-choose-us" },
};

const stats = [
  ["17+", "Signature tours"],
  ["6", "States covered"],
  ["100%", "Private trips"],
  ["24/7", "WhatsApp support"],
];

export default function WhyPage() {
  return (
    <>
      <section className="relative overflow-hidden pt-36 pb-16">
        <div className="pointer-events-none absolute inset-0">
          <img src="/img/photos/haveli-1600.webp" alt="" className="h-full w-full object-cover opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-b from-mist via-mist/90 to-mist" />
        </div>
        <div className="container-x relative text-center">
          <span className="eyebrow justify-center">Why One Trust</span>
          <h1 className="mt-4 font-display text-5xl font-semibold leading-tight text-graphite md:text-6xl">
            Built on <span className="text-gradient-gold">trust</span>, run by experts
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-slate">
            We keep our tours private, our guides licensed and our pricing
            honest — so you can relax and simply enjoy India.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-black/5 bg-fog py-10">
        <div className="container-x grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map(([n, l]) => (
            <Reveal key={l} className="text-center">
              <div className="font-display text-4xl font-semibold text-gold-deep">{n}</div>
              <div className="mt-1 text-xs uppercase tracking-wider text-slate">{l}</div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Detailed reasons */}
      <section className="py-24">
        <div className="container-x space-y-5">
          {whyChooseUs.map((w, i) => (
            <Reveal key={w.title} delay={(i % 2) * 0.05}>
              <div className="glass-card flex flex-col gap-5 p-7 sm:flex-row sm:items-center md:p-9">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-gold-light/20 to-gold-deep/10 text-gold ring-1 ring-gold/30">
                  <Icon name={w.icon} className="h-7 w-7" />
                </div>
                <div>
                  <h2 className="font-display text-2xl text-graphite">
                    <span className="mr-3 text-gold/60">0{i + 1}</span>
                    {w.title}
                  </h2>
                  <p className="mt-2 max-w-3xl text-slate">{w.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="pb-28">
        <div className="container-x">
          <Reveal className="glass-card mx-auto max-w-4xl p-10 text-center md:p-14">
            <h2 className="font-display text-3xl font-semibold text-graphite md:text-4xl">
              Let's plan something you'll <span className="text-gradient-gold">remember</span>
            </h2>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/packages" className="btn-gold">Browse tours</Link>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-ghost">Chat with us</a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
