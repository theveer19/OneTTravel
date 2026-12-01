import ContactForm from "@/components/ContactForm";
import RazorpayButton from "@/components/RazorpayButton";
import RazorpayCheckout from "@/components/RazorpayCheckout";
import Reveal from "@/components/Reveal";
import Icon from "@/components/Icon";
import { site, whatsappLink } from "@/data/site";

export const metadata = {
  title: "Contact — Plan Your India Trip",
  description:
    "Get in touch with One Trust Travel. Message us on WhatsApp, email or send an enquiry for a private, tailor-made India tour quotation.",
  alternates: { canonical: site.url + "/contact" },
};

export default function ContactPage() {
  const cards = [
    { icon: "phone", label: "Call us", value: site.phoneDisplay, href: `tel:+${site.phoneIntl}` },
    { icon: "chat", label: "WhatsApp", value: site.phoneDisplay, href: whatsappLink() },
    { icon: "mail", label: "Email", value: site.email, href: `mailto:${site.email}` },
    {
      icon: "pin",
      label: "Office",
      value: `${site.address.line1}, ${site.address.city}`,
      href: "#",
    },
  ];

  return (
    <>
      <section className="relative overflow-hidden pt-36 pb-14">
        <div className="pointer-events-none absolute inset-0">
          <img src="/img/photos/taj-garden-1600.webp" alt="" className="h-full w-full object-cover opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-b from-mist via-mist/90 to-mist" />
        </div>
        <div className="container-x relative text-center">
          <span className="eyebrow justify-center">Get in touch</span>
          <h1 className="mt-4 font-display text-5xl font-semibold leading-tight text-graphite md:text-6xl">
            Let's plan your <span className="text-gradient-gold">journey</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-slate">
            Tell us your dates and ideas — we'll reply with a private itinerary
            and a clear, all-inclusive quote.
          </p>
        </div>
      </section>

      <section className="pb-28">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          {/* Info */}
          <div>
            <div className="grid gap-4 sm:grid-cols-2">
              {cards.map((c) => (
                <Reveal key={c.label}>
                  <a
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="glass-card flex h-full flex-col gap-3 p-6 transition hover:-translate-y-1 hover:border-gold/40"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold/15 text-gold-deep">
                      <Icon name={c.icon} className="h-5 w-5" />
                    </span>
                    <span className="text-xs uppercase tracking-wider text-slate">{c.label}</span>
                    <span className="font-medium text-graphite">{c.value}</span>
                  </a>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-4">
              <div className="glass-card overflow-hidden">
                <div className="flex items-center gap-3 p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold/15 text-gold-deep">
                    <Icon name="clock" className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-slate">Hours</div>
                    <div className="font-medium text-graphite">Open 7 days · 9am – 9pm IST</div>
                  </div>
                </div>
                <iframe
                  title="One Trust Travel location"
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(
                    site.address.line1 + ", " + site.address.city + ", " + site.address.state
                  )}&output=embed`}
                  className="h-56 w-full border-0 grayscale"
                  loading="lazy"
                />
              </div>
            </Reveal>

            {/* Secure payment (shows only when Razorpay is configured) */}
            <Reveal className="mt-4">
              <RazorpayCheckout />
              <RazorpayButton />
            </Reveal>
          </div>

          {/* Form */}
          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
