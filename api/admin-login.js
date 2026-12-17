/* POST {password} -> admin token (30 days) if it matches the ADMIN_PASSWORD environment variable. */
const L = require("./_lib.js");
module.exports = async (req, res) => {
  try {
    if (req.method !== "POST") return L.send(res, 405, { error: "Use POST." });
    const want = process.env.ADMIN_PASSWORD;
    if (!want || !L.configured()) return L.send(res, 503, { error: "Admin access is not set up yet. Add ADMIN_PASSWORD and STRIPE_SECRET_KEY in Vercel." });
    const pw = (req.body && req.body.password) || "";
    if (!L.safeEq(pw, want)) { await new Promise((r) => setTimeout(r, 1200)); return L.send(res, 401, { error: "Wrong password." }); }
    L.send(res, 200, { token: L.adminToken(30) });
  } catch (e) { L.fail(res, e); }
};
