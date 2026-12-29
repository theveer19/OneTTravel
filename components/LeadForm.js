"use client";

import { useState } from "react";
import { site, whatsappLink } from "@/data/site";

// Short enquiry form for ad landing pages. Four visible fields only, because
// every extra field lowers enquiries. Fires conversion events for Google Ads /
// Tag Manager / GA4 when an enquiry is delivered.
export default function LeadForm({ page = "landing", tourOfInterest = "" }) {
  const [form, setForm] = useState({ name: "", contact: "", date: "", guests: "2" });
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const isEmail = form.contact.includes("@");

  const text = () =>
    [
      "Hello One Trust Travel,",
      "",
      `Name: ${form.name || "-"}`,
      `Contact: ${form.contact || "-"}`,
      `Tour of interest: ${tourOfInterest || "Not sure yet"}`,
      `Travel date: ${form.date || "Flexible"}`,
      `Travellers: ${form.guests}`,
      "",
      "Please send me a quote.",
    ].join("\n");

  const track = (event, extra = {}) => {
    try {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event, page_slug: page, tour: tourOfInterest, ...extra });
      if (typeof window.gtag === "function") {
        window.gtag("event", event, { page_slug: page, tour: tourOfInterest, ...extra });
      }
    } catch {
      /* tracking must never break the form */
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!site.web3formsKey) {
      window.open(whatsappLink(text()), "_blank", "noopener");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: site.web3formsKey,
          subject: `New enquiry (${page}) — ${form.name || "Website visitor"}`,
          from_name: "One Trust Travel landing page",
          name: form.name,
          ...(isEmail ? { email: form.contact } : {}),
          contact: form.contact,
          landing_page: page,
          tour_of_interest: tourOfInterest || "Not sure yet",
          travel_date: form.date || "Flexible",
          travellers: form.guests,
          message: "Quote request from ad landing page.",
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus("success");
        track("generate_lead", { form: "landing_quote" });
        try {
          // Google Ads conversion: "Submit lead form"
          if (typeof window.gtag === "function") {
            window.gtag("event", "conversion", { send_to: "AW-18663700231/C_IMCPqku9cdEIfuxcNF" });
          }
        } catch {
          /* ignore */
        }
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const field =
    "w-full rounded-lg border border-graphite/10 bg-paper px-3 h-12 text-[15px] text-graphite placeholder:text-muted outline-none transition-colors duration-150 hover:border-graphite/20 focus-visible:border-saffron-deep focus-visible:ring-2 focus-visible:ring-saffron-deep/30";

  if (status === "success") {
    return (
      <div className="surface p-6 text-center md:p-8">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-saffron/15">
          <svg viewBox="0 0 24 24" aria-hidden className="h-7 w-7 text-saffron-deep" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
        </div>
        <h2 className="mt-4 font-display text-2xl leading-8 text-graphite">Thank you, we have your request</h2>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate">
          We will send your quote {isEmail ? <>to <span className="font-medium text-graphite">{form.contact}</span> </> : ""}within a few hours, 7 days a week.
        </p>
        <a
          href={whatsappLink(text())}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track("whatsapp_click", { location: "form_success" })}
          className="btn-gold mt-5 inline-flex"
        >
          Want a faster reply? Message us on WhatsApp
        </a>
      </div>
    );
  }

  const sending = status === "sending";

  return (
    <form onSubmit={onSubmit} className="surface p-5 shadow-card md:p-7" id="quote-form">
      <h2 className="font-display text-2xl leading-8 text-graphite">Get your free quote</h2>
      <p className="mt-1 text-sm leading-5 text-slate">Takes 30 seconds. We reply within a few hours.</p>
      <div className="mt-5 grid gap-3">
        <input className={field} value={form.name} onChange={set("name")} placeholder="Your name" aria-label="Your name" required autoComplete="name" />
        <input className={field} value={form.contact} onChange={set("contact")} placeholder="Email or WhatsApp number" aria-label="Email or WhatsApp number" required autoComplete="email" />
        <div className="grid grid-cols-2 gap-3">
          <input type="date" className={field} value={form.date} onChange={set("date")} aria-label="Travel date" />
          <input type="number" min="1" className={field} value={form.guests} onChange={set("guests")} aria-label="Number of travellers" placeholder="Travellers" />
        </div>
      </div>

      {status === "error" && (
        <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm leading-5 text-red-700">
          Sorry, that did not send. Please message us on WhatsApp or email {site.email}.
        </p>
      )}

      <button type="submit" disabled={sending} className="btn-gold mt-4 w-full disabled:opacity-60">
        {sending ? "Sending…" : "Get my free quote"}
      </button>
      <a
        href={whatsappLink(text())}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track("whatsapp_click", { location: "form" })}
        className="btn-ghost mt-3 w-full"
      >
        Or chat on WhatsApp
      </a>
      <p className="mt-3 text-center text-[13px] leading-5 text-muted">No payment now. Only 25% to confirm later.</p>
    </form>
  );
}
