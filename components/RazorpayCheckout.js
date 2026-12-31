"use client";

import { useState } from "react";
import { site, whatsappLink } from "@/data/site";

function loadScript(src) {
  return new Promise((resolve) => {
    if (document.querySelector(`script[src="${src}"]`)) return resolve(true);
    const s = document.createElement("script");
    s.src = src;
    s.onload = () => resolve(true);
    s.onerror = () => resolve(false);
    document.body.appendChild(s);
  });
}

// Full Razorpay Checkout with server-side order creation, signature + payment
// verification, auto-capture and payer records. Shows only when
// site.razorpayEnabled is true (keys set in .env.local).
export default function RazorpayCheckout({ tour = null }) {
  const [amount, setAmount] = useState(25000);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [msg, setMsg] = useState("");
  const [paid, setPaid] = useState(null);

  if (!site.razorpayEnabled) return null;

  const MAX = site.razorpayMaxPerTxn || 40000;
  const DEPOSIT_RATE = 0.25; // the 25% deposit promised on every tour page
  const isTour = !!tour; // price is server-enforced for a specific tour
  const amt = Math.max(0, Number(amount) || 0);
  const total = isTour ? Math.max(0, Number(tour.priceINR) || 0) : amt;
  // For a tour we charge the advertised 25% deposit, never the whole price.
  // MAX is only a ceiling (Razorpay's per-transaction limit), not the amount.
  const deposit = isTour && total > 0 ? Math.max(1, Math.round(total * DEPOSIT_RATE)) : total;
  const payNow = Math.min(deposit, MAX); // what we actually charge now
  const balance = Math.max(0, total - payNow); // paid on arrival
  const fmt = (n) => "₹" + Number(n).toLocaleString("en-IN");

  const fail = (m) => {
    setStatus("error");
    setMsg(m);
  };

  const pay = async () => {
    if (!name.trim()) return fail("Please enter your name first.");
    setStatus("loading");
    setMsg("");

    const ok = await loadScript("https://checkout.razorpay.com/v1/checkout.js");
    if (!ok) return fail("Couldn't load the payment window. Check your connection and retry.");

    let order;
    try {
      const res = await fetch("/api/razorpay/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          isTour
            ? { tour: tour.slug, notes: { customer: name } }
            : {
                amount: payNow,
                notes: {
                  purpose: "Tour deposit",
                  customer: name,
                  tour_total: amt,
                  balance_on_arrival: balance,
                },
              }
        ),
      });
      order = await res.json();
      if (!res.ok || order.error) throw new Error(order.error || "order failed");
    } catch (e) {
      return fail("Payments aren't set up correctly yet. Please message us on WhatsApp.");
    }

    const rzp = new window.Razorpay({
      key: order.keyId,
      amount: order.amount,
      currency: order.currency,
      name: site.name,
      description: balance > 0 ? "Tour booking deposit" : "Tour payment",
      order_id: order.orderId,
      theme: { color: "#ff9933" },
      prefill: { name, email, contact: phone },
      retry: { enabled: true },
      handler: async (response) => {
        setStatus("loading");
        try {
          const v = await fetch("/api/razorpay/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...response, name, email, contact: phone }),
          });
          const data = await v.json();
          if (data.valid && data.captured) {
            setPaid(data.payer);
            setStatus("success");
            if (typeof window !== "undefined" && window.gtag) {
              window.gtag("event", "purchase", {
                value: data.payer?.amount || payNow,
                currency: "INR",
                transaction_id: data.payer?.paymentId,
              });
            }
          } else if (data.valid && !data.captured) {
            // Payment went through but capture/confirmation is pending.
            fail(
              "Your payment is being confirmed. If the amount was deducted, please send us the payment ID on WhatsApp and we'll verify it right away."
            );
          } else {
            fail("We couldn't verify this payment. If money was deducted, please contact us with the payment ID.");
          }
        } catch (e) {
          fail("Something went wrong verifying the payment. If money was deducted, please contact us.");
        }
      },
      modal: { ondismiss: () => setStatus("idle") },
    });

    // Gracefully handle a failed/cancelled payment instead of breaking.
    rzp.on("payment.failed", (resp) => {
      const reason = resp?.error?.description || "The payment didn't go through.";
      fail(`${reason} No money was taken — please try again or pay via WhatsApp.`);
    });

    rzp.open();
    setStatus("idle");
  };

  // Success — show a receipt with who paid
  if (status === "success" && paid) {
    return (
      <div className="surface p-6 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#16a34a]/10 text-[#15803d]">
          <svg viewBox="0 0 24 24" aria-hidden className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12l5 5L20 7" />
          </svg>
        </div>
        <h3 className="mt-3 font-display text-xl text-graphite">Payment received</h3>
        <p className="mt-1 text-sm text-slate">
          Thank you{paid.name ? `, ${paid.name}` : ""}. We'll be in touch to confirm your booking.
        </p>
        <div className="mx-auto mt-4 max-w-xs space-y-1 rounded-xl border border-graphite/[0.08] bg-mist p-4 text-left text-sm tabular-nums">
          <div className="flex justify-between"><span className="text-slate">Paid</span><span className="font-medium text-graphite">{fmt(paid.amount)}</span></div>
          {balance > 0 && (
            <div className="flex justify-between"><span className="text-slate">On arrival</span><span className="text-graphite">{fmt(balance)}</span></div>
          )}
          <div className="flex justify-between"><span className="text-slate">Payment ID</span><span className="text-graphite">{paid.paymentId}</span></div>
        </div>
      </div>
    );
  }

  const field =
    "w-full rounded-lg border border-graphite/10 bg-paper px-3 h-11 text-[15px] text-graphite placeholder:text-muted outline-none transition-colors duration-150 hover:border-graphite/20 focus-visible:border-saffron-deep focus-visible:ring-2 focus-visible:ring-saffron-deep/30";

  return (
    <div className="surface p-6">
      <div className="flex items-start gap-3">
        <svg viewBox="0 0 24 24" aria-hidden className="h-5 w-5 shrink-0 text-muted" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M3 10h18" />
        </svg>
        <div>
          <div className="font-display text-xl leading-7 text-graphite">Pay a secure deposit</div>
          <div className="text-[13px] leading-5 text-muted">Confirm your booking</div>
        </div>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-slate">
        Cards, UPI, netbanking and wallets accepted — secured by Razorpay.
      </p>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm leading-5 text-slate">Your name</label>
          <input className={field} value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" />
        </div>
        <div>
          <label className="mb-1.5 block text-sm leading-5 text-slate">Phone</label>
          <input className={field} value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 / +1 ..." />
        </div>
      </div>
      <div className="mt-3">
        <label className="mb-1.5 block text-sm leading-5 text-slate">Email</label>
        <input type="email" className={field} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com" />
      </div>
      {isTour ? (
        <div className="mt-3 rounded-xl border border-graphite/[0.08] bg-mist px-4 py-3">
          <div className="text-[13px] leading-5 text-muted">Tour</div>
          <div className="font-medium text-graphite">{tour.title}</div>
          <div className="mt-1 text-sm tabular-nums text-slate">Total price {fmt(total)}, set by us</div>
        </div>
      ) : (
        <div className="mt-3">
          <label className="mb-1.5 block text-sm leading-5 text-slate">Amount (₹)</label>
          <input type="number" min="1" value={amount} onChange={(e) => setAmount(e.target.value)} className={field} />
        </div>
      )}

      {/* When the tour costs more than the limit, reassure the traveller */}
      {balance > 0 && (
        <div className="mt-3 rounded-xl border border-graphite/[0.08] bg-mist p-4 text-sm">
          <p className="font-medium tabular-nums text-graphite">
            Pay only {fmt(payNow)} now to confirm your booking{isTour && payNow < MAX ? " — the 25% deposit" : ""}.
          </p>
          <p className="mt-1 text-slate">
            The balance of <span className="font-medium tabular-nums text-graphite">{fmt(balance)}</span> is
            paid on arrival at your destination, before your tour begins — so you book with
            complete peace of mind.
          </p>
        </div>
      )}

      {status === "error" && (
        <div role="alert" className="mt-3 rounded-lg bg-[#dc2626]/[0.08] px-4 py-3 text-sm text-[#b91c1c]">
          {msg}{" "}
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="font-medium underline">
            Message us
          </a>
        </div>
      )}

      <button
        onClick={pay}
        disabled={status === "loading" || payNow < 1}
        className="btn-gold mt-4 w-full disabled:opacity-60"
      >
        {status === "loading"
          ? "Please wait…"
          : balance > 0
          ? `Pay ${fmt(payNow)} deposit now`
          : `Pay ${fmt(payNow)}`}
      </button>

      {balance > 0 && (
        <p className="mt-2 text-center text-[13px] leading-5 tabular-nums text-muted">
          Total tour {fmt(total)} · {fmt(payNow)} now · {fmt(balance)} on arrival
        </p>
      )}
    </div>
  );
}
