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
    "w-full rounded-2xl border border-black/10 bg-fog px-4 py-3 text-sm text-graphite placeholder:text-slate/60 outline-none transition focus:border-saffron focus:bg-white";

  return (
    <form onSubmit={onWhatsApp} className="glass-card p-7 md:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs uppercase tracking-wider text-slate">Full name</label>
          <input className={field} value={form.name} onChange={set("name")} placeholder="Your name" required />
        </div>
        <div>
          <label className="mb-1.5 block text-xs uppercase tracking-wider text-slate">Phone / WhatsApp</label>
          <input className={field} value={form.phone} onChange={set("phone")} placeholder="+91 ..." />
        </div>
        <div>
          <label className="mb-1.5 block text-xs uppercase tracking-wider text-slate">Tour of interest</label>
          <select className={field} value={form.tour} onChange={set("tour")}>
            <option value="" className="bg-white">Not sure yet</option>
            {packages.map((p) => (
              <option key={p.id} value={p.title} className="bg-white">{p.title}</option>
            ))}
          </select>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="mb-1.5 block text-xs uppercase tracking-wider text-slate">Date</label>
            <input type="date" className={field} value={form.date} onChange={set("date")} />
          </div>
          <div>
            <label className="mb-1.5 block text-xs uppercase tracking-wider text-slate">Guests</label>
            <input type="number" min="1" className={field} value={form.guests} onChange={set("guests")} />
          </div>
        </div>
      </div>
      <div className="mt-4">
        <label className="mb-1.5 block text-xs uppercase tracking-wider text-slate">Message</label>
        <textarea className={`${field} min-h-[120px] resize-none`} value={form.message} onChange={set("message")} placeholder="Tell us how you like to travel..." />
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button type="submit" className="btn-gold flex-1">
          Send on WhatsApp
        </button>
        <button type="button" onClick={onEmail} className="btn-ghost flex-1">
          Send by email
        </button>
      </div>
      <p className="mt-4 text-center text-xs text-slate/70">
        We usually reply within a few hours, 7 days a week.
      </p>
    </form>
  );
}
