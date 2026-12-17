/* POST {r, stars, most, least, comment} -> anonymous accuracy feedback. Stores the result type, not the answers. */
const L = require("./_lib.js"), S = require("./_store.js");
const SECTIONS = ["summary", "subtype", "superpowers", "blindspots", "work", "careers", "collaborators", "life", "growth"];
module.exports = async (req, res) => {
  try {
    if (req.method !== "POST") return L.send(res, 405, { error: "Use POST." });
    const { r, stars, most, least, comment, lang } = req.body || {};
    if (!L.validR(r)) return L.send(res, 400, { error: "Invalid result code." });
    const n = Number(stars);
    if (!Number.isInteger(n) || n < 1 || n > 5) return L.send(res, 400, { error: "Rating must be 1 to 5 stars." });
    if (!S.storeOn()) return L.send(res, 503, { error: "Feedback isn't switched on yet." });
    const { rank, code } = L.score(r), type = rank[0];
    const rec = {
      type, sub: code, stars: n,
      most: SECTIONS.includes(most) ? most : null,
      least: SECTIONS.includes(least) ? least : null,
      comment: typeof comment === "string" ? comment.trim().slice(0, 280) : "",
      lang: /^[a-z]{2}(-[A-Za-z]{2,4})?$/.test(lang || "") ? lang : "en",
      d: new Date().toISOString().slice(0, 10), v: 1,
    };
    const cmds = [
      ["HINCRBY", "mp:ratings", `${type}:${n}`, 1],
      ["HINCRBY", "mp:ratings", `all:${n}`, 1],
      ["RPUSH", "mp:feedback", JSON.stringify(rec)],
    ];
    if (rec.most) cmds.push(["HINCRBY", "mp:sections", `most:${rec.most}`, 1]);
    if (rec.least) cmds.push(["HINCRBY", "mp:sections", `least:${rec.least}`, 1]);
    await S.pipeline(cmds);
    L.send(res, 200, { stored: true });
  } catch (e) { L.fail(res, e); }
};
