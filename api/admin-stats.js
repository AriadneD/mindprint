/* GET (x-admin-token) -> aggregate counts; add ?export=1 for every research response as JSON. Hidden with the admin portal. */
const L = require("./_lib.js"), S = require("./_store.js");
module.exports = async (req, res) => {
  try {
    if (!L.verifyAdmin(L.adminFrom(req))) return L.send(res, 401, { error: "Not signed in." });
    if (!S.storeOn()) return L.send(res, 200, { store: false });
    const cmds = [["GET", "mp:completions"], ["GET", "mp:contributions"], ["HGETALL", "mp:types"], ["HGETALL", "mp:subtypes"], ["HGETALL", "mp:days"], ["HGETALL", "mp:ratings"], ["HGETALL", "mp:sections"]];
    if (req.query && req.query.export) cmds.push(["LRANGE", "mp:responses", 0, -1], ["LRANGE", "mp:feedback", 0, -1]);
    const out = await S.pipeline(cmds);
    const h = (arr) => { const o = {}; for (let i = 0; i < (arr || []).length; i += 2) o[arr[i]] = +arr[i + 1]; return o; };
    const body = { store: true, completions: +out[0].result || 0, contributions: +out[1].result || 0, types: h(out[2].result), subtypes: h(out[3].result), days: h(out[4].result), ratings: h(out[5].result), sections: h(out[6].result) };
    if (out[7]) { body.responses = out[7].result.map((x) => JSON.parse(x)); body.feedback = out[8].result.map((x) => JSON.parse(x)); }
    L.send(res, 200, body);
  } catch (e) { L.fail(res, e); }
};
