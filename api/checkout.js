/* POST {r} -> creates a $1 Stripe Checkout session for that set of answers. */
const L = require("./_lib.js");
module.exports = async (req, res) => {
  try {
    if (req.method !== "POST") return L.send(res, 405, { error: "Use POST." });
    const r = req.body && req.body.r;
    if (!L.validR(r)) return L.send(res, 400, { error: "Invalid result code." });
    if (!L.paywallOn() || !L.configured()) return L.send(res, 503, { error: "Payments are not set up yet." });
    const site = L.siteUrl(req), { rank, code } = L.score(r);
    const session = await L.stripe("checkout/sessions", {
      method: "POST",
      form: {
        mode: "payment",
        "line_items[0][quantity]": "1",
        "line_items[0][price_data][currency]": "usd",
        "line_items[0][price_data][unit_amount]": String(L.PRICE_CENTS),
        "line_items[0][price_data][product_data][name]": "Mindprint full report",
        "line_items[0][price_data][product_data][description]": "Your complete creative profile: work, life, collaborators, growth and all charts.",
        success_url: `${site}/?r=${r}&session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${site}/?r=${r}&canceled=1`,
        "metadata[r]": r,
        "metadata[type]": `${rank[0]}-${code}`,
        "payment_intent_data[metadata][r]": r,
        allow_promotion_codes: "true",
      },
    });
    L.send(res, 200, { url: session.url });
  } catch (e) { L.fail(res, e); }
};
