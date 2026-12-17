/* GET ?r=&k= (or x-admin-token header) -> the paid report content for that result. */
const L = require("./_lib.js");
module.exports = async (req, res) => {
  try {
    const { r, k } = req.query || {};
    if (!L.validR(r)) return L.send(res, 400, { error: "Invalid result code." });
    if (!L.paywallOn()) return L.send(res, 200, { ...L.reportFor(r), admin: false });
    if (!L.configured()) return L.send(res, 503, { error: "Payments are not set up yet." });
    const admin = L.verifyAdmin(L.adminFrom(req));
    if (!admin && !L.verifyUnlock(r, k)) return L.send(res, 402, { error: "Full report is locked." });
    L.send(res, 200, { ...L.reportFor(r), admin });
  } catch (e) { L.fail(res, e); }
};
