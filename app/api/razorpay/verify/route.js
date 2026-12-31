// Verifies a Razorpay payment properly:
// 1) checks the signature (so it can't be faked),
// 2) fetches the real payment from Razorpay to confirm it was captured,
// 3) captures it if it's only authorised,
// 4) returns who paid, and emails you the details (if Formspree is set).
import crypto from "node:crypto";
import { site } from "@/data/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function razorpayAuth() {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  return {
    keyId,
    keySecret,
    header: "Basic " + Buffer.from(`${keyId}:${keySecret}`).toString("base64"),
  };
}

export async function POST(req) {
  const { keyId, keySecret, header } = razorpayAuth();
  if (!keyId || !keySecret) {
    return Response.json({ valid: false, error: "Not configured" }, { status: 500 });
  }

  let body = {};
  try {
    body = await req.json();
  } catch (e) {
    return Response.json({ valid: false }, { status: 400 });
  }

  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = body;
  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    return Response.json({ valid: false }, { status: 400 });
  }

  // 1) Signature check
  const expected = crypto
    .createHmac("sha256", keySecret)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest("hex");

  let signatureOk = false;
  try {
    const a = Buffer.from(expected);
    const b = Buffer.from(String(razorpay_signature));
    signatureOk = a.length === b.length && crypto.timingSafeEqual(a, b);
  } catch (e) {
    signatureOk = false;
  }
  if (!signatureOk) {
    return Response.json({ valid: false, reason: "signature_mismatch" }, { status: 400 });
  }

  // 2) Fetch the real payment from Razorpay (never trust the browser alone)
  let payment;
  try {
    const res = await fetch(`https://api.razorpay.com/v1/payments/${razorpay_payment_id}`, {
      headers: { Authorization: header },
    });
    if (!res.ok) throw new Error("fetch failed");
    payment = await res.json();
  } catch (e) {
    return Response.json({ valid: true, captured: false, reason: "fetch_failed" }, { status: 502 });
  }

  // Confirm it belongs to this order
  if (payment.order_id !== razorpay_order_id) {
    return Response.json({ valid: false, reason: "order_mismatch" }, { status: 400 });
  }

  // 3) Capture if only authorised
  if (payment.status === "authorized") {
    try {
      const cap = await fetch(
        `https://api.razorpay.com/v1/payments/${razorpay_payment_id}/capture`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: header },
          body: JSON.stringify({ amount: payment.amount, currency: payment.currency }),
        }
      );
      if (cap.ok) payment = await cap.json();
    } catch (e) {
      /* leave as authorised; reported below */
    }
  }

  const captured = payment.status === "captured";
  const payer = {
    paymentId: payment.id,
    amount: payment.amount / 100,
    currency: payment.currency,
    email: payment.email || body.email || "",
    contact: payment.contact || body.contact || "",
    name: body.name || "",
    method: payment.method || "",
    status: payment.status,
  };

  // 4) Notify you by email so you have a record of who paid.
  // Uses Web3Forms (site.web3formsKey) — the same service the enquiry forms
  // use — and falls back to Formspree if that is the one configured.
  // Without this, a traveller can pay a deposit and you would never be told.
  if (captured) {
    const subject = `Payment received — Rs ${payer.amount} (${payer.name || payer.email || payer.contact})`;
    const details = {
      name: payer.name,
      email: payer.email,
      phone: payer.contact,
      amount_inr: payer.amount,
      payment_id: payer.paymentId,
      order_id: razorpay_order_id,
      method: payer.method,
      note: "Online deposit paid via Razorpay",
    };
    try {
      if (site.web3formsKey) {
        await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: site.web3formsKey,
            subject,
            from_name: "One Trust Travel payments",
            ...details,
          }),
        });
      } else if (site.formspreeId) {
        await fetch(`https://formspree.io/f/${site.formspreeId}`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ _subject: subject, ...details }),
        });
      }
    } catch (e) {
      /* don't fail the response if the email notification fails */
    }
  }

  return Response.json({ valid: true, captured, payer });
}
