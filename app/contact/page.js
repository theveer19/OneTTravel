import ContactForm from "@/components/ContactForm";
import { generalFaqs } from "@/data/content";
import StructuredData from "@/components/StructuredData";
import FaqList from "@/components/FaqList";
import RazorpayButton from "@/components/RazorpayButton";
import RazorpayCheckout from "@/components/RazorpayCheckout";
import Reveal from "@/components/Reveal";
import Icon from "@/components/Icon";
import PageHeader from "@/components/PageHeader";
import { site, whatsappLink } from "@/data/site";

export const metadata = {
  title: "Contact — Plan Your India Trip",
  description:
    "Get in touch with One Trust Travel. Message us on WhatsApp, email or send an enquiry for a private, tailor-made India tour quotation.",
  alternates: { canonical: site.url + "/contact" },
};

export default function ContactPage() {
  const generalFaqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: generalFaqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const cards = [
    { icon: "phone", label: "Call us", value: site.phoneDisplay, href: `tel:+${site.phoneIntl}` },
    { icon: "chat", label: "WhatsApp", value: site.phoneDisplay, href: whatsappLink() },
    { icon: "mail", label: "Email", value: site.email, href: `mailto:${site.email}` },
    {
      icon: "pin",
      label: "Office",
      value: `${site.address.line1}, ${site.address.city}`,
      href: null,
    },
  ];

  return (
    <>
      <PageHeader
        image="/img/photos/taj-garden-1600.webp"
        alt="The Taj Mahal seen across its gardens"
        title="Plan your India trip"
        intro="Tell us your dates and ideas. We'll reply with a private itinerary and a clear, all-inclusive quote."
      />

      <StructuredData data={generalFaqLd} />

      {/* FAQ */}
      <section className="border-t border-graphite/[0.06] py-24">
        <div className="container-x max-w-3xl">
          <FaqList items={generalFaqs} />
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-x grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-12">
          {/* Info */}
          <div className="space-y-4">
            <Reveal className="surface overflow-hidden">
              <ul className="divide-y divide-graphite/[0.08]">
                {cards.map((c) => {
                  const Row = c.href ? "a" : "div";
                  const linkProps = c.href
                    ? { href: c.href, target: c.href.startsWith("http") ? "_blank" : undefined, rel: "noopener noreferrer" }
                    : {};
                  return (
                    <li key={c.label}>
                      <Row
                        {...linkProps}
                        className={`flex items-center gap-4 px-6 py-4 ${
                          c.href
                            ? "transition-colors duration-150 hover:bg-mist focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-saffron-deep"
                            : ""
                        }`}
                      >
                        <Icon name={c.icon} className="h-5 w-5 shrink-0 text-muted" />
                        <span className="min-w-0">
                          <span className="block text-[13px] leading-5 text-muted">{c.label}</span>
                          <span className="block break-words text-[15px] leading-6 text-graphite">{c.value}</span>
                        </span>
                      </Row>
                    </li>
                  );
                })}
                <li className="flex items-center gap-4 px-6 py-4">
                  <Icon name="clock" className="h-5 w-5 shrink-0 text-muted" />
                  <span>
                    <span className="block text-[13px] leading-5 text-muted">Hours</span>
                    <span className="block text-[15px] leading-6 text-graphite">Open 7 days · 9am – 9pm IST</span>
                  </span>
                </li>
              </ul>
              <iframe
                title="One Trust Travel location"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(
                  site.address.line1 + ", " + site.address.city + ", " + site.address.state
                )}&output=embed`}
                className="h-56 w-full border-0 border-t border-graphite/[0.08] grayscale"
                loading="lazy"
              />
            </Reveal>

            {/* Secure payment (shows only when Razorpay is configured) */}
            <Reveal>
              <RazorpayCheckout />
              <RazorpayButton />
            </Reveal>
          </div>

          {/* Form */}
          <Reveal delay={0.05}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
