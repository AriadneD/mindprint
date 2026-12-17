/* Mindprint cat avatars: one original cat per mind, drawn as inline SVG. */
const CAT_STYLE = {
  inventor:  { fur: "#E6AE3E", dark: "#A87708", light: "#FCEBC4", bg: "#FFF4DB" },
  architect: { fur: "#E34B62", dark: "#A50E2D", light: "#FFDCE2", bg: "#FFEAEE" },
  auditor:   { fur: "#7C8DDB", dark: "#4B5FC1", light: "#DFE4FA", bg: "#ECEFFC" },
  operator:  { fur: "#3FB598", dark: "#0F7D66", light: "#CFF0E6", bg: "#E1F6EF" },
  mascot:    { fur: "#FFFFFF", dark: "#C8102E", light: "#FFE6EA", bg: "#FFFFFF" },
};

function catAvatar(type, size = 120, opts = {}) {
  const c = CAT_STYLE[type];
  const id = `${type}${Math.random().toString(36).slice(2, 7)}`;
  const ink = "#1d1a33";
  const bg = opts.noBg ? "" : `<circle cx="100" cy="100" r="98" fill="${c.bg}"/>`;

  // shared body
  const tail = `<path d="M146 176 C186 172 190 132 168 118" fill="none" stroke="${c.fur}" stroke-width="15" stroke-linecap="round"/>`;
  const body = `<ellipse cx="100" cy="166" rx="52" ry="38" fill="${c.fur}"/><ellipse cx="100" cy="172" rx="28" ry="24" fill="${c.light}"/>`;
  const ears = `<path d="M54 74 L60 26 L94 54 Z" fill="${c.fur}" stroke="${c.fur}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M146 74 L140 26 L106 54 Z" fill="${c.fur}" stroke="${c.fur}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M64 60 L66 38 L82 52 Z" fill="#FFB8C8"/><path d="M136 60 L134 38 L118 52 Z" fill="#FFB8C8"/>`;
  const head = `<ellipse cx="100" cy="92" rx="54" ry="46" fill="${c.fur}"/><ellipse cx="100" cy="108" rx="26" ry="18" fill="${c.light}"/>`;
  const nose = `<path d="M95 101 h10 l-5 6 z" fill="#FF8FA8" stroke="#FF8FA8" stroke-width="2" stroke-linejoin="round"/>
    <path d="M100 107 q-5 7 -12 3 M100 107 q5 7 12 3" fill="none" stroke="${ink}" stroke-width="2.6" stroke-linecap="round"/>`;
  const whiskers = `<g stroke="${ink}" stroke-width="2" stroke-linecap="round" opacity=".55">
    <path d="M70 104 L44 99 M70 110 L45 113 M130 104 L156 99 M130 110 L155 113"/></g>`;
  const blush = `<ellipse cx="70" cy="114" rx="8" ry="5" fill="#FF8FA8" opacity=".5"/><ellipse cx="130" cy="114" rx="8" ry="5" fill="#FF8FA8" opacity=".5"/>`;
  const paws = `<ellipse cx="82" cy="196" rx="13" ry="8" fill="${c.light}"/><ellipse cx="118" cy="196" rx="13" ry="8" fill="${c.light}"/>`;
  const eyesRound = (r = 8) => `<ellipse cx="80" cy="90" rx="${r}" ry="${r + 2}" fill="${ink}"/><ellipse cx="120" cy="90" rx="${r}" ry="${r + 2}" fill="${ink}"/>
    <circle cx="83" cy="86" r="3" fill="#fff"/><circle cx="123" cy="86" r="3" fill="#fff"/>`;

  let props = "", eyes = eyesRound(), front = "";
  if (type === "inventor") {
    // tabby stripes, sparkly eyes, lightbulb idea
    props = `<path d="M92 52 l2 12 M100 50 v14 M108 52 l-2 12" stroke="${c.dark}" stroke-width="4" stroke-linecap="round"/>
      <g transform="translate(140 44) scale(.9)">
        <path d="M0 -20 v-6 M-17 -12 l-5 -4 M17 -12 l5 -4 M-22 4 h-6 M22 4 h6" stroke="#FFC233" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="0" cy="2" r="15" fill="#FFD84D" stroke="${ink}" stroke-width="2.5"/>
        <path d="M-4 6 l4 -6 l4 6" fill="none" stroke="${ink}" stroke-width="2" stroke-linecap="round"/>
        <rect x="-7" y="16" width="14" height="9" rx="3" fill="#B8B4CC" stroke="${ink}" stroke-width="2.5"/></g>`;
    eyes = eyesRound(9) + `<circle cx="77" cy="94" r="1.8" fill="#fff"/><circle cx="117" cy="94" r="1.8" fill="#fff"/>`;
    front = `<g transform="translate(132 158) rotate(25)"><rect x="-4" y="-26" width="8" height="34" rx="3" fill="#8A5A3B"/><path d="M-6 -26 h12 l-2 -14 q-4 -6 -8 0 z" fill="${c.dark}"/></g>`;
  } else if (type === "architect") {
    // hard hat, pencil behind ear, blueprint roll
    props = `<path d="M50 66 Q52 26 100 24 Q148 26 150 66 Z" fill="#FFC233" stroke="${ink}" stroke-width="2.5" stroke-linejoin="round"/>
      <rect x="42" y="62" width="116" height="10" rx="5" fill="#FFB000" stroke="${ink}" stroke-width="2.5"/>
      <path d="M100 26 v36" stroke="${ink}" stroke-width="2.5" opacity=".35"/>
      <g transform="translate(152 70) rotate(-35)"><rect x="-3" y="0" width="6" height="30" fill="#FFD84D" stroke="${ink}" stroke-width="2"/><path d="M-3 30 l3 7 l3 -7" fill="#F2C9A0" stroke="${ink}" stroke-width="2" stroke-linejoin="round"/></g>`;
    eyes = `<path d="M71 90 q9 -9 18 0" fill="none" stroke="${ink}" stroke-width="4.5" stroke-linecap="round"/><path d="M111 90 q9 -9 18 0" fill="none" stroke="${ink}" stroke-width="4.5" stroke-linecap="round"/>`;
    front = `<g transform="translate(100 150) rotate(-8)"><rect x="-46" y="-9" width="92" height="18" rx="9" fill="#5B8DEF" stroke="${ink}" stroke-width="2.5"/>
      <ellipse cx="46" cy="0" rx="5" ry="9" fill="#C9DAFF" stroke="${ink}" stroke-width="2.5"/><path d="M-30 -3 h40 M-30 3 h26" stroke="#fff" stroke-width="2" opacity=".8"/></g>`;
  } else if (type === "auditor") {
    // round glasses, magnifying glass
    eyes = eyesRound(6) + `<g fill="none" stroke="${ink}" stroke-width="3.5"><circle cx="80" cy="90" r="15"/><circle cx="120" cy="90" r="15"/><path d="M95 89 q5 -4 10 0"/></g>
      <g fill="#fff" opacity=".35"><circle cx="80" cy="90" r="13"/><circle cx="120" cy="90" r="13"/></g>`;
    props = `<path d="M92 50 q8 -6 16 0" stroke="${c.dark}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    front = `<g transform="translate(134 138) rotate(-30) scale(.92)"><rect x="-5" y="14" width="10" height="30" rx="4" fill="#8A5A3B" stroke="${ink}" stroke-width="2.5"/>
      <circle cx="0" cy="0" r="18" fill="#DDF3FF" fill-opacity=".85" stroke="${ink}" stroke-width="4"/><path d="M-8 -6 q4 -6 10 -6" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
  } else if (type === "operator") {
    // headset, determined brows, clipboard with checks
    props = `<path d="M48 92 Q48 34 100 34 Q152 34 152 92" fill="none" stroke="${ink}" stroke-width="6" stroke-linecap="round"/>
      <rect x="38" y="80" width="16" height="26" rx="7" fill="#FF6B5A" stroke="${ink}" stroke-width="2.5"/>
      <rect x="146" y="80" width="16" height="26" rx="7" fill="#FF6B5A" stroke="${ink}" stroke-width="2.5"/>
      <path d="M46 104 Q52 126 78 124" fill="none" stroke="${ink}" stroke-width="3" stroke-linecap="round"/><circle cx="80" cy="124" r="4" fill="${ink}"/>`;
    eyes = eyesRound(7) + `<path d="M69 76 l18 5 M131 76 l-18 5" stroke="${ink}" stroke-width="4" stroke-linecap="round"/>`;
    front = `<g transform="translate(100 160)"><rect x="-26" y="-30" width="52" height="58" rx="6" fill="#fff" stroke="${ink}" stroke-width="2.5"/>
      <rect x="-12" y="-35" width="24" height="10" rx="3" fill="#B8B4CC" stroke="${ink}" stroke-width="2.5"/>
      <path d="M-16 -12 l4 4 l7 -8 M-16 4 l4 4 l7 -8" fill="none" stroke="${c.dark}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M0 -10 h14 M0 6 h14 M-16 18 h30" stroke="#B8B4CC" stroke-width="3" stroke-linecap="round"/></g>`;
  }

  if (type === "mascot") {
    // crimson collar, gold bell, little gold crown
    props = `<g transform="translate(100 34) rotate(-8)"><path d="M-22 10 L-24 -12 L-11 -1 L0 -16 L11 -1 L24 -12 L22 10 Z" fill="#F2C14E" stroke="#B8860B" stroke-width="2.5" stroke-linejoin="round"/>
      <circle cx="0" cy="-16" r="3.5" fill="#C8102E"/><circle cx="-24" cy="-12" r="3" fill="#fff"/><circle cx="24" cy="-12" r="3" fill="#fff"/></g>`;
    front = `<path d="M60 132 Q100 148 140 132" fill="none" stroke="#C8102E" stroke-width="9" stroke-linecap="round"/>
      <circle cx="100" cy="146" r="9" fill="#F2C14E" stroke="#B8860B" stroke-width="2.5"/><path d="M95 148 h10" stroke="#B8860B" stroke-width="2.5" stroke-linecap="round"/>`;
    eyes = eyesRound(8);
  }
  const label = opts.label || `${type === "mascot" ? "Mindprint" : TYPES[type].name} cat avatar`;
  return `<svg class="cat" width="${size}" height="${size}" viewBox="0 0 200 200" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">
    <defs><clipPath id="c${id}"><circle cx="100" cy="100" r="98"/></clipPath></defs>${bg}
    <g clip-path="${opts.noBg ? "" : `url(#c${id})`}">${tail}${body}${paws}${ears}${head}${props}${eyes}${nose}${whiskers}${blush}${front}</g></svg>`;
}

/* Hero card seal: the white mascot cat inside a gold ring. */
function mascotSeal() {
  return `<svg viewBox="0 0 200 200" role="img" aria-label="Mindprint cat seal" xmlns="http://www.w3.org/2000/svg">
    <circle cx="100" cy="100" r="96" fill="none" stroke="#F6DC8E" stroke-width="2.5" stroke-dasharray="3 6"/>
    <circle cx="100" cy="100" r="84" fill="rgba(255,255,255,.12)" stroke="#F6DC8E" stroke-width="3"/>
    <svg x="22" y="22" width="156" height="156" viewBox="0 0 200 200">${catAvatar("mascot", 200, { noBg: true }).replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "")}</svg>
    <path id="arc" d="M30 100 A70 70 0 0 0 170 100" fill="none"/>
  </svg>`;
}
