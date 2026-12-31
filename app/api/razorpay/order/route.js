// Creates a Razorpay order on the server using your secret key.
// Keys are read from environment variables — never hard-code them here.
// SECURITY: when a tour slug is given, the price is taken from server-side
// data (data/packages.js), NOT from the browser — so the price can't be tampered with.
import { site } from "@/data/site";
import { packages } from "@/data/packages";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Optional floor for open "choose your own deposit" payments (anti-abuse).
const MIN_DEPOSIT = 500;

// The deposit advertised on every tour page: "A 25% deposit confirms your
// booking and the balance is paid after you arrive in India."
// Keep this in sync with DEPOSIT_RATE in components/RazorpayCheckout.js.
const DEPOSIT_RATE = 0.25;

export async function POST(req) {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !keySecret) {
    return Response.json(
      { error: "Razorpay is not configured on the server." },
      { status: 500 }
    );
  }

  let body = {};
  try {
    body = await req.json();
  } catch (e) {
    body = {};
  }

  const max = Number(site.razorpayMaxPerTxn) || 40000;
  let rupees;
  let tourTitle = null;
  let tourTotal = null;

  if (body.tour) {
    // Authoritative price from server data — the browser's number is ignored.
    const pkg = packages.find((p) => p.slug === body.tour);
    if (!pkg) {
      return Response.json({ error: "Unknown tour." }, { status: 400 });
    }
    tourTitle = pkg.title;
    tourTotal = pkg.priceINR;
    // Charge the advertised 25% deposit. `max` is only Razorpay's
    // per-transaction ceiling, never the amount we ask for.
    const deposit = Math.max(1, Math.round(pkg.priceINR * DEPOSIT_RATE));
    rupees = Math.min(deposit, max);
  } else {
    // Open deposit (customer chooses) — clamped to a safe range.
    rupees = Math.round(Number(body.amount) || 0);
    if (rupees < MIN_DEPOSIT) {
      return Response.json(
        { error: `Minimum amount is ₹${MIN_DEPOSIT}.` },
        { status: 400 }
      );
    }
    if (rupees > max) rupees = max;
  }

  const auth = Buffer.from(`${keyId}:${keySecret}`).toString("base64");

  let res;
  try {
    res = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Basic ${auth}`,
      },
      body: JSON.stringify({
        amount: rupees * 100,
        currency: "INR",
        receipt: `ott_${Date.now()}`,
        payment_capture: 1, // auto-capture so funds are actually collected
        notes: {
          purpose: tourTitle ? "Tour booking" : "Tour deposit",
          tour: tourTitle || "",
          tour_total: tourTotal ? String(tourTotal) : "",
          customer: (body.notes && body.notes.customer) || "",
        },
      }),
    });
  } catch (e) {
    return Response.json(
      { error: "Could not reach the payment gateway. Please try again." },
      { status: 502 }
    );
  }

  if (!res.ok) {
    const detail = await res.text();
    return Response.json(
      { error: "Could not create order.", detail },
      { status: 502 }
    );
  }

  const order = await res.json();
  // keyId is the public key id — safe to send to the browser for Checkout.
  return Response.json({
    orderId: order.id,
    amount: order.amount, // authoritative (paise) — client must use this
    currency: order.currency,
    keyId,
    tourTotal, // null for open deposits
  });
}
