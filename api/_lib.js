/* Shared helpers for Mindprint server functions (not a public route). */
const crypto = require("crypto");
const P = require("./_premium.js");

const PRICE_CENTS = 100; // $1.00 USD

// Payments are off unless PAYWALL=on is set in Vercel. While off, the full report is free for everyone.
const paywallOn = () => process.env.PAYWALL === "on";
function configured() { return !!process.env.STRIPE_SECRET_KEY; }
const secret = () => process.env.STRIPE_SECRET_KEY || process.env.ADMIN_PASSWORD || "";
function key() {
  if (!secret()) { const e = new Error("Not set up yet."); e.status = 503; throw e; }
  return crypto.createHash("sha256").update("mindprint-signing:" + secret()).digest();
}
const mac = (msg) => crypto.createHmac("sha256", key()).update(msg).digest("base64url").slice(0, 32);
function safeEq(a, b) { a = Buffer.from(String(a)); b = Buffer.from(String(b)); return a.length === b.length && crypto.timingSafeEqual(a, b); }

const validR = (r) => typeof r === "string" && /^[1-5]{36}$/.test(r);
const signUnlock = (r) => mac("unlock:" + r);
const verifyUnlock = (r, k) => !!k && validR(r) && safeEq(signUnlock(r), k);

function adminToken(days = 30) { const exp = Date.now() + days * 864e5; return `${exp}.${mac("admin:" + exp)}`; }
function verifyAdmin(t) {
  if (!t || !secret()) return false;
  const [exp, sig] = String(t).split(".");
  return Number(exp) > Date.now() && !!sig && safeEq(mac("admin:" + exp), sig);
}
const adminFrom = (req) => req.headers["x-admin-token"];

async function stripe(path, { method = "GET", form } = {}) {
  const res = await fetch("https://api.stripe.com/v1/" + path, {
    method,
    headers: { Authorization: "Bearer " + process.env.STRIPE_SECRET_KEY, ...(form ? { "Content-Type": "application/x-www-form-urlencoded" } : {}) },
    body: form ? new URLSearchParams(form).toString() : undefined,
  });
  const j = await res.json();
  if (!res.ok) { const e = new Error((j.error && j.error.message) || "Stripe error"); e.status = 502; throw e; }
  return j;
}

function siteUrl(req) {
  if (process.env.SITE_URL) return process.env.SITE_URL.replace(/\/$/, "");
  const h = req.headers; return `${h["x-forwarded-proto"] || "https"}://${h["x-forwarded-host"] || h.host}`;
}

/* Same scoring as the website: primary/secondary/quietest mind and subtype code. */
function score(r) {
  const a = r.split("").map(Number);
  const s = { inventor: 0, architect: 0, auditor: 0, operator: 0 };
  a.forEach((v, i) => (s[P.QTYPES[i]] += P.REVERSED.includes(i) ? 6 - v : v));
  const rank = [...P.ORDER].sort((p, q) => s[q] - s[p] || P.ORDER.indexOf(p) - P.ORDER.indexOf(q));
  const amb = P.AMBIGUITY_ITEMS.map((n) => a[n - 1]);
  const tempo = Math.round(((amb.reduce((x, y) => x + y, 0) / amb.length - 1) / 4) * 100);
  const spread = s[rank[0]] - s[rank[3]];
  return { s, rank, code: (tempo >= 50 ? "B" : "D") + (spread >= 8 ? "F" : "V") };
}

/* Only the paid content this particular result needs. */
function reportFor(r) {
  const { rank, code } = score(r);
  const [p, sec, , least] = rank;
  return {
    primary: p, code,
    type: P.TYPES[p],
    pairs: P.PAIRS[p],
    sub: P.SUBTYPES[p][code],
    secondSuperpower: P.TYPES[sec].superpowers[0],
    leastGrowth: P.TYPES[least].growth[0],
  };
}

function send(res, status, body) { res.setHeader("Cache-Control", "no-store"); res.status(status).json(body); }
function fail(res, e) { send(res, e.status || 500, { error: e.status ? e.message : "Something went wrong." }); }

module.exports = { PRICE_CENTS, paywallOn, configured, validR, signUnlock, verifyUnlock, adminToken, verifyAdmin, adminFrom, stripe, siteUrl, score, reportFor, send, fail, safeEq };
