/* Mindprint app: quiz flow, scoring, charts, profile and share card. */
(() => {
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const KEY = "mindprint.answers.v1";
const N = QUESTIONS.length;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

let answers = new Array(N).fill(null);
let idx = 0;
let result = null;
let sharedView = false;

/* ---------------- navigation ---------------- */
function show(view) {
  $$(".view").forEach((v) => v.classList.toggle("active", v.id === view));
  window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  if (view !== "results") document.body.removeAttribute("data-hue");
}
document.addEventListener("click", (e) => {
  const go = e.target.closest("[data-go]");
  if (!go) return;
  e.preventDefault();
  const where = go.dataset.go;
  if (where === "quiz") startQuiz();
  else if (where === "types") { show("landing"); setTimeout(() => $("#types").scrollIntoView({ behavior: "smooth" }), 30); }
  else { show("landing"); history.replaceState(null, "", location.pathname); }
});

/* ---------------- landing ---------------- */
function typeIcon(k, size = 26) {
  const s = size, c = "#fff";
  const icons = {
    inventor: `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.2" stroke-linecap="round"><path d="M12 2v3M4.2 5.2l2 2M2 12h3M19.8 5.2l-2 2M22 12h-3"/><path d="M8 15a5 5 0 1 1 8 0c-.8 1-1.5 1.8-1.5 3h-5c0-1.2-.7-2-1.5-3z"/><path d="M10 21h4"/></svg>`,
    architect: `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.2" stroke-linejoin="round"><path d="M12 3 3 8l9 5 9-5-9-5z"/><path d="m3 13 9 5 9-5"/><path d="m3 17.5 9 4.5 9-4.5" opacity=".6"/></svg>`,
    auditor: `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m20 20-4.5-4.5"/><path d="M8 10.5h5M10.5 8v5" opacity=".7"/></svg>`,
    operator: `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z"/></svg>`,
  };
  return icons[k];
}
function renderTypeGrid() {
  $("#typeGrid").innerHTML = CYCLE.map((k, i) => {
    const t = TYPES[k];
    return `<div class="tcard"><span class="tc-stage">0${i + 1} · ${t.stage}</span>
      <div class="tc-cat">${catAvatar(k, 96)}</div>
      <h3>${t.name}</h3><div class="tc-alias">${t.quad}</div><p>${t.blurb}</p></div>`;
  }).join("");
}
const tilt = $("#tilt");
if (tilt) {
  window.addEventListener("mousemove", (e) => {
    if (!$("#landing").classList.contains("active")) return;
    const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
    $(".card3d").style.transform = `rotateY(${-14 + x * 26}deg) rotateX(${8 - y * 18}deg) rotateZ(-3deg)`;
  });
}

/* ---------------- quiz ---------------- */
function startQuiz() {
  sharedView = false;
  const saved = load();
  if (saved && saved.some((v) => v == null)) { answers = saved; idx = Math.max(0, answers.findIndex((v) => v == null)); }
  else { answers = new Array(N).fill(null); idx = 0; }
  history.replaceState(null, "", location.pathname);
  show("quiz");
  renderQ(true);
}
function renderQ(animate) {
  const q = QUESTIONS[idx];
  $("#qCount").textContent = `${idx + 1} / ${N}`;
  $("#qBar").style.width = `${(answers.filter((v) => v != null).length / N) * 100}%`;
  const qt = $("#qText");
  qt.textContent = q.q;
  if (animate) { qt.classList.remove("swap"); void qt.offsetWidth; qt.classList.add("swap"); }
  $("#qBack").style.visibility = idx === 0 ? "hidden" : "visible";
  $("#qScale").innerHTML = SCALE.map((lab, i) => {
    const v = i + 1, sel = answers[idx] === v;
    return `<button class="opt${sel ? " sel" : ""}" data-v="${v}" role="radio" aria-checked="${sel}"><span class="o-dot"></span><span class="o-lab">${lab}</span></button>`;
  }).join("");
  // drift the background hue gently through the creative cycle
  document.body.dataset.hue = ["auditor", "inventor", "architect", "operator"][Math.floor(idx / 9)];
}
let advancing = false;
function choose(v) {
  if (advancing) return;
  answers[idx] = v;
  save();
  $$(".opt").forEach((b) => b.classList.toggle("sel", +b.dataset.v === v));
  advancing = true;
  setTimeout(() => {
    advancing = false;
    const next = answers.findIndex((a, i) => a == null && i > idx);
    const anyMissing = answers.findIndex((a) => a == null);
    if (idx < N - 1 && next !== -1) { idx = next; renderQ(true); }
    else if (anyMissing !== -1) { idx = anyMissing; renderQ(true); }
    else finish();
  }, 260);
}
$("#qScale").addEventListener("click", (e) => { const b = e.target.closest(".opt"); if (b) choose(+b.dataset.v); });
$("#qBack").addEventListener("click", () => { if (idx > 0) { idx--; renderQ(true); } });
document.addEventListener("keydown", (e) => {
  if (!$("#quiz").classList.contains("active")) return;
  if (/^[1-5]$/.test(e.key)) choose(+e.key);
  if (e.key === "ArrowLeft" && idx > 0) { idx--; renderQ(true); }
});
function save() { try { localStorage.setItem(KEY, JSON.stringify(answers)); } catch {} }
function load() { try { const a = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(a) && a.length === N ? a : null; } catch { return null; } }
async function finish() {
  const rc = answers.join("");
  history.replaceState(null, "", `${location.pathname}?r=${rc}`);
  const st = await siteStatus();
  if (st.ok && st.body.research && !seen(SHARED_KEY, rc)) return showAbout();
  showResults(answers);
}

/* ---------------- optional "about you" step (research) ---------------- */
const ABOUT = {
  age: [["under18", "Under 18"], ["18-24", "18–24"], ["25-34", "25–34"], ["35-44", "35–44"], ["45-54", "45–54"], ["55-64", "55–64"], ["65+", "65+"], ["na", "Prefer not to say"]],
  gender: [["woman", "Woman"], ["man", "Man"], ["nonbinary", "Non-binary"], ["other", "Another identity"], ["na", "Prefer not to say"]],
};
const MBTI_TYPES = ["INTJ", "INTP", "ENTJ", "ENTP", "INFJ", "INFP", "ENFJ", "ENFP", "ISTJ", "ISFJ", "ESTJ", "ESFJ", "ISTP", "ISFP", "ESTP", "ESFP"];
let demo = {};
function showAbout() {
  demo = {};
  $$(".chips-pick").forEach((box) => {
    const k = box.dataset.k;
    box.innerHTML = ABOUT[k].map(([v, lab]) => `<button type="button" class="pick" data-v="${v}" aria-pressed="false">${lab}</button>`).join("");
  });
  $("#abMbti").innerHTML = `<option value="">Choose…</option>${MBTI_TYPES.map((t) => `<option>${t}</option>`).join("")}<option value="unknown">I don't know mine</option><option value="na">Prefer not to say</option>`;
  $("#abConsent").checked = false; $("#abConsent").disabled = false; $("#abNote").hidden = true;
  show("about");
}
$$(".chips-pick").forEach((box) => box.addEventListener("click", (e) => {
  const b = e.target.closest(".pick"); if (!b) return;
  const k = box.dataset.k, on = demo[k] !== b.dataset.v;
  demo[k] = on ? b.dataset.v : undefined;
  box.querySelectorAll(".pick").forEach((x) => x.setAttribute("aria-pressed", String(on && x === b)));
  if (k === "age") {
    const minor = demo.age === "under18";
    $("#abConsent").disabled = minor; if (minor) $("#abConsent").checked = false;
    $("#abNote").hidden = !minor;
  }
}));
$("#abSkip").addEventListener("click", () => showResults(answers));
$("#abGo").addEventListener("click", async () => {
  const rc = answers.join("");
  if ($("#abConsent").checked && demo.age !== "under18") {
    const body = { r: rc, consent: true, demo: { ...demo, mbti: $("#abMbti").value || undefined, lang: (window.currentLang ? currentLang() : "en") } };
    api("/api/contribute", { method: "POST", body: JSON.stringify(body) }).then((res) => { if (res.ok) { mark(SHARED_KEY, rc); const box = $("#research"); if (box) box.innerHTML = `<div class="research done"><b>Thank you!</b> Your anonymous answers are part of our research.</div>`; } });
    mark(SHARED_KEY, rc);
  }
  showResults(answers);
});

/* ---------------- scoring ---------------- */
function score(a) {
  const scored = a.map((v, i) => (QUESTIONS[i].r ? 6 - v : v));
  const s = { inventor: 0, architect: 0, auditor: 0, operator: 0 };
  scored.forEach((v, i) => (s[QUESTIONS[i].t] += v));
  const rank = [...ORDER].sort((p, q) => s[q] - s[p] || ORDER.indexOf(p) - ORDER.indexOf(q));
  const vals = rank.map((k) => s[k]);
  const x = (s.architect + s.operator - (s.auditor + s.inventor)) / 2; // Discover -> Deliver
  const y = (s.inventor + s.architect - (s.auditor + s.operator)) / 2; // Focus -> Expand
  const z = (s.auditor + s.architect - (s.inventor + s.operator)) / 2; // Instinct -> Scrutiny
  let pattern;
  if (vals[0] - vals[3] <= 3) pattern = "Broadly balanced";
  else if (vals[0] - vals[2] <= 3) pattern = "Three-mind blend";
  else if (vals[0] - vals[1] <= 3) pattern = "Two-mind blend";
  else pattern = "Distinct primary";
  const facets = FACETS.map((f) => {
    const vs = f.items.map((n) => (n < 0 ? 6 - a[-n - 1] : a[n - 1]));
    const avg = vs.reduce((p, c) => p + c, 0) / vs.length;
    return { ...f, v: Math.round(((avg - 1) / 4) * 100) };
  });
  const total = vals.reduce((p, c) => p + c, 0);
  const mean = a.reduce((p, c) => p + c, 0) / N;
  const tempo = facets.find((f) => f.k === "ambiguity").v; // 0-100
  const spread = vals[0] - vals[3]; // 0-36
  const code = (tempo >= 50 ? "B" : "D") + (spread >= 8 ? "F" : "V");
  const sub = { code, tempo, spread, ...SUBTYPES[rank[0]][code] };
  return { a, scored, s, rank, x, y, z, pattern, facets, total, mean, sub };
}

/* ---------------- tooltip ---------------- */
const tip = $("#tip");
document.addEventListener("mousemove", (e) => {
  const el = e.target.closest("[data-tip]");
  if (!el) { tip.classList.remove("on"); return; }
  tip.innerHTML = el.dataset.tip;
  tip.classList.add("on");
  const w = tip.offsetWidth, h = tip.offsetHeight;
  let lx = e.clientX + 14, ly = e.clientY - h - 12;
  if (lx + w > innerWidth - 8) lx = e.clientX - w - 14;
  if (ly < 8) ly = e.clientY + 16;
  tip.style.left = lx + "px"; tip.style.top = ly + "px";
});

/* ---------------- charts ---------------- */
const INK = "#131C2E", INK2 = "#4A5468", INK3 = "#8A93A6", LINE = "#E5E9F2", ACC = "#1E4FA3", GOLD = "#D9A73A";
const C = (k) => TYPES[k].color;
const T = (k) => TYPES[k].name;

function chartQuad(r) {
  const W = 560, H = 470, S = 360, ox = (W - S) / 2, oy = 40;
  const m = (v) => (v / 36) * (S / 2);
  const cx = ox + S / 2, cy = oy + S / 2;
  const px = cx + m(r.x), py = cy - m(r.y);
  const q = [
    ["inventor", ox, oy, "start", ox + 14, oy + 26],
    ["architect", cx, oy, "end", ox + S - 14, oy + 26],
    ["auditor", ox, cy, "start", ox + 14, oy + S - 14],
    ["operator", cx, cy, "end", ox + S - 14, oy + S - 14],
  ];
  let g = "";
  q.forEach(([k, x, y, anchor, tx, ty]) => {
    const isTop = k === r.rank[0];
    g += `<rect x="${x}" y="${y}" width="${S / 2}" height="${S / 2}" fill="${C(k)}" opacity="${isTop ? 0.16 : 0.07}"/>`;
    g += `<text x="${tx}" y="${ty}" text-anchor="${anchor}" font-family="Bricolage Grotesque" font-weight="800" font-size="17" style="fill:${INK}">${T(k)}</text>`;
    g += `<text x="${tx}" y="${ty + (ty < cy ? 17 : -20)}" text-anchor="${anchor}" font-size="11" style="fill:${INK2}">${TYPES[k].quad}</text>`;
  });
  [-24, -12, 12, 24].forEach((t) => {
    g += `<line x1="${cx + m(t)}" y1="${oy}" x2="${cx + m(t)}" y2="${oy + S}" stroke="#fff" stroke-width="1.5" opacity=".7"/>`;
    g += `<line x1="${ox}" y1="${cy - m(t)}" x2="${ox + S}" y2="${cy - m(t)}" stroke="#fff" stroke-width="1.5" opacity=".7"/>`;
  });
  g += `<line x1="${ox}" y1="${cy}" x2="${ox + S}" y2="${cy}" stroke="${INK3}" stroke-width="1.2"/>`;
  g += `<line x1="${cx}" y1="${oy}" x2="${cx}" y2="${oy + S}" stroke="${INK3}" stroke-width="1.2"/>`;
  g += `<text x="${ox - 10}" y="${cy + 4}" text-anchor="end" font-size="12" font-weight="600" style="fill:${INK2}">Discover</text>`;
  g += `<text x="${ox + S + 10}" y="${cy + 4}" font-size="12" font-weight="600" style="fill:${INK2}">Deliver</text>`;
  g += `<text x="${cx}" y="${oy - 12}" text-anchor="middle" font-size="12" font-weight="600" style="fill:${INK2}">Expand ↑</text>`;
  g += `<text x="${cx}" y="${oy + S + 22}" text-anchor="middle" font-size="12" font-weight="600" style="fill:${INK2}">↓ Focus</text>`;
  // marker
  g += `<line x1="${cx}" y1="${cy}" x2="${px}" y2="${py}" stroke="${INK}" stroke-width="2" stroke-dasharray="4 4" opacity=".5"/>`;
  g += `<circle cx="${px}" cy="${py}" r="26" fill="${C(r.rank[0])}" opacity=".18"><animate attributeName="r" values="18;30;18" dur="2.6s" repeatCount="indefinite"/></circle>`;
  const tipTxt = `<b>You</b><br>Discover ↔ Deliver: ${fmt(r.x)}<br>Focus ↔ Expand: ${fmt(r.y)}`;
  g += `<circle cx="${px}" cy="${py}" r="11" fill="${INK}" stroke="#fff" stroke-width="3"/>`;
  g += `<circle cx="${px}" cy="${py}" r="24" fill="transparent" data-tip="${esc(tipTxt)}"/>`;
  const lx = px + (px > cx + S / 4 ? -18 : 18), anchor = px > cx + S / 4 ? "end" : "start";
  g += `<text x="${lx}" y="${py + 5}" text-anchor="${anchor}" font-family="Bricolage Grotesque" font-weight="800" font-size="16" style="fill:${INK};paint-order:stroke;stroke:#fff;stroke-width:4px">You</text>`;
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Creative compass: you are at ${fmt(r.x)} on Discover to Deliver and ${fmt(r.y)} on Focus to Expand">${g}</svg>`;
}
const fmt = (v) => (v > 0 ? "+" : "") + (Math.round(v * 10) / 10);

function chartRadar(r) {
  const W = 320, H = 300, cx = W / 2, cy = 150, R = 100;
  const axes = [["inventor", 0, -1], ["architect", 1, 0], ["operator", 0, 1], ["auditor", -1, 0]];
  let g = "";
  [0.25, 0.5, 0.75, 1].forEach((f) => {
    g += `<polygon points="${axes.map(([, dx, dy]) => `${cx + dx * R * f},${cy + dy * R * f}`).join(" ")}" fill="none" stroke="${LINE}" stroke-width="1.2"/>`;
  });
  axes.forEach(([, dx, dy]) => (g += `<line x1="${cx}" y1="${cy}" x2="${cx + dx * R}" y2="${cy + dy * R}" stroke="${LINE}" stroke-width="1.2"/>`));
  const pts = axes.map(([k, dx, dy]) => { const f = Math.max(0.04, (r.s[k] - 9) / 36); return [k, cx + dx * R * f, cy + dy * R * f, dx, dy]; });
  g += `<polygon points="${pts.map((p) => `${p[1]},${p[2]}`).join(" ")}" fill="${ACC}" fill-opacity=".14" stroke="${ACC}" stroke-width="2" stroke-linejoin="round"/>`;
  pts.forEach(([k, x, y, dx, dy]) => {
    g += `<circle cx="${x}" cy="${y}" r="7" fill="${C(k)}" stroke="#fff" stroke-width="2.5"/><circle cx="${x}" cy="${y}" r="16" fill="transparent" data-tip="<b>${T(k)}</b><br>${r.s[k]} / 45 · avg ${(r.s[k] / 9).toFixed(2)} / 5"/>`;
    const lx = cx + dx * (R + 22), ly = cy + dy * (R + 20);
    const anchor = dx > 0 ? "start" : dx < 0 ? "end" : "middle";
    const yy = dy < 0 ? ly - 8 : dy > 0 ? ly + 8 : ly - 4;
    g += `<text x="${dx ? cx + dx * (R + 12) : lx}" y="${yy}" text-anchor="${anchor}" font-size="12.5" font-weight="600" style="fill:${INK}">${T(k)}</text>`;
    g += `<text x="${dx ? cx + dx * (R + 12) : lx}" y="${yy + 15}" text-anchor="${anchor}" font-size="12" style="fill:${INK2}">${r.s[k]}</text>`;
  });
  return `<svg viewBox="0 0 ${W} ${H + 10}" role="img" aria-label="Radar of four scores">${g}</svg>`;
}

function chartDonut(r) {
  const W = 320, H = 230, cx = 110, cy = 115, R = 88, w = 26;
  let a0 = -Math.PI / 2, g = "";
  const gap = 0.025;
  r.rank.forEach((k) => {
    const frac = r.s[k] / r.total, a1 = a0 + frac * Math.PI * 2;
    const s0 = a0 + gap / 2, s1 = a1 - gap / 2;
    const p = (a, rr) => `${cx + Math.cos(a) * rr},${cy + Math.sin(a) * rr}`;
    const large = s1 - s0 > Math.PI ? 1 : 0;
    g += `<path d="M${p(s0, R)} A${R},${R} 0 ${large} 1 ${p(s1, R)} L${p(s1, R - w)} A${R - w},${R - w} 0 ${large} 0 ${p(s0, R - w)}Z" fill="${C(k)}" data-tip="<b>${T(k)}</b><br>${Math.round(frac * 100)}% of your energy"/>`;
    a0 = a1;
  });
  const top = r.rank[0];
  g += `<text x="${cx}" y="${cy + 2}" text-anchor="middle" font-family="Bricolage Grotesque" font-weight="800" font-size="34" style="fill:${INK}">${Math.round((r.s[top] / r.total) * 100)}%</text>`;
  g += `<text x="${cx}" y="${cy + 22}" text-anchor="middle" font-size="12" style="fill:${INK2}">${T(top)}</text>`;
  r.rank.forEach((k, i) => {
    const y = 62 + i * 34;
    g += `<rect x="222" y="${y - 10}" width="12" height="12" rx="3" fill="${C(k)}"/>`;
    g += `<text x="242" y="${y}" font-size="13" font-weight="600" style="fill:${INK}">${T(k)}</text>`;
    g += `<text x="242" y="${y + 15}" font-size="12" style="fill:${INK2}">${Math.round((r.s[k] / r.total) * 100)}%</text>`;
  });
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Energy split donut">${g}</svg>`;
}

function lean(v) {
  const a = Math.abs(v) / 36;
  return a < 0.06 ? "Balanced" : a < 0.2 ? "Slight lean" : a < 0.45 ? "Clear lean" : "Strong lean";
}
function chartSpectrum(r) {
  const rows = [
    ["Discover", "Deliver", r.x, "Do you prefer understanding & imagining, or building & shipping?"],
    ["Focus", "Expand", r.y, "Do you narrow toward one answer, or open up toward many?"],
    ["Instinct", "Scrutiny", r.z, "Do you trust gut and speed, or testing and evidence?"],
  ];
  const W = 560, rowH = 86, x0 = 90, x1 = W - 90, mid = (x0 + x1) / 2, half = (x1 - x0) / 2;
  let g = "";
  rows.forEach(([lo, hi, v, q], i) => {
    const y = 34 + i * rowH, px = mid + (v / 36) * half;
    const side = Math.abs(v) / 36 < 0.06 ? "the middle" : v > 0 ? hi : lo;
    g += `<text x="${x0 - 14}" y="${y + 5}" text-anchor="end" font-size="13.5" font-weight="${v < 0 ? 700 : 500}" style="fill:${v < 0 ? INK : INK3}">${lo}</text>`;
    g += `<text x="${x1 + 14}" y="${y + 5}" font-size="13.5" font-weight="${v > 0 ? 700 : 500}" style="fill:${v > 0 ? INK : INK3}">${hi}</text>`;
    g += `<rect x="${x0}" y="${y - 5}" width="${x1 - x0}" height="10" rx="5" fill="#EDF1F8"/>`;
    [-0.5, 0.5].forEach((f) => (g += `<line x1="${mid + f * half}" y1="${y - 5}" x2="${mid + f * half}" y2="${y + 5}" stroke="#fff" stroke-width="2"/>`));
    g += `<line x1="${mid}" y1="${y - 11}" x2="${mid}" y2="${y + 11}" stroke="${INK3}" stroke-width="1.5"/>`;
    const bx = Math.min(mid, px), bw = Math.abs(px - mid);
    if (bw > 1) g += `<rect x="${bx}" y="${y - 5}" width="${bw}" height="10" rx="4" fill="${ACC}" opacity=".85"/>`;
    g += `<circle cx="${px}" cy="${y}" r="10" fill="${INK}" stroke="#fff" stroke-width="3" data-tip="<b>${lo} ↔ ${hi}</b><br>${fmt(v)} on a −36 to +36 scale<br>${lean(v)} toward ${side}"/>`;
    g += `<text x="${mid}" y="${y + 32}" text-anchor="middle" font-size="12" style="fill:${INK2}"><tspan font-weight="700" style="fill:${INK}">${lean(v)}${Math.abs(v) / 36 < 0.06 ? "" : " → " + side}</tspan>  ·  ${q}</text>`;
  });
  return `<svg viewBox="0 0 ${W} ${rows.length * rowH + 4}" role="img" aria-label="Thinking spectrums">${g}</svg>`;
}

function chartCycle(r) {
  const W = 560, H = 250, x0 = 50, x1 = W - 40, y0 = 30, y1 = 190;
  const ys = (v) => y1 - ((v - 1) / 4) * (y1 - y0);
  const pts = CYCLE.map((k, i) => [k, x0 + (i * (x1 - x0)) / 3, ys(r.s[k] / 9), r.s[k] / 9]);
  let g = `<defs><linearGradient id="cyg" x1="0" x2="1"><stop offset="0" stop-color="${C("auditor")}"/><stop offset=".33" stop-color="${C("inventor")}"/><stop offset=".66" stop-color="${C("architect")}"/><stop offset="1" stop-color="${C("operator")}"/></linearGradient><linearGradient id="cya" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${ACC}" stop-opacity=".22"/><stop offset="1" stop-color="${ACC}" stop-opacity="0"/></linearGradient></defs>`;
  [1, 2, 3, 4, 5].forEach((v) => {
    g += `<line x1="${x0}" y1="${ys(v)}" x2="${x1}" y2="${ys(v)}" stroke="${LINE}" stroke-width="1"/>`;
    g += `<text x="${x0 - 12}" y="${ys(v) + 4}" text-anchor="end" font-size="11" style="fill:${INK3}">${v}</text>`;
  });
  // smooth path (catmull-rom -> bezier)
  const d = pts.map((p, i) => {
    if (i === 0) return `M${p[1]},${p[2]}`;
    const p0 = pts[i - 2] || pts[i - 1], p1 = pts[i - 1], p3 = pts[i + 1] || p;
    const c1x = p1[1] + (p[1] - p0[1]) / 6, c1y = p1[2] + (p[2] - p0[2]) / 6;
    const c2x = p[1] - (p3[1] - p1[1]) / 6, c2y = p[2] - (p3[2] - p1[2]) / 6;
    return `C${c1x},${c1y} ${c2x},${c2y} ${p[1]},${p[2]}`;
  }).join(" ");
  g += `<path d="${d} L${x1},${y1} L${x0},${y1}Z" fill="url(#cya)"/>`;
  g += `<path d="${d}" fill="none" stroke="url(#cyg)" stroke-width="3" stroke-linecap="round"/>`;
  pts.forEach(([k, x, y, v], i) => {
    g += `<circle cx="${x}" cy="${y}" r="8" fill="${C(k)}" stroke="#fff" stroke-width="3"/>`;
    g += `<rect x="${x - 50}" y="${y0 - 20}" width="100" height="${y1 - y0 + 60}" fill="transparent" data-tip="<b>Stage ${i + 1}: ${TYPES[k].stage}</b> (${T(k)})<br>Average ${v.toFixed(2)} / 5"/>`;
    g += `<text x="${x}" y="${y - 16}" text-anchor="middle" font-size="12.5" font-weight="700" style="fill:${INK}">${v.toFixed(1)}</text>`;
    g += `<text x="${x}" y="${y1 + 24}" text-anchor="middle" font-size="12.5" font-weight="600" style="fill:${INK}">${i + 1}. ${TYPES[k].stage}</text>`;
    g += `<text x="${x}" y="${y1 + 40}" text-anchor="middle" font-size="11" style="fill:${INK2}">${T(k)}</text>`;
  });
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Energy across the creative cycle">${g}</svg>`;
}

function chartFacets(r) {
  const W = 560, rowH = 34, lx = 170, bx = 180, bw = 320;
  const fs = [...r.facets].sort((a, b) => b.v - a.v);
  let g = "";
  fs.forEach((f, i) => {
    const y = 10 + i * rowH, col = f.owner ? C(f.owner) : INK3;
    g += `<text x="${lx}" y="${y + 14}" text-anchor="end" font-size="13" font-weight="600" style="fill:${INK}">${f.name}</text>`;
    g += `<rect x="${bx}" y="${y + 4}" width="${bw}" height="14" rx="7" fill="#EDF1F8"/>`;
    g += `<rect x="${bx}" y="${y + 4}" width="${Math.max(6, (f.v / 100) * bw)}" height="14" rx="7" fill="${col}"/>`;
    g += `<text x="${bx + bw + 12}" y="${y + 15.5}" font-size="13" font-weight="700" style="fill:${INK}">${f.v}</text>`;
    g += `<rect x="0" y="${y}" width="${W}" height="${rowH - 4}" fill="transparent" data-tip="<b>${f.name}: ${f.v}/100</b><br>${esc(f.d)}"/>`;
  });
  const legend = `<div class="legend">${CYCLE.map((k) => `<span><i style="background:${C(k)}"></i>${T(k)} trait</span>`).join("")}<span><i style="background:${INK3}"></i>Shared trait</span></div>`;
  return `<svg viewBox="0 0 ${W} ${fs.length * rowH + 10}" role="img" aria-label="Nine creative traits">${g}</svg>${legend}`;
}

function chartSub(r) {
  const p = r.rank[0], col = C(p), W = 560, H = 270, ox = 110, oy = 20, w = 340, h = 200;
  const cx = ox + w / 2, cy = oy + h / 2;
  const px = ox + (r.sub.tempo / 100) * w;
  const sp = r.sub.spread;
  const py = sp >= 8 ? cy - 18 - Math.min(1, (sp - 8) / 16) * (h / 2 - 36) : cy + 18 + (1 - sp / 8) * (h / 2 - 36);
  const cells = [["DF", ox, oy], ["BF", cx, oy], ["DV", ox, cy], ["BV", cx, cy]];
  let g = "";
  cells.forEach(([code, x, y]) => {
    const me = code === r.sub.code;
    g += `<rect x="${x + 2}" y="${y + 2}" width="${w / 2 - 4}" height="${h / 2 - 4}" rx="14" fill="${col}" opacity="${me ? 0.2 : 0.06}"/>`;
    g += `<text x="${x + w / 4}" y="${y + h / 4 - 4}" text-anchor="middle" font-family="Bricolage Grotesque" font-weight="800" font-size="20" style="fill:${me ? INK : INK3}">${code}</text>`;
    g += `<text x="${x + w / 4}" y="${y + h / 4 + 16}" text-anchor="middle" font-size="12" style="fill:${me ? INK : INK3}">${SUBTYPES[p][code].name}</text>`;
  });
  g += `<text x="${ox - 12}" y="${oy + h / 4 + 4}" text-anchor="end" font-size="12.5" font-weight="600" style="fill:${INK2}">Focused</text>`;
  g += `<text x="${ox - 12}" y="${oy + (3 * h) / 4 + 4}" text-anchor="end" font-size="12.5" font-weight="600" style="fill:${INK2}">Versatile</text>`;
  g += `<text x="${ox + w / 4}" y="${oy + h + 22}" text-anchor="middle" font-size="12.5" font-weight="600" style="fill:${INK2}">← Deliberate</text>`;
  g += `<text x="${ox + (3 * w) / 4}" y="${oy + h + 22}" text-anchor="middle" font-size="12.5" font-weight="600" style="fill:${INK2}">Bold →</text>`;
  g += `<text x="${ox + w + 14}" y="${cy + 4}" font-size="11" style="fill:${INK3}">Range</text>`;
  g += `<text x="${cx}" y="${oy + h + 42}" text-anchor="middle" font-size="11" style="fill:${INK3}">Tempo (comfort with ambiguity)</text>`;
  g += `<circle cx="${px}" cy="${py}" r="22" fill="${col}" opacity=".2"/>`;
  g += `<circle cx="${px}" cy="${py}" r="10" fill="${INK}" stroke="#fff" stroke-width="3"/>`;
  g += `<circle cx="${px}" cy="${py}" r="22" fill="transparent" data-tip="<b>${TYPES[p].name}-${r.sub.code}</b><br>Tempo ${r.sub.tempo}/100 (${r.sub.tempo >= 50 ? "Bold" : "Deliberate"})<br>Range: ${sp}-point gap between minds (${sp >= 8 ? "Focused" : "Versatile"})"/>`;
  const svg = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Subtype map: ${TYPES[p].name}-${r.sub.code}">${g}</svg>`;
  const grid = `<div class="sub-grid" style="--accent:${col};margin-top:14px">${["BF", "BV", "DF", "DV"].map((code) => {
    const st = SUBTYPES[p][code], me = code === r.sub.code;
    return `<div class="sub-cell${me ? " me" : ""}">${me ? '<span class="you">YOU</span>' : ""}<div class="sc-code">${TYPES[p].name.toUpperCase()}-${code}</div><b>${st.name}</b><p>${esc(st.d)}</p></div>`;
  }).join("")}</div>`;
  return svg + grid;
}

function statTiles(r) {
  const [a, b, , d] = r.rank;
  const flex = Math.round(100 - ((r.s[a] - r.s[d]) / 36) * 100);
  const topF = [...r.facets].sort((p, q) => q.v - p.v)[0];
  const tiles = [
    ["Lead margin", `+${r.s[a] - r.s[b]}`, `points between ${T(a)} and ${T(b)}. ${r.s[a] - r.s[b] <= 3 ? "Basically a tie, so you're a true blend." : "A clear home base."}`],
    ["Flex score", `${flex}`, `out of 100. How evenly spread your four minds are. Higher means you switch roles more easily.`],
    ["Creative energy", `${Math.round(((r.mean - 1) / 4) * 100)}%`, `How strongly you agreed overall. ${r.mean >= 3.5 ? "You engage enthusiastically with most of the process." : r.mean >= 2.8 ? "Selective, measured engagement." : "You're choosy about where you spend energy."}`],
    ["Signature trait", topF.name, `${topF.v}/100. ${topF.d}`],
  ];
  return tiles.map(([k, v, dsc]) => `<div class="stat"><div class="s-k">${k}</div><div class="s-v">${esc(v)}</div><div class="s-d">${esc(dsc)}</div></div>`).join("");
}

/* ---------------- anonymous stats + opt-in research ---------------- */
const TRACK_KEY = "mindprint.tracked.v1", SHARED_KEY = "mindprint.research.v1";
const seen = (key, rc) => !!getJSON(key)[rc];
function mark(key, rc) { const m = getJSON(key); m[rc] = 1; try { localStorage.setItem(key, JSON.stringify(m)); } catch {} }

async function trackAndOffer(r) {
  const rc = r.a.join(""), st = await siteStatus();
  if (!st.ok || !st.body.research) return;
  offerRating(r);
  if (!seen(TRACK_KEY, rc)) { mark(TRACK_KEY, rc); api("/api/track", { method: "POST", body: JSON.stringify({ r: rc }) }); }
  const box = $("#research");
  if (!box) return;
  if (seen(SHARED_KEY, rc)) { box.innerHTML = `<div class="research done"><b>Thanks for helping our research.</b> Your anonymous answers are included.</div>`; return; }
  box.innerHTML = `
  <div class="research">
    <div class="rs-icon">${catAvatar("mascot", 64)}</div>
    <div class="rs-body">
      <h4>Help us improve Mindprint</h4>
      <p>Share your answers anonymously to help the co-designers' independent research on creative thinking. We store only your 36 answers, your result and the date. No name, email or IP address, and nothing that links them back to you.</p>
      <label class="rs-check"><input type="checkbox" id="rsConsent" /><span>I'm 18 or older and agree that my anonymous answers may be used to improve Mindprint and may appear in combined form in research publications. <a href="/privacy">Privacy Policy</a></span></label>
      <button class="pill brand" id="rsShare" type="button" disabled>Share my anonymous answers</button>
    </div>
  </div>`;
  const cb = $("#rsConsent"), btn = $("#rsShare");
  cb.addEventListener("change", () => (btn.disabled = !cb.checked));
  btn.addEventListener("click", async () => {
    btn.disabled = true; btn.textContent = "Sharing…";
    const res = await api("/api/contribute", { method: "POST", body: JSON.stringify({ r: rc, consent: true, demo: { lang: (window.currentLang ? currentLang() : "en") } }) });
    if (res.ok) { mark(SHARED_KEY, rc); box.innerHTML = `<div class="research done"><b>Thank you!</b> Your anonymous answers are now part of our research.</div>`; }
    else { btn.disabled = false; btn.textContent = "Share my anonymous answers"; toast(res.body.error || "Couldn't share right now."); }
  });
}

/* ---------------- accuracy rating ---------------- */
const RATED_KEY = "mindprint.rated.v1";
const SECTIONS = [["summary", "Summary"], ["subtype", "Subtype"], ["superpowers", "Superpowers"], ["blindspots", "Blind spots"], ["work", "Work style"], ["careers", "Careers"], ["collaborators", "Collaborators"], ["life", "Life & relationships"], ["growth", "Growth"]];
const STAR_WORDS = ["", "Not like me at all", "A little like me", "Somewhat like me", "Mostly like me", "Spot on"];
function offerRating(r) {
  const rc = r.a.join(""), box = $("#rating");
  if (!box) return;
  if (seen(RATED_KEY, rc)) { box.innerHTML = `<div class="research done"><b>Thanks for rating your result!</b> Your feedback helps us make Mindprint more accurate.</div>`; return; }
  const chips = (k) => `<div class="chips-pick" data-rk="${k}">${SECTIONS.map(([v, lab]) => `<button type="button" class="pick" data-v="${v}" aria-pressed="false">${lab}</button>`).join("")}</div>`;
  box.innerHTML = `
  <div class="rate">
    <h4>How accurate was your result?</h4>
    <p class="rate-sub">Anonymous, and takes 10 seconds. It helps us check whether Mindprint really describes people.</p>
    <div class="stars" role="radiogroup" aria-label="Accuracy rating">${[1, 2, 3, 4, 5].map((n) => `<button type="button" class="star" data-n="${n}" role="radio" aria-checked="false" aria-label="${n} star${n > 1 ? "s" : ""}: ${STAR_WORDS[n]}">★</button>`).join("")}<span class="star-word" id="starWord"></span></div>
    <div class="rate-more" id="rateMore" hidden>
      <p class="rate-q">Which part felt <b>most</b> like you? <span>(optional)</span></p>${chips("most")}
      <p class="rate-q">Which part felt <b>least</b> like you? <span>(optional)</span></p>${chips("least")}
      <p class="rate-q">Anything else? <span>(optional, please don't include names or contact details)</span></p>
      <textarea id="rateComment" maxlength="280" rows="2" placeholder="What felt right or off?"></textarea>
      <button class="pill brand" id="rateSend" type="button">Send feedback</button>
    </div>
  </div>`;
  const pick = { stars: 0 };
  box.querySelectorAll(".star").forEach((b) => {
    b.addEventListener("click", () => {
      pick.stars = +b.dataset.n;
      box.querySelectorAll(".star").forEach((x) => { const on = +x.dataset.n <= pick.stars; x.classList.toggle("on", on); x.setAttribute("aria-checked", String(+x.dataset.n === pick.stars)); });
      $("#starWord").textContent = STAR_WORDS[pick.stars];
      $("#rateMore").hidden = false;
    });
  });
  box.querySelectorAll(".chips-pick").forEach((c) => c.addEventListener("click", (e) => {
    const b = e.target.closest(".pick"); if (!b) return;
    const k = c.dataset.rk, on = pick[k] !== b.dataset.v;
    pick[k] = on ? b.dataset.v : undefined;
    c.querySelectorAll(".pick").forEach((x) => x.setAttribute("aria-pressed", String(on && x === b)));
  }));
  $("#rateSend").addEventListener("click", async (e) => {
    const btn = e.currentTarget; btn.disabled = true; btn.textContent = "Sending…";
    const body = { r: rc, stars: pick.stars, most: pick.most, least: pick.least, comment: $("#rateComment").value, lang: window.currentLang ? currentLang() : "en" };
    const res = await api("/api/feedback", { method: "POST", body: JSON.stringify(body) });
    if (res.ok) { mark(RATED_KEY, rc); box.innerHTML = `<div class="research done"><b>Thank you!</b> Your feedback helps us make Mindprint more accurate.</div>`; }
    else { btn.disabled = false; btn.textContent = "Send feedback"; toast(res.body.error || "Couldn't send right now."); }
  });
}

/* ---------------- profile ---------------- */
/* ---------------- paid report: unlock state ---------------- */
const UNLOCK_KEY = "mindprint.unlocks.v1", ADMIN_KEY = "mindprint.admin.v1";
const getJSON = (k) => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch { return {}; } };
const unlockFor = (rc) => getJSON(UNLOCK_KEY)[rc] || null;
function rememberUnlock(rc, k) { const m = getJSON(UNLOCK_KEY); m[rc] = k; try { localStorage.setItem(UNLOCK_KEY, JSON.stringify(m)); } catch {} }
function adminToken() { try { return localStorage.getItem(ADMIN_KEY) || ""; } catch { return ""; } }
let premium = null; // server report for the current result, once unlocked
let statusP = null;
const siteStatus = () => (statusP ||= api("/api/status"));

async function api(path, opts = {}) {
  const res = await fetch(path, { ...opts, headers: { "Content-Type": "application/json", ...(adminToken() ? { "x-admin-token": adminToken() } : {}), ...(opts.headers || {}) } });
  let body = {}; try { body = await res.json(); } catch {}
  return { ok: res.ok, status: res.status, body };
}

async function loadPremium(r) {
  const rc = r.a.join(""), q = new URLSearchParams(location.search);
  premium = null;
  const sid = q.get("session_id");
  if (sid) {
    $("#premium").innerHTML = `<div class="paywall"><p class="pw-loading">Confirming your payment…</p></div>`;
    const u = await api(`/api/unlock?session_id=${encodeURIComponent(sid)}`);
    if (u.ok && u.body.r === rc) { rememberUnlock(rc, u.body.k); toast("Payment confirmed. Enjoy your full report!"); }
    else toast(u.body.error || "We couldn't confirm that payment.");
  }
  if (q.get("canceled")) toast("Checkout canceled. Your free profile is still here.");
  const urlK = q.get("k");
  if (urlK && !unlockFor(rc)) rememberUnlock(rc, urlK);
  const k = unlockFor(rc);
  if (sid || q.get("canceled")) history.replaceState(null, "", `?r=${rc}${k ? `&k=${k}` : ""}`);
  const st = await siteStatus();
  const free = st.ok && st.body.free;
  if (!free && !k && !adminToken()) return renderPaywall(r, st.ok && st.body.payments ? "" : "soon");
  const rep = await api(`/api/report?r=${rc}${k ? `&k=${encodeURIComponent(k)}` : ""}`);
  if (!rep.ok) return renderPaywall(r, rep.status === 503 ? "soon" : "");
  premium = rep.body;
  renderPremium(r, premium);
}

async function startCheckout(btn) {
  btn.disabled = true; const label = btn.textContent; btn.textContent = "Opening secure checkout…";
  const res = await api("/api/checkout", { method: "POST", body: JSON.stringify({ r: result.a.join("") }) });
  if (res.ok && res.body.url) { location.href = res.body.url; return; }
  btn.disabled = false; btn.textContent = label;
  toast(res.status === 503 ? "Full reports are coming soon." : res.body.error || "Checkout isn't available right now.");
}

/* ---------------- profile ---------------- */
const ic = (k, txt) => `<span class="ic" style="background:${C(k)}">${txt}</span>`;
const list = (arr, k) => `<ul style="--accent:${C(k)}">${arr.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
const kv = (obj) => `<div class="kv">${Object.entries(obj).map(([k, v]) => `<div><b>${esc(k)}</b><span>${esc(v)}</span></div>`).join("")}</div>`;
const LOCKED_CHARTS = ["chCycle", "chFacets", "chSub"];

function renderProfile(r) {
  const [p, s] = r.rank;
  const t = TYPES[p], blend = BLENDS[`${p}-${s}`];
  $("#profile").innerHTML = `
  <div class="p-band"><p class="eyebrow">Your profile</p><h2>${esc(blend[0])}</h2></div>
  <div class="p-grid">
    <div class="p-card feature w4"><p class="big">${esc(t.summary)}</p></div>
    <div class="p-card w2"><h4>${ic(p, "★")}Your pattern</h4><p><b style="color:${INK}">${r.pattern}.</b> ${esc(PATTERNS[r.pattern])}</p><p><b style="color:${INK}">${T(p)} + ${T(s)}:</b> ${esc(blend[1])}</p></div>
  </div>
  <div class="p-band"><p class="eyebrow">Your subtype</p><h2>${t.name}-${r.sub.code}: ${esc(r.sub.name)}</h2></div>
  <div class="p-grid">
    <div class="p-card feature w4" style="display:flex;gap:24px;align-items:center"><div style="flex:none">${catAvatar(p, 120)}</div><div><p class="big" style="font-size:clamp(20px,2.3vw,28px)">${esc(r.sub.d)}</p></div></div>
    <div class="p-card w2"><h4>${ic(p, r.sub.code[0])}${SUBTYPE_AXES.tempo[r.sub.code[0]].name} tempo</h4><p>${esc(SUBTYPE_AXES.tempo[r.sub.code[0]].d)}</p><h4 style="margin-top:18px">${ic(p, r.sub.code[1])}${SUBTYPE_AXES.range[r.sub.code[1]].name} range</h4><p>${esc(SUBTYPE_AXES.range[r.sub.code[1]].d)}</p></div>
  </div>
  <div id="premium"></div>
  <div id="rating"></div>
  <div id="research"></div>`;
}

function lockCharts(on) {
  const demo = on ? score(new Array(N).fill(3).map((v, i) => (i % 5 === 0 ? 5 : i % 3 === 0 ? 2 : 4))) : result;
  $("#chCycle").innerHTML = chartCycle(demo);
  $("#chFacets").innerHTML = chartFacets(demo);
  $("#chSub").innerHTML = chartSub(demo);
  LOCKED_CHARTS.forEach((id) => {
    const card = $("#" + id).closest(".dash-card") || $("#" + id).parentElement;
    card.classList.toggle("locked", on);
    card.querySelector(".lock-over")?.remove();
    if (on) card.insertAdjacentHTML("beforeend", `<button class="lock-over" type="button"><span>🔒</span>Unlock with the full report</button>`);
  });
  document.querySelectorAll(".lock-over").forEach((b) => b.addEventListener("click", () => $("#premium").scrollIntoView({ behavior: "smooth", block: "start" })));
}

function renderPaywall(r, state = "") {
  lockCharts(true);
  const t = TYPES[r.rank[0]];
  const items = ["Your superpowers and blind spots", "What you need, how others see you, and how you act under pressure", "Your subtype's edge and its trap", "Work style, careers that fit, and how to work with you", "How you collaborate with each of the other three minds", "Life, relationships and your personal growth plan", "Three more charts: creative cycle, nine traits and subtype map"];
  $("#premium").innerHTML = `
  <div class="paywall">
    <div class="pw-ghost" aria-hidden="true">${["Superpowers", "Blind spots", "At work", "Your collaborators", "In life", "Your next level"].map((h) => `<div class="pw-ghost-card"><b>${h}</b><i></i><i></i><i style="width:60%"></i></div>`).join("")}</div>
    <div class="pw-card">
      <div class="pw-cat">${catAvatar(r.rank[0], 84)}</div>
      <p class="eyebrow">Full report</p>
      <h3>See the whole ${esc(t.name)} in you</h3>
      <ul class="ticks">${items.map((x) => `<li>${x}</li>`).join("")}</ul>
      ${state === "soon"
        ? `<button class="pill brand xl soon" disabled>Full reports · Coming soon</button>`
        : `<button class="pill brand xl" id="btnUnlock" type="button">Unlock full report · $1</button>`}
      <p class="pw-fine">One-time payment through Stripe. No account or subscription. Your results link stays unlocked, on any device. By purchasing you agree to our <a href="/terms">Terms</a>.</p>
    </div>
  </div>`;
  $("#btnUnlock")?.addEventListener("click", (e) => startCheckout(e.currentTarget));
}

function renderPremium(r, d) {
  lockCharts(false);
  const [p, , , l] = r.rank;
  const t = d.type, lt = TYPES[l], st = TYPES[r.rank[1]];
  const others = CYCLE.filter((k) => k !== p);
  const opposite = { inventor: "operator", operator: "inventor", architect: "auditor", auditor: "architect" }[p];
  const pairs = others.map((k) => `<div class="pair"><div class="pd cat-pd">${catAvatar(k, 52)}</div><div><b>With an ${T(k)}</b><span class="chem">${k === opposite ? "Opposite corner" : "Neighbour"}</span><p>${esc(d.pairs[k])}</p></div></div>`).join("");
  $("#premium").innerHTML = `
  ${d.admin ? `<div class="admin-flag">Admin view · full report unlocked for free</div>` : ""}
  <div class="p-band"><p class="eyebrow">Your full report</p><h2>Strengths and blind spots</h2></div>
  <div class="p-grid">
    <div class="p-card"><h4>${ic(p, "⚡")}Superpowers</h4>${list(t.superpowers, p)}<p style="margin-top:14px">Your ${st.name} side adds: <i>${esc(d.secondSuperpower.toLowerCase())}</i>.</p></div>
    <div class="p-card"><h4>${ic(l, "◐")}Blind spots to watch</h4>${list(t.blindSpots, l)}<p style="margin-top:14px">Your quietest mind is <b style="color:${INK}">${lt.name}</b>, so you may give less attention to <i>${esc(lt.gap)}</i>. That's a blind spot, not a lack of ability.</p></div>
    <div class="p-card w2"><h4>${ic(p, "♥")}What you need</h4><p>${esc(t.needs)}</p></div>
    <div class="p-card w2"><h4>${ic(p, "◉")}How others see you</h4><p>${esc(t.perception)}</p></div>
    <div class="p-card w2"><h4>${ic(p, "!")}Under pressure</h4><p>${esc(t.pressure)}</p></div>
    <div class="p-card"><h4>${ic(p, "+")}Your subtype's edge</h4><p>${esc(d.sub.edge)}</p></div>
    <div class="p-card"><h4>${ic(l, "!")}Your subtype's trap</h4><p>${esc(d.sub.watch)}</p></div>
  </div>

  <div class="p-band"><p class="eyebrow">At work</p><h2>How you work best</h2></div>
  <div class="p-grid">
    <div class="p-card w4"><h4>${ic(p, "▲")}Work style</h4>${kv(t.work)}</div>
    <div class="p-card w2"><h4>${ic(p, "✦")}Careers that fit</h4><div class="tags">${t.careers.map((c) => `<span class="tag">${esc(c)}</span>`).join("")}</div><p style="margin-top:14px;font-size:13px">These are directions where your preference tends to feel energising. Anyone can thrive anywhere.</p></div>
    <div class="p-card"><h4>${ic(p, "✎")}How to work with you</h4>${list(t.talk, p)}</div>
    <div class="p-card"><h4>${ic(p, "⇄")}Your collaborators</h4>${pairs}</div>
  </div>

  <div class="p-band"><p class="eyebrow">In life</p><h2>Beyond the office</h2></div>
  <div class="p-grid">
    <div class="p-card w4"><h4>${ic(p, "☀")}Life &amp; relationships</h4>${kv(t.life)}</div>
    <div class="p-card w2" style="display:flex;flex-direction:column;justify-content:space-between"><h4>${ic(p, "“")}Your motto</h4><p class="quote">“${esc(TYPES[p].motto)}”</p><p style="margin-top:16px;font-size:13px">Superpower in one word: <b style="color:${INK}">${TYPES[p].superpowerWord}</b></p></div>
  </div>

  <div class="p-band"><p class="eyebrow">Grow</p><h2>Your next level</h2></div>
  <div class="p-grid">
    <div class="p-card"><h4>${ic(p, "↗")}Growth practices</h4>${list(t.growth, p)}</div>
    <div class="p-card feature"><h4 style="color:#fff">${ic(l, "?")}Devil's advocate</h4><p class="big" style="font-size:clamp(22px,2.4vw,28px)">${esc(t.question)}</p><p style="margin-top:16px;font-size:14px">Borrow from the ${lt.name}: ${esc(d.leastGrowth.charAt(0).toLowerCase() + d.leastGrowth.slice(1))}.</p></div>
  </div>`;
}

/* ---------------- results ---------------- */
function showResults(a, shared = false) {
  result = score(a);
  const r = result, p = r.rank[0], t = TYPES[p];
  show("results");
  document.body.dataset.hue = p;
  $("#rShared").hidden = !shared;
  $("#rTitle").textContent = t.name;
  $("#rAvatar").innerHTML = catAvatar(p, 150);
  $("#rSub").innerHTML = `<span class="code">${t.name.toUpperCase()}-${r.sub.code}</span> ${esc(r.sub.name)}`;
  $("#rAlias").textContent = `${BLENDS[`${p}-${r.rank[1]}`][0]} · ${t.quad}`;
  $("#rTagline").textContent = t.tagline;
  $("#rChips").innerHTML = [`${SUBTYPE_AXES.tempo[r.sub.code[0]].name} · ${SUBTYPE_AXES.range[r.sub.code[1]].name}`, r.pattern, `${t.stage} stage`, `${lean(r.x)} → ${r.x >= 0 ? "Deliver" : "Discover"}`, `${lean(r.y)} → ${r.y >= 0 ? "Expand" : "Focus"}`, `Order: ${r.rank.map(T).join(" · ")}`].map((c) => `<span class="chip">${esc(c)}</span>`).join("");
  $("#chQuad").innerHTML = chartQuad(r);
  $("#chRadar").innerHTML = chartRadar(r);
  $("#chDonut").innerHTML = chartDonut(r);
  $("#chSpectrum").innerHTML = chartSpectrum(r);
  $("#statTiles").innerHTML = statTiles(r);
  renderProfile(r);
  lockCharts(false);
  loadPremium(r);
  if (!shared) trackAndOffer(r);
  $("#btnShare").textContent = shared ? "Share this profile" : "Share my profile";
}
$("#btnRetake").addEventListener("click", () => { answers = new Array(N).fill(null); save(); startQuiz(); });

/* ---------------- share card (canvas) ---------------- */
function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function wrap(ctx, text, maxW) {
  const words = text.split(" "), lines = []; let line = "";
  words.forEach((w) => { const t = line ? line + " " + w : w; if (ctx.measureText(t).width > maxW && line) { lines.push(line); line = w; } else line = t; });
  if (line) lines.push(line);
  return lines;
}
async function buildCard(r) {
  try { await Promise.all([document.fonts.load('800 100px "Bricolage Grotesque"'), document.fonts.load('600 30px "Poppins"'), document.fonts.load('400 30px "Poppins"')]); } catch {}
  const W = 1080, H = 1350, cv = document.createElement("canvas");
  cv.width = W; cv.height = H;
  const ctx = cv.getContext("2d"), p = r.rank[0], t = TYPES[p];
  const D = '"Bricolage Grotesque", sans-serif', B = '"Poppins", sans-serif';
  // background mesh
  const lg = ctx.createLinearGradient(0, 0, W, H);
  lg.addColorStop(0, "#061533"); lg.addColorStop(0.4, "#12357A"); lg.addColorStop(0.72, "#2A5DB8"); lg.addColorStop(1, "#e9a83c");
  ctx.fillStyle = lg; ctx.fillRect(0, 0, W, H);
  [[150, 160, 520, "rgba(14,44,107,.8)"], [980, 220, 460, "rgba(242,181,60,.55)"], [560, 1250, 600, "rgba(59,111,209,.6)"], [140, 900, 380, t.color + "88"]].forEach(([x, y, rad, c]) => {
    const g = ctx.createRadialGradient(x, y, 0, x, y, rad); g.addColorStop(0, c); g.addColorStop(1, "rgba(0,0,0,0)"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  });
  ctx.strokeStyle = "rgba(246,220,142,.6)"; ctx.lineWidth = 3; rr(ctx, 24, 24, W - 48, H - 48, 36); ctx.stroke();
  ctx.fillStyle = "#fff";
  // brand
  try {
    const lg2 = new Image();
    lg2.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(document.querySelector(".brand .logo").outerHTML.replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" '));
    await lg2.decode(); ctx.drawImage(lg2, 70, 64, 44, 44);
  } catch {}
  ctx.fillStyle = "#fff"; ctx.font = `800 34px ${D}`; ctx.fillText("mindprint", 126, 98);
  ctx.font = `600 22px ${B}`; ctx.textAlign = "right"; ctx.fillStyle = "#F6DC8E"; ctx.fillText("MY CREATIVE PROFILE", W - 72, 96); ctx.fillStyle = "#fff"; ctx.textAlign = "left";
  // cat avatar
  try {
    const img = new Image();
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(catAvatar(p, 260));
    await img.decode();
    ctx.save(); ctx.shadowColor = "rgba(20,0,60,.35)"; ctx.shadowBlur = 40; ctx.shadowOffsetY = 16;
    ctx.drawImage(img, W - 56 - 220, 150, 220, 220); ctx.restore();
  } catch {}
  // title
  ctx.font = `500 30px ${B}`; ctx.fillStyle = "#F6DC8E"; ctx.fillText("My mindprint is", 72, 210); ctx.fillStyle = "#fff";
  let fs = 220; ctx.font = `800 ${fs}px ${D}`;
  while (ctx.measureText(t.name).width > W - 144 - 210) { fs -= 8; ctx.font = `800 ${fs}px ${D}`; }
  ctx.fillText(t.name, 64, 210 + fs * 0.86);
  let y = 210 + fs * 0.86 + 58;
  ctx.font = `600 30px ${B}`; ctx.fillText(`${t.name.toUpperCase()}-${r.sub.code} · ${r.sub.name}`, 72, y);
  y += 58; ctx.font = `500 40px ${D}`;
  wrap(ctx, t.tagline, W - 144).forEach((ln) => { ctx.fillText(ln, 72, y); y += 50; });
  // highlight chips
  y += 24;
  const topF = [...r.facets].sort((p2, q2) => q2.v - p2.v)[0];
  const chips = [`${SUBTYPE_AXES.tempo[r.sub.code[0]].name} · ${SUBTYPE_AXES.range[r.sub.code[1]].name}`, `Signature: ${topF.name}`, `Superpower: ${t.superpowerWord}`];
  ctx.font = `600 24px ${B}`; let chx = 72;
  chips.forEach((c) => {
    const w = ctx.measureText(c).width + 44;
    if (chx + w > W - 72) { chx = 72; y += 64; }
    ctx.fillStyle = "rgba(255,255,255,.18)"; rr(ctx, chx, y, w, 50, 25); ctx.fill();
    ctx.strokeStyle = "rgba(246,220,142,.7)"; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = "#fff"; ctx.fillText(c, chx + 22, y + 34); chx += w + 12;
  });
  // white panel
  const py = 760, ph = 500;
  ctx.fillStyle = "#fff"; ctx.shadowColor = "rgba(4,16,48,.35)"; ctx.shadowBlur = 50; ctx.shadowOffsetY = 20;
  rr(ctx, 56, py, W - 112, ph, 44); ctx.fill(); ctx.shadowColor = "transparent";
  // mini compass
  const S = 330, ox = 96, oy = py + 52, cx = ox + S / 2, cy = oy + S / 2;
  const quads = [["inventor", ox, oy], ["architect", cx, oy], ["auditor", ox, cy], ["operator", cx, cy]];
  quads.forEach(([k, x, yy]) => { ctx.fillStyle = TYPES[k].color; ctx.globalAlpha = k === p ? 0.22 : 0.09; ctx.fillRect(x, yy, S / 2, S / 2); });
  ctx.globalAlpha = 1; ctx.strokeStyle = "#8a87a3"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(ox, cy); ctx.lineTo(ox + S, cy); ctx.moveTo(cx, oy); ctx.lineTo(cx, oy + S); ctx.stroke();
  ctx.fillStyle = INK; ctx.font = `800 20px ${D}`;
  ctx.fillText("Inventor", ox + 12, oy + 28); ctx.textAlign = "right"; ctx.fillText("Architect", ox + S - 12, oy + 28);
  ctx.fillText("Operator", ox + S - 12, oy + S - 14); ctx.textAlign = "left"; ctx.fillText("Auditor", ox + 12, oy + S - 14);
  const mx = cx + (r.x / 36) * (S / 2), my = cy - (r.y / 36) * (S / 2);
  ctx.fillStyle = t.color; ctx.globalAlpha = 0.25; ctx.beginPath(); ctx.arc(mx, my, 30, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  ctx.fillStyle = INK; ctx.strokeStyle = "#fff"; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(mx, my, 14, 0, 7); ctx.fill(); ctx.stroke();
  // score bars
  const bx = 490, bw = 470; let by = py + 70;
  ctx.fillStyle = INK; ctx.font = `800 30px ${D}`; ctx.fillText("My four minds", bx, by); by += 36;
  r.rank.forEach((k) => {
    ctx.fillStyle = INK; ctx.font = `600 22px ${B}`; ctx.fillText(TYPES[k].name, bx, by + 22);
    ctx.textAlign = "right"; ctx.fillText(`${r.s[k]}/45`, bx + bw, by + 22); ctx.textAlign = "left";
    ctx.fillStyle = "#EDF1F8"; rr(ctx, bx, by + 34, bw, 16, 8); ctx.fill();
    ctx.fillStyle = TYPES[k].color; rr(ctx, bx, by + 34, Math.max(16, ((r.s[k] - 9) / 36) * bw), 16, 8); ctx.fill();
    by += 70;
  });
  // spectrums row
  const sy = py + ph - 64; const specs = [["Discover", "Deliver", r.x], ["Focus", "Expand", r.y], ["Instinct", "Scrutiny", r.z]];
  const sw = 290;
  specs.forEach(([lo, hi, v], i) => {
    const sx = 96 + i * (sw + 26);
    ctx.fillStyle = INK2; ctx.font = `500 16px ${B}`; ctx.fillText(lo, sx, sy - 14); ctx.textAlign = "right"; ctx.fillText(hi, sx + sw, sy - 14); ctx.textAlign = "left";
    ctx.fillStyle = "#EDF1F8"; rr(ctx, sx, sy, sw, 12, 6); ctx.fill();
    const mid = sx + sw / 2, dx = mid + (v / 36) * (sw / 2);
    ctx.fillStyle = ACC; rr(ctx, Math.min(mid, dx), sy, Math.max(2, Math.abs(dx - mid)), 12, 5); ctx.fill();
    ctx.fillStyle = INK; ctx.strokeStyle = "#fff"; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(dx, sy + 6, 11, 0, 7); ctx.fill(); ctx.stroke();
  });
  // footer
  ctx.fillStyle = "#fff"; ctx.font = `600 24px ${B}`; ctx.textAlign = "center";
  ctx.fillText(`What's your creative mind?  ${location.host || "mindprint"}`, W / 2, H - 40);
  return cv;
}

let cardBlob = null;
function shareUrl() { const rc = result.a.join(""), k = unlockFor(rc); return `${location.origin}${location.pathname}?r=${rc}${k ? `&k=${k}` : ""}`; }
function siteUrl() { return `${location.origin}${location.pathname}`; }
function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("on"), 2200); }

$("#btnShare").addEventListener("click", async () => {
  const modal = $("#shareModal"); modal.hidden = false;
  $("#shareImg").src = ""; cardBlob = null;
  const cv = await buildCard(result);
  $("#shareImg").src = cv.toDataURL("image/png");
  cardBlob = await new Promise((res) => cv.toBlob(res, "image/png"));
  const t = TYPES[result.rank[0]];
  const text = `I'm ${/^[AEIOU]/.test(t.name) ? "an" : "a"} ${t.name}-${result.sub.code}, ${result.sub.name}. "${t.tagline}" What's your creative mind?`;
  const u = encodeURIComponent(shareUrl()), tx = encodeURIComponent(text);
  $("#sX").href = `https://twitter.com/intent/tweet?text=${tx}&url=${u}`;
  $("#sLinkedIn").href = `https://www.linkedin.com/sharing/share-offsite/?url=${u}`;
  $("#sFacebook").href = `https://www.facebook.com/sharer/sharer.php?u=${u}`;
  $("#sWhatsApp").href = `https://wa.me/?text=${tx}%20${u}`;
  $("#sThreads").href = `https://www.threads.net/intent/post?text=${tx}%20${u}`;
  $("#sReddit").href = `https://www.reddit.com/submit?url=${u}&title=${tx}`;
  $("#sNative").dataset.text = text;
});
$("#shareModal").addEventListener("click", (e) => { if (e.target.closest("[data-close]")) $("#shareModal").hidden = true; });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") $("#shareModal").hidden = true; });

function fileName() { return `mindprint-${TYPES[result.rank[0]].name.toLowerCase()}.png`; }
function download() {
  if (!cardBlob) return;
  const a = document.createElement("a"); a.href = URL.createObjectURL(cardBlob); a.download = fileName();
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  toast("PNG downloaded");
}
$("#sDownload").addEventListener("click", download);
$("#sNative").addEventListener("click", async () => {
  if (!cardBlob) return;
  const file = new File([cardBlob], fileName(), { type: "image/png" });
  const data = { files: [file], title: "My Mindprint", text: `${$("#sNative").dataset.text} ${shareUrl()}` };
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try { await navigator.share(data); } catch (err) { if (err.name !== "AbortError") download(); }
  } else if (navigator.share) {
    try { await navigator.share({ title: data.title, text: data.text, url: shareUrl() }); } catch {}
  } else { download(); toast("Image downloaded. Attach it to your post."); }
});
$("#sCopy").addEventListener("click", async () => {
  try { await navigator.clipboard.write([new ClipboardItem({ "image/png": cardBlob })]); toast("Image copied. Paste it anywhere."); }
  catch { download(); }
});
$("#sLink").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(shareUrl()); toast("Link copied"); } catch { prompt("Copy this link:", shareUrl()); }
});

/* ---------------- boot ---------------- */
const bar = $(".topbar");
const onScroll = () => bar.classList.toggle("scrolled", scrollY > 40);
window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
renderTypeGrid();
$("#emblem").innerHTML = compassEmblem();
$("#watermark").innerHTML = catSilhouette();
$("#artYou").innerHTML = sceneYou();
$("#artTeam").innerHTML = sceneTeam();
const param = new URLSearchParams(location.search).get("r");
if (param && /^[1-5]{36}$/.test(param)) {
  const a = param.split("").map(Number);
  const mine = load();
  const isMine = mine && mine.join("") === param;
  showResults(a, !isMine);
}
})();
