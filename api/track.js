/* POST {r} -> anonymous completion counters (total, per type, per subtype, per day). No answers stored. */
const L = require("./_lib.js"), S = require("./_store.js");
module.exports = async (req, res) => {
  try {
    if (req.method !== "POST") return L.send(res, 405, { error: "Use POST." });
    const r = req.body && req.body.r;
    if (!L.validR(r)) return L.send(res, 400, { error: "Invalid result code." });
    if (!S.storeOn()) return L.send(res, 200, { stored: false });
    const { rank, code } = L.score(r), day = new Date().toISOString().slice(0, 10);
    await S.pipeline([
      ["INCR", "mp:completions"],
      ["HINCRBY", "mp:types", rank[0], 1],
      ["HINCRBY", "mp:subtypes", `${rank[0]}-${code}`, 1],
      ["HINCRBY", "mp:days", day, 1],
    ]);
    L.send(res, 200, { stored: true });
  } catch (e) { L.fail(res, e); }
};
