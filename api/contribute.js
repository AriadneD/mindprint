/* POST {r, consent:true} -> stores one anonymous response for research (answers + computed result + date). Opt-in only. */
const L = require("./_lib.js"), S = require("./_store.js");
module.exports = async (req, res) => {
  try {
    if (req.method !== "POST") return L.send(res, 405, { error: "Use POST." });
    const { r, consent, demo = {} } = req.body || {};
    const AGES = ["18-24", "25-34", "35-44", "45-54", "55-64", "65+", "na"], GENDERS = ["woman", "man", "nonbinary", "other", "na"];
    const MBTI = /^(I|E)(N|S)(T|F)(J|P)$/;
    if (demo.age === "under18") return L.send(res, 400, { error: "Research sharing is for people 18 and older." });
    const clean = {
      age: AGES.includes(demo.age) ? demo.age : null,
      gender: GENDERS.includes(demo.gender) ? demo.gender : null,
      mbti: MBTI.test(demo.mbti || "") || ["unknown", "na"].includes(demo.mbti) ? demo.mbti : null,
      lang: /^[a-z]{2}(-[A-Za-z]{2,4})?$/.test(demo.lang || "") ? demo.lang : "en",
    };
    if (consent !== true) return L.send(res, 400, { error: "Consent is required." });
    if (!L.validR(r)) return L.send(res, 400, { error: "Invalid result code." });
    if (!S.storeOn()) return L.send(res, 503, { error: "Research sharing isn't switched on yet." });
    const { s, rank, code } = L.score(r);
    const rec = { a: r, type: rank[0], sub: code, scores: s, rank, ...clean, d: new Date().toISOString().slice(0, 10), v: 2 };
    await S.pipeline([["RPUSH", "mp:responses", JSON.stringify(rec)], ["INCR", "mp:contributions"]]);
    L.send(res, 200, { stored: true });
  } catch (e) { L.fail(res, e); }
};
