/* GET -> whether payments are switched on (Stripe key present). */
const L = require("./_lib.js"), S = require("./_store.js");
module.exports = (req, res) => L.send(res, 200, { free: !L.paywallOn(), payments: L.paywallOn() && L.configured(), research: S.storeOn() });
