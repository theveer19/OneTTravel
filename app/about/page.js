import Link from "next/link";
import Reveal from "@/components/Reveal";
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
      <section className="relative overflow-hidden pt-36 pb-12">
        <div className="pointer-events-none absolute inset-0">
          <img src="/img/photos/udaipur-lake-1600.webp" alt="" className="h-full w-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-b from-mist via-mist/90 to-mist" />
        </div>
        <div className="container-x relative max-w-3xl">
          <span className="eyebrow">About us</span>
          <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-graphite md:text-6xl">
            A small team that plans India by hand
          </h1>
        </div>
      </section>

      {/* Founder letter */}
      <section className="pb-6 pt-6">
        <div className="container-x grid gap-10 lg:grid-cols-[320px_1fr] lg:gap-16">
          <Reveal>
            <div className="overflow-hidden rounded-3xl shadow-card lg:sticky lg:top-28">
              <img src="/img/founder.webp" alt="Brajesh Gurjar, founder of One Trust Travel" className="aspect-[4/5] w-full object-cover" />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="max-w-2xl">
              <p className="text-lg leading-relaxed text-graphite/90">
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

              <div className="mt-8 border-t border-black/10 pt-5">
                <div className="font-display text-2xl text-graphite">Brajesh Gurjar</div>
                <div className="text-sm text-slate">Founder · One Trust Travel · {site.address.city}, {site.address.state}</div>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <a href={whatsappLink("Hi Brajesh, I read your note and I'd like to plan a trip.")} target="_blank" rel="noopener noreferrer" className="btn-gold">
                  Message me on WhatsApp
                </a>
                <Link href="/packages" className="btn-ghost">See our tours</Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* How we work */}
      <section className="mt-16 border-y border-black/5 bg-fog py-20">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <span className="eyebrow">How we work</span>
            <h2 className="mt-3 font-display text-3xl text-graphite md:text-4xl">
              Three promises we don't bend on
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              ["Private, every time", "Your own car, driver and guide. You never share a coach or run on someone else's clock."],
              ["Honest money", "One written price. No hidden extras, and no forced shopping stops where guides earn a commission."],
              ["Someone who answers", "One WhatsApp number for the whole trip, and a real person — often me — on the other end."],
            ].map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.08}>
                <div className="h-full rounded-3xl border border-black/5 bg-paper p-7 shadow-soft">
                  <div className="font-display text-4xl text-saffron/40">0{i + 1}</div>
                  <h3 className="mt-3 font-display text-xl text-graphite">{t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact strip */}
      <section className="py-20">
        <div className="container-x max-w-3xl text-center">
          <h2 className="font-display text-3xl font-semibold text-graphite md:text-4xl">
            Come and see India with us
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-slate">
            Tell us your dates and what you're hoping for. We'll reply with a
            plan and an honest price — usually within a few hours.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-gold">WhatsApp us</a>
            <Link href="/contact" className="btn-ghost">Contact</Link>
          </div>
        </div>
      </section>
    </>
  );
}
