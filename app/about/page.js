import Link from "next/link";
import Reveal from "@/components/Reveal";
import PageHeader from "@/components/PageHeader";
import CtaPanel from "@/components/CtaPanel";
import { site, whatsappLink } from "@/data/site";

export const metadata = {
  title: "About Us — One Trust Travel",
  description:
    "A small, hands-on India travel team based in Gwalior. Private cars, licensed guides, honest prices — and a founder who answers the phone. Here's our story.",
  alternates: { canonical: site.url + "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        image="/img/photos/haveli-1600.webp"
        alt="A carved sandstone haveli courtyard in Rajasthan"
        eyebrow="About us"
        title="A small team that plans India by hand"
      />

      {/* Founder letter */}
      <section className="py-16 md:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[320px_1fr] lg:gap-16">
          <Reveal>
            <div className="overflow-hidden rounded-2xl bg-fog lg:sticky lg:top-28">
              <img src="/img/founder.webp" alt="Brajesh Gurjar, founder of One Trust Travel" className="aspect-[4/5] w-full object-cover" />
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="max-w-2xl">
              <p className="font-display text-2xl leading-[36px] text-graphite">
                Hello — I'm Brajesh, and I run One Trust Travel out of a small
                office in Gwalior. We're not a big agency with a call centre.
                We're a handful of people who plan India trips the way we'd want
                ours planned: privately, honestly, and with someone you can
                actually reach.
              </p>
              <p className="mt-5 leading-relaxed text-slate">
                I started this because too many first trips to India go the same
                way — a packed coach, a rushed Taj Mahal at midday, a guide who
                steers you into a marble shop he earns a cut from. It leaves
                people exhausted and a little cheated. I wanted the opposite:
                your own car and driver, a licensed guide who actually tells you
                something, the Taj at sunrise before the crowds, and a price with
                nothing hidden in it.
              </p>
              <p className="mt-5 leading-relaxed text-slate">
                So that's what we do. We plan every route by hand around your
                dates and how you like to travel. We stay in the hotels before we
                put them on your itinerary. And when you're on the road and
                something changes — a late flight, a sick stomach, a sudden
                change of heart — you have one WhatsApp number, and a real person
                answers it, day or night.
              </p>
              <p className="mt-5 leading-relaxed text-slate">
                We're still small, and honestly that's the point. It means your
                trip is planned by the person you're talking to, not passed down
                a chain. If that sounds like the way you'd want to see India,
                send me a message. I'd be glad to help.
              </p>

              <div className="mt-8 border-t border-graphite/10 pt-6">
                <div className="font-display text-2xl text-graphite">Brajesh Gurjar</div>
                <div className="mt-1 text-sm text-muted">Founder · One Trust Travel · {site.address.city}, {site.address.state}</div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a href={whatsappLink("Hi Brajesh, I read your note and I'd like to plan a trip.")} target="_blank" rel="noopener noreferrer" className="btn-gold">
                  Message me on WhatsApp
                </a>
                <Link href="/packages" className="btn-ghost">See our tours</Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Credentials — E-E-A-T trust strip */}
      <section className="border-t border-graphite/[0.06] py-12">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <span className="eyebrow">Registered &amp; accountable</span>
            <h2 className="mt-3 font-display text-2xl leading-8 text-graphite md:text-3xl md:leading-10">
              A real, registered business you can check
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Registered business", "One Trust Travel is a registered Indian MSME — Udyam Reg. UDYAM-MP-20-0097410."],
              ["Based in India", `Our office is in ${site.address.city}, ${site.address.state} — not a faceless overseas booking site.`],
              ["Owner-run", "Your trip is planned by the founder and a small team, never passed down a call-centre chain."],
              ["Licensed on the ground", "Licensed local guides and private, permit-carrying vehicles on every route we run."],
            ].map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.05} className="border-t border-graphite/10 pt-4">
                <h3 className="font-display text-base leading-6 text-graphite">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="border-y border-graphite/[0.06] bg-fog py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <span className="eyebrow">How we work</span>
            <h2 className="mt-3 font-display text-4xl font-normal leading-tight tracking-[-0.02em] text-graphite md:text-5xl">
              Three promises we don't bend on
            </h2>
          </Reveal>
          <ol className="mt-12 grid gap-x-10 md:grid-cols-3">
            {[
              ["Private, every time", "Your own car, driver and guide. You never share a coach or run on someone else's clock."],
              ["Honest money", "One written price. No hidden extras, and no forced shopping stops where guides earn a commission."],
              ["Someone who answers", "One WhatsApp number for the whole trip, and a real person — often me — on the other end."],
            ].map(([t, d], i) => (
              <Reveal as="li" key={t} delay={i * 0.05} className="border-t border-graphite/10 py-6">
                <span className="font-mono text-[13px] leading-5 text-muted">0{i + 1}</span>
                <h3 className="mt-3 font-display text-xl leading-7 text-graphite">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">{d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <CtaPanel
        title="Come and see India with us"
        text="Tell us your dates and what you're hoping for. We'll reply with a plan and an honest price, usually within a few hours."
        primary={{ label: "WhatsApp us" }}
        secondary={{ label: "Contact", href: "/contact" }}
      />
    </>
  );
}
