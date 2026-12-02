"use client";

import { useState } from "react";
import { site, whatsappLink } from "@/data/site";
import { packages } from "@/data/packages";

// Enquiry form. Sends the enquiry to your WhatsApp with a prefilled message
// (with an email fallback). No backend needed.
export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    tour: "",
    date: "",
    guests: "2",
    message: "",
  });

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const compose = () =>
    [
      `Hello One Trust Travel,`,
      ``,
      `Name: ${form.name || "-"}`,
      `Phone: ${form.phone || "-"}`,
      `Tour of interest: ${form.tour || "Not sure yet"}`,
      `Preferred date: ${form.date || "Flexible"}`,
      `Travellers: ${form.guests}`,
      ``,
      `${form.message || "Please share details and a quote."}`,
    ].join("\n");

  const onWhatsApp = (e) => {
    if (e) e.preventDefault();
    window.open(whatsappLink(compose()), "_blank", "noopener");
  };

  const onEmail = () => {
    const subject = encodeURIComponent("Tour enquiry — One Trust Travel");
    const body = encodeURIComponent(compose());
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  };

  const field =
    "w-full rounded-lg border border-graphite/10 bg-paper px-3 h-11 text-[15px] text-graphite placeholder:text-muted outline-none transition-colors duration-150 hover:border-graphite/20 focus-visible:border-saffron-deep focus-visible:ring-2 focus-visible:ring-saffron-deep/30";

  return (
    <form onSubmit={onWhatsApp} className="surface p-6 md:p-8">
      <h2 className="font-display text-2xl leading-8 text-graphite">Send an enquiry</h2>
      <p className="mt-1 text-sm leading-5 text-slate">It opens WhatsApp with your details filled in.</p>
      <div className="mt-6" />
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm leading-5 text-slate">Full name</label>
          <input className={field} value={form.name} onChange={set("name")} placeholder="Your name" required />
        </div>
        <div>
          <label className="mb-1.5 block text-sm leading-5 text-slate">Phone / WhatsApp</label>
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
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="mb-1.5 block text-sm leading-5 text-slate">Date</label>
            <input type="date" className={field} value={form.date} onChange={set("date")} />
          </div>
          <div>
            <label className="mb-1.5 block text-sm leading-5 text-slate">Guests</label>
            <input type="number" min="1" className={field} value={form.guests} onChange={set("guests")} />
          </div>
        </div>
      </div>
      <div className="mt-4">
        <label className="mb-1.5 block text-sm leading-5 text-slate">Message</label>
        <textarea className={`${field} h-auto min-h-[128px] resize-y py-3`} value={form.message} onChange={set("message")} placeholder="Tell us how you like to travel" />
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button type="submit" className="btn-gold flex-1">
          Send on WhatsApp
        </button>
        <button type="button" onClick={onEmail} className="btn-ghost flex-1">
          Send by email
        </button>
      </div>
      <p className="mt-4 text-center text-[13px] leading-5 text-muted">
        We usually reply within a few hours, 7 days a week.
      </p>
    </form>
  );
}
