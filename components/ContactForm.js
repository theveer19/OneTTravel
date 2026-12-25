"use client";

import { useState } from "react";
import { site, whatsappLink } from "@/data/site";
import { packages } from "@/data/packages";

// Enquiry form. Sends the enquiry straight to your inbox via Web3Forms
// (set site.web3formsKey), with a WhatsApp option as a backup.
export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    tour: "",
    date: "",
    guests: "2",
    message: "",
  });
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const compose = () =>
    [
      `Hello One Trust Travel,`,
      ``,
      `Name: ${form.name || "-"}`,
      `Email: ${form.email || "-"}`,
      `Phone: ${form.phone || "-"}`,
      `Tour of interest: ${form.tour || "Not sure yet"}`,
      `Preferred date: ${form.date || "Flexible"}`,
      `Travellers: ${form.guests}`,
      ``,
      `${form.message || "Please share details and a quote."}`,
    ].join("\n");

  const onSubmit = async (e) => {
    e.preventDefault();
    // No key configured — fall back to WhatsApp so nothing breaks.
    if (!site.web3formsKey) {
      onWhatsApp();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: site.web3formsKey,
          subject: `New tour enquiry — ${form.name || "Website visitor"}`,
          from_name: "One Trust Travel website",
          name: form.name,
          email: form.email,
          phone: form.phone || "Not given",
          tour_of_interest: form.tour || "Not sure yet",
          preferred_date: form.date || "Flexible",
          travellers: form.guests,
          message: form.message || "Please share details and a quote.",
        }),
      });
      const data = await res.json();
      setStatus(data.success ? "success" : "error");
    } catch {
      setStatus("error");
    }
  };

  const onWhatsApp = (e) => {
    if (e) e.preventDefault();
    window.open(whatsappLink(compose()), "_blank", "noopener");
  };

  const field =
    "w-full rounded-lg border border-graphite/10 bg-paper px-3 h-11 text-[15px] text-graphite placeholder:text-muted outline-none transition-colors duration-150 hover:border-graphite/20 focus-visible:border-saffron-deep focus-visible:ring-2 focus-visible:ring-saffron-deep/30";

  // Success state — enquiry delivered to the inbox.
  if (status === "success") {
    return (
      <div className="surface p-6 md:p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-saffron/15">
          <svg viewBox="0 0 24 24" aria-hidden className="h-7 w-7 text-saffron-deep" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
        </div>
        <h2 className="mt-4 font-display text-2xl leading-8 text-graphite">Thank you — enquiry received</h2>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate">
          We&apos;ve got your details{form.email ? <> and will reply to <span className="font-medium text-graphite">{form.email}</span></> : ""} within a few hours, 7 days a week.
        </p>
        <p className="mt-5 text-sm leading-5 text-slate">Prefer to chat now?</p>
        <a
          href={whatsappLink(compose())}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold mt-3 inline-flex"
        >
          Message us on WhatsApp
        </a>
      </div>
    );
  }

  const sending = status === "sending";

  return (
    <form onSubmit={onSubmit} className="surface p-6 md:p-8">
      <h2 className="font-display text-2xl leading-8 text-graphite">Send an enquiry</h2>
      <p className="mt-1 text-sm leading-5 text-slate">Tell us what you&apos;re looking for — we&apos;ll reply by email within a few hours.</p>
      <div className="mt-6" />
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm leading-5 text-slate">Full name</label>
          <input className={field} value={form.name} onChange={set("name")} placeholder="Your name" required />
        </div>
        <div>
          <label className="mb-1.5 block text-sm leading-5 text-slate">Email</label>
          <input type="email" className={field} value={form.email} onChange={set("email")} placeholder="you@example.com" required />
        </div>
        <div>
          <label className="mb-1.5 block text-sm leading-5 text-slate">Phone / WhatsApp <span className="text-muted">(optional)</span></label>
          <input className={field} value={form.phone} onChange={set("phone")} placeholder="+44 7700 900123" />
        </div>
        <div>
          <label className="mb-1.5 block text-sm leading-5 text-slate">Tour of interest</label>
          <select className={field} value={form.tour} onChange={set("tour")}>
            <option value="" className="bg-white">Not sure yet</option>
            {packages.map((p) => (
              <option key={p.id} value={p.title} className="bg-white">{p.title}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1.5 block text-sm leading-5 text-slate">Preferred date</label>
          <input type="date" className={field} value={form.date} onChange={set("date")} />
        </div>
        <div>
          <label className="mb-1.5 block text-sm leading-5 text-slate">Travellers</label>
          <input type="number" min="1" className={field} value={form.guests} onChange={set("guests")} />
        </div>
      </div>
      <div className="mt-4">
        <label className="mb-1.5 block text-sm leading-5 text-slate">What are you looking for?</label>
        <textarea className={`${field} h-auto min-h-[128px] resize-y py-3`} value={form.message} onChange={set("message")} placeholder="e.g. We're 2 travellers from the US wanting a 6-day Golden Triangle tour in January, 5-star hotels." />
      </div>

      {status === "error" && (
        <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm leading-5 text-red-700">
          Sorry, something went wrong sending your enquiry. Please try WhatsApp below, or email us at {site.email}.
        </p>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button type="submit" disabled={sending} className="btn-gold flex-1 disabled:opacity-60">
          {sending ? "Sending…" : "Send enquiry"}
        </button>
        <button type="button" onClick={onWhatsApp} className="btn-ghost flex-1">
          Or message on WhatsApp
        </button>
      </div>
      <p className="mt-4 text-center text-[13px] leading-5 text-muted">
        We usually reply within a few hours, 7 days a week.
      </p>
    </form>
  );
}
