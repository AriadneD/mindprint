/* GET (x-admin-token) -> recent paid unlocks from Stripe, plus totals. */
const L = require("./_lib.js");
module.exports = async (req, res) => {
  try {
    if (!L.verifyAdmin(L.adminFrom(req))) return L.send(res, 401, { error: "Not signed in." });
    if (!L.configured()) return L.send(res, 200, { mode: "off", count: 0, total: 0, sales: [] });
    const out = []; let starting_after = "";
    for (let page = 0; page < 5; page++) {
      const j = await L.stripe(`checkout/sessions?limit=100${starting_after ? "&starting_after=" + starting_after : ""}`);
      j.data.filter((s) => s.payment_status === "paid").forEach((s) => out.push({
        id: s.id, created: s.created * 1000, amount: s.amount_total, currency: s.currency,
        email: (s.customer_details && s.customer_details.email) || "", r: (s.metadata && s.metadata.r) || "", type: (s.metadata && s.metadata.type) || "",
      }));
      if (!j.has_more || !j.data.length) break;
      starting_after = j.data[j.data.length - 1].id;
    }
    const mode = String(process.env.STRIPE_SECRET_KEY).startsWith("sk_live") ? "live" : "test";
    L.send(res, 200, { mode, count: out.length, total: out.reduce((t, s) => t + (s.amount || 0), 0), sales: out });
  } catch (e) { L.fail(res, e); }
};
