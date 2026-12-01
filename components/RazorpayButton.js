"use client";

import { useEffect, useRef } from "react";
import { site } from "@/data/site";

// Razorpay Payment Button — a no-backend, hosted secure payment widget.
// Create the button in your Razorpay dashboard and paste its ID into
// data/site.js (site.razorpayButtonId). Renders nothing until configured.
export default function RazorpayButton() {
  const formRef = useRef(null);

  useEffect(() => {
    if (!site.razorpayButtonId || !formRef.current) return;
    if (formRef.current.querySelector("script")) return; // avoid double-inject
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/payment-button.js";
    s.async = true;
    s.setAttribute("data-payment_button_id", site.razorpayButtonId);
    formRef.current.appendChild(s);
  }, []);

  if (!site.razorpayButtonId) return null;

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
        Ready to lock in your dates? Pay a deposit securely via Razorpay — cards,
        UPI, netbanking and wallets accepted.
      </p>
      {/* Razorpay injects the button into this form */}
      <form ref={formRef} className="mt-4" />
    </div>
  );
}
