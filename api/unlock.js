/* GET ?session_id= -> confirms with Stripe that the session is paid, returns the unlock key for its answers. */
const L = require("./_lib.js");
module.exports = async (req, res) => {
  try {
    const id = req.query && req.query.session_id;
    if (!id || !/^cs_[A-Za-z0-9_]+$/.test(id)) return L.send(res, 400, { error: "Invalid session." });
    const s = await L.stripe("checkout/sessions/" + encodeURIComponent(id));
    const r = s.metadata && s.metadata.r;
    if (s.payment_status !== "paid" || !L.validR(r)) return L.send(res, 402, { error: "Payment not completed." });
    L.send(res, 200, { r, k: L.signUnlock(r) });
  } catch (e) { L.fail(res, e); }
};
