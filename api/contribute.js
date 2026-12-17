/* POST {r, consent:true} -> stores one anonymous response for research (answers + computed result + date). Opt-in only. */
const L = require("./_lib.js"), S = require("./_store.js");
module.exports = async (req, res) => {
  try {
    if (req.method !== "POST") return L.send(res, 405, { error: "Use POST." });
    const { r, consent } = req.body || {};
    if (consent !== true) return L.send(res, 400, { error: "Consent is required." });
    if (!L.validR(r)) return L.send(res, 400, { error: "Invalid result code." });
    if (!S.storeOn()) return L.send(res, 503, { error: "Research sharing isn't switched on yet." });
    const { s, rank, code } = L.score(r);
    const rec = { a: r, type: rank[0], sub: code, scores: s, rank, d: new Date().toISOString().slice(0, 10), v: 1 };
    await S.pipeline([["RPUSH", "mp:responses", JSON.stringify(rec)], ["INCR", "mp:contributions"]]);
    L.send(res, 200, { stored: true });
  } catch (e) { L.fail(res, e); }
};
