import { site } from "@/data/site";

export const metadata = {
  title: "Privacy Policy",
  description:
    "How One Trust Travel collects, uses and protects your personal information when you use our website or make a tour enquiry.",
  alternates: { canonical: site.url + "/privacy" },
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  const updated = "26 December 2026";

  return (
    <section className="py-20 md:py-24">
      <div className="mx-auto max-w-3xl px-6">
        <h1 className="font-display text-3xl leading-tight tracking-[-0.01em] text-graphite md:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm leading-5 text-muted">Last updated: {updated}</p>

        <div className="mt-10 space-y-9 text-[15px] leading-relaxed text-slate">
          <p>
            This Privacy Policy explains how {site.name} (&quot;we&quot;, &quot;us&quot; or &quot;our&quot;)
            collects, uses and protects your personal information when you visit {site.url} or contact us about a
            tour. By using our website, you agree to the practices described below.
          </p>

          <div>
            <h2 className="font-display text-xl leading-7 text-graphite">Who we are</h2>
            <p className="mt-3">
              {site.name} is a private tour operator based in {site.address.city}, {site.address.state}, India. We
              design and run guided tours across India. You can reach us at {site.email} or {site.phoneDisplay}.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl leading-7 text-graphite">Information we collect</h2>
            <p className="mt-3">
              When you submit an enquiry through our website, we collect the details you provide — your name, email
              address, phone number, preferred travel dates, number of travellers, and the information in your
              message. When you browse the site, we also collect limited technical information automatically, such as
              your approximate location, device and browser type, the pages you view and how long you stay (see
              &quot;Cookies and analytics&quot; below).
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl leading-7 text-graphite">How we use your information</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>To respond to your enquiry and prepare your tour itinerary and quote</li>
              <li>To arrange your bookings, such as hotels, transport and guides</li>
              <li>To contact you about your trip before, during and after travel</li>
              <li>To improve our website, services and customer support</li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-xl leading-7 text-graphite">Cookies and analytics</h2>
            <p className="mt-3">
              We use Google Analytics and Microsoft Clarity to understand how visitors use our website — for example,
              which pages are viewed, approximate location and time spent on the site. These tools may set cookies and
              collect usage data in aggregate. We anonymise IP addresses where possible. You can refuse or delete
              cookies through your browser settings; some parts of the site may work less smoothly if you do.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl leading-7 text-graphite">How we share your information</h2>
            <p className="mt-3">
              We do not sell your personal information. We share it only where necessary to deliver your trip or run
              our website: with the travel partners needed to fulfil your booking (such as hotels and transport
              providers), and with the service providers that power our site, including our enquiry-form provider
              (Web3Forms), Google Analytics and Microsoft Clarity. These providers process your information on our
              behalf. We may also disclose information where required by law.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl leading-7 text-graphite">Data retention</h2>
            <p className="mt-3">
              We keep your enquiry and booking information only for as long as needed to serve you and to maintain our
              legitimate business records, after which it is securely deleted.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl leading-7 text-graphite">Your rights</h2>
            <p className="mt-3">
              You may ask us to access, correct or delete the personal information we hold about you, or to stop
              contacting you. Email us at {site.email} and we will respond.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl leading-7 text-graphite">Contact us</h2>
            <p className="mt-3">
              {site.name}
              <br />
              {site.address.line1}, {site.address.city}, {site.address.state} {site.address.pin}, India
              <br />
              Email: {site.email}
              <br />
              Phone: {site.phoneDisplay}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
