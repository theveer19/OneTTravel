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
        Ready to lock in your dates? Pay a deposit securely via Razorpay — cards,
        UPI, netbanking and wallets accepted.
      </p>
      {/* Razorpay injects the button into this form */}
      <form ref={formRef} className="mt-4" />
    </div>
  );
}
