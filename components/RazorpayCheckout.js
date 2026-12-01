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
  const isTour = !!tour; // price is server-enforced for a specific tour
  const amt = Math.max(0, Number(amount) || 0);
  const total = isTour ? Math.max(0, Number(tour.priceINR) || 0) : amt;
  const payNow = Math.min(total, MAX); // what we actually charge now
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
      <div className="glass-card p-6 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-saffron to-saffron-deep text-white">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="3">
            <path d="M5 12l5 5L20 7" />
          </svg>
        </div>
        <h3 className="mt-3 font-display text-xl text-graphite">Payment received</h3>
        <p className="mt-1 text-sm text-slate">
          Thank you{paid.name ? `, ${paid.name}` : ""}! We'll be in touch to confirm your booking.
        </p>
        <div className="mx-auto mt-4 max-w-xs space-y-1 rounded-2xl border border-black/5 bg-fog p-4 text-left text-sm">
          <div className="flex justify-between"><span className="text-slate">Paid</span><span className="font-semibold text-graphite">{fmt(paid.amount)}</span></div>
          {balance > 0 && (
            <div className="flex justify-between"><span className="text-slate">On arrival</span><span className="text-graphite">{fmt(balance)}</span></div>
          )}
          <div className="flex justify-between"><span className="text-slate">Payment ID</span><span className="text-graphite">{paid.paymentId}</span></div>
        </div>
      </div>
    );
  }

  const field =
    "mt-1.5 w-full rounded-2xl border border-black/10 bg-fog px-4 py-3 text-sm text-graphite placeholder:text-slate/60 outline-none focus:border-saffron focus:bg-white";

  return (
    <div className="glass-card overflow-hidden p-6">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-saffron to-saffron-deep text-white">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="M3 10h18" />
          </svg>
        </span>
        <div>
          <div className="text-xs uppercase tracking-wider text-slate">Confirm your booking</div>
          <div className="font-medium text-graphite">Pay a secure deposit</div>
        </div>
      </div>
      <p className="mt-3 text-sm text-slate">
        Cards, UPI, netbanking and wallets accepted — secured by Razorpay.
      </p>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div>
          <label className="block text-xs uppercase tracking-wider text-slate">Your name</label>
          <input className={field} value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" />
        </div>
        <div>
          <label className="block text-xs uppercase tracking-wider text-slate">Phone</label>
          <input className={field} value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 / +1 ..." />
        </div>
      </div>
      <div className="mt-3">
        <label className="block text-xs uppercase tracking-wider text-slate">Email</label>
        <input type="email" className={field} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com" />
      </div>
      {isTour ? (
        <div className="mt-3 rounded-2xl border border-black/5 bg-fog px-4 py-3">
          <div className="text-xs uppercase tracking-wider text-slate">Tour</div>
          <div className="font-medium text-graphite">{tour.title}</div>
          <div className="mt-1 text-sm text-slate">Total price {fmt(total)} — set by us, secure</div>
        </div>
      ) : (
        <div className="mt-3">
          <label className="block text-xs uppercase tracking-wider text-slate">Amount (₹)</label>
          <input type="number" min="1" value={amount} onChange={(e) => setAmount(e.target.value)} className={field} />
        </div>
      )}

      {/* When the tour costs more than the limit, reassure the traveller */}
      {balance > 0 && (
        <div className="mt-3 rounded-2xl border border-saffron/20 bg-saffron/5 p-4 text-sm">
          <p className="font-semibold text-graphite">
            Pay only {fmt(payNow)} now to confirm your booking.
          </p>
          <p className="mt-1 text-slate">
            The balance of <span className="font-semibold text-graphite">{fmt(balance)}</span> is
            paid on arrival at your destination, before your tour begins — so you book with
            complete peace of mind.
          </p>
        </div>
      )}

      {status === "error" && (
        <div className="mt-3 rounded-xl bg-rose/10 px-4 py-2.5 text-sm text-rose-deep">
          {msg}{" "}
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="font-semibold underline">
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
        <p className="mt-2 text-center text-xs text-slate/70">
          Total tour {fmt(amt)} · {fmt(payNow)} now · {fmt(balance)} on arrival
        </p>
      )}
    </div>
  );
}
