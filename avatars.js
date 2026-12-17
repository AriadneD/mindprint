/* Mindprint cat avatars: one original cat per mind, drawn as inline SVG. */
const CAT_STYLE = {
  inventor:  { fur: "#E6AE3E", dark: "#A87708", light: "#FCEBC4", bg: "#FFF4DB" },
  architect: { fur: "#E8743F", dark: "#9A330A", light: "#FFE1D1", bg: "#FFEEE4" },
  auditor:   { fur: "#6E9BEA", dark: "#2F6FDB", light: "#DFE4FA", bg: "#ECEFFC" },
  operator:  { fur: "#3FB598", dark: "#0F7D66", light: "#CFF0E6", bg: "#E1F6EF" },
  mascot:    { fur: "#FFFFFF", dark: "#1E4FA3", light: "#FFE6EA", bg: "#FFFFFF" },
};

function catAvatar(type, size = 120, opts = {}) {
  const c = CAT_STYLE[type];
  const id = `${type}${Math.random().toString(36).slice(2, 7)}`;
  const ink = "#1d1a33";
  const bg = opts.noBg ? "" : `<circle cx="100" cy="100" r="98" fill="${c.bg}"/>`;

  // shared body
  const tail = `<path d="M146 176 C186 172 190 132 168 118" fill="none" stroke="${c.fur}" stroke-width="15" stroke-linecap="round"/>`;
  let body = `<ellipse cx="100" cy="166" rx="52" ry="38" fill="${c.fur}"/><ellipse cx="100" cy="172" rx="28" ry="24" fill="${c.light}"/>`;
  const ears = `<path d="M54 74 L60 26 L94 54 Z" fill="${c.fur}" stroke="${c.fur}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M146 74 L140 26 L106 54 Z" fill="${c.fur}" stroke="${c.fur}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M64 60 L66 38 L82 52 Z" fill="#FFB8C8"/><path d="M136 60 L134 38 L118 52 Z" fill="#FFB8C8"/>`;
  const head = `<ellipse cx="100" cy="92" rx="54" ry="46" fill="${c.fur}"/><ellipse cx="100" cy="108" rx="26" ry="18" fill="${c.light}"/>`;
  const nose = `<path d="M95 101 h10 l-5 6 z" fill="#FF8FA8" stroke="#FF8FA8" stroke-width="2" stroke-linejoin="round"/>`;
  let mouth = `<path d="M100 107 q-5 7 -12 3 M100 107 q5 7 12 3" fill="none" stroke="${ink}" stroke-width="2.6" stroke-linecap="round"/>`;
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
    // black turtleneck: body, sleeves and a rolled collar up to the chin
    body = `<path d="M48 200 Q46 140 100 132 Q154 140 152 200 Z" fill="#17171B"/>
`;
    front = `<rect x="68" y="128" width="64" height="16" rx="8" fill="#232329" stroke="#0B0B0E" stroke-width="2"/>
      <path d="M72 136 h56" stroke="#34343C" stroke-width="2" stroke-linecap="round"/>
      <path d="M62 186 q6 -16 14 -24 M138 186 q-6 -16 -14 -24" stroke="#2A2A31" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
    mouth = `<path d="M100 107 q-5 6 -11 3 M100 107 q5 8 14 1" fill="none" stroke="${ink}" stroke-width="2.6" stroke-linecap="round"/>`;
  } else if (type === "architect") {
    // hard hat, pencil behind ear, blueprint roll
    props = `<path d="M50 66 Q52 26 100 24 Q148 26 150 66 Z" fill="#FFC233" stroke="${ink}" stroke-width="2.5" stroke-linejoin="round"/>
      <rect x="42" y="62" width="116" height="10" rx="5" fill="#FFB000" stroke="${ink}" stroke-width="2.5"/>
      <path d="M100 26 v36" stroke="${ink}" stroke-width="2.5" opacity=".35"/>
      <g transform="translate(152 70) rotate(-35)"><rect x="-3" y="0" width="6" height="30" fill="#FFD84D" stroke="${ink}" stroke-width="2"/><path d="M-3 30 l3 7 l3 -7" fill="#F2C9A0" stroke="${ink}" stroke-width="2" stroke-linejoin="round"/></g>`;
    eyes = `<path d="M71 90 q9 -9 18 0" fill="none" stroke="${ink}" stroke-width="4.5" stroke-linecap="round"/><path d="M111 90 q9 -9 18 0" fill="none" stroke="${ink}" stroke-width="4.5" stroke-linecap="round"/>`;
    const bp = "#1F5FC4", bl = "rgba(255,255,255,.9)";
    front = `<g transform="translate(100 162) rotate(-5)">
      <rect x="-52" y="-32" width="104" height="62" rx="3" fill="${bp}" stroke="${ink}" stroke-width="2.5"/>
      <g stroke="rgba(255,255,255,.18)" stroke-width="1"><path d="M-52 -20 h104 M-52 -8 h104 M-52 4 h104 M-52 16 h104 M-40 -32 v62 M-28 -32 v62 M-16 -32 v62 M-4 -32 v62 M8 -32 v62 M20 -32 v62 M32 -32 v62 M44 -32 v62"/></g>
      <path d="M-46 20 h40 M-46 20 v-46" stroke="${bl}" stroke-width="1.6"/>
      <rect x="-42" y="6" width="6" height="14" fill="#F2C14E"/><rect x="-32" y="-4" width="6" height="24" fill="${bl}"/><rect x="-22" y="-12" width="6" height="32" fill="#F2C14E"/>
      <path d="M-44 4 L-34 -6 L-24 -2 L-10 -22" fill="none" stroke="#9FE3FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <g font-family="Poppins, sans-serif" font-size="7" font-weight="700" fill="${bp}" text-anchor="middle">
        <circle cx="8" cy="-21" r="5" fill="${bl}"/><text x="8" y="-18.5">1</text>
        <circle cx="8" cy="-5" r="5" fill="${bl}"/><text x="8" y="-2.5">2</text>
        <circle cx="8" cy="11" r="5" fill="#F2C14E"/><text x="8" y="13.5">3</text></g>
      <path d="M8 -16 v6 M8 0 v6" stroke="${bl}" stroke-width="1.4" stroke-dasharray="2 2"/>
      <path d="M17 -21 h28 M17 -5 h22 M17 11 h26" stroke="${bl}" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M17 24 h8 v-4 h8 v-4 h8 v-4" fill="none" stroke="#F2C14E" stroke-width="1.8"/>
      <rect x="-60" y="-34" width="10" height="66" rx="5" fill="#174EA6" stroke="${ink}" stroke-width="2.5"/>
      <rect x="50" y="-34" width="10" height="66" rx="5" fill="#174EA6" stroke="${ink}" stroke-width="2.5"/>
      <ellipse cx="-55" cy="34" rx="8" ry="6" fill="${c.fur}" stroke="${ink}" stroke-width="2"/><ellipse cx="55" cy="34" rx="8" ry="6" fill="${c.fur}" stroke="${ink}" stroke-width="2"/></g>`;
  } else if (type === "auditor") {
    // narrowed, skeptical eyes behind round glasses; one brow furrowed, one raised; clipboard with findings
    const lid = (cx) => `<path d="M${cx - 9} ${86} Q${cx} ${80} ${cx + 9} ${86} L${cx + 9} ${78} L${cx - 9} ${78} Z" fill="${c.fur}"/>`;
    eyes = `<ellipse cx="80" cy="91" rx="6.5" ry="7" fill="${ink}"/><ellipse cx="120" cy="91" rx="6.5" ry="7" fill="${ink}"/>
      <circle cx="82" cy="89" r="2.2" fill="#fff"/><circle cx="122" cy="89" r="2.2" fill="#fff"/>
      ${lid(80)}${lid(120)}
      <path d="M71 86 Q80 83 89 86 M111 86 Q120 83 129 86" stroke="${ink}" stroke-width="2" fill="none" opacity=".7"/>
      <g fill="#fff" opacity=".3"><circle cx="80" cy="90" r="13"/><circle cx="120" cy="90" r="13"/></g>
      <g fill="none" stroke="${ink}" stroke-width="3.5"><circle cx="80" cy="90" r="15"/><circle cx="120" cy="90" r="15"/><path d="M95 89 q5 -4 10 0"/></g>
      <path d="M64 66 L92 74" stroke="${ink}" stroke-width="5" stroke-linecap="round"/>
      <path d="M108 70 Q122 60 136 64" stroke="${ink}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    mouth = `<path d="M90 113 q5 -2 10 -1 q6 1 11 -2" fill="none" stroke="${ink}" stroke-width="2.6" stroke-linecap="round"/>`;
    props = `<path d="M92 50 q8 -6 16 0" stroke="${c.dark}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    front = `<g transform="translate(100 166) rotate(4)">
      <rect x="-30" y="-32" width="60" height="64" rx="6" fill="#B07A45" stroke="${ink}" stroke-width="2.5"/>
      <rect x="-25" y="-26" width="50" height="54" rx="2" fill="#fff"/>
      <rect x="-12" y="-37" width="24" height="11" rx="3" fill="#C9CED8" stroke="${ink}" stroke-width="2.5"/>
      <path d="M-19 -14 h22 M-19 -6 h30 M-19 2 h16" stroke="#B8C0D0" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M-19 20 L-10 12 L-2 16 L8 6 L18 9" fill="none" stroke="${c.dark}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="17" cy="-12" r="7" fill="none" stroke="#E0533D" stroke-width="2"/>
      <text x="17" y="-8.5" font-family="Poppins, sans-serif" font-size="10" font-weight="700" fill="#E0533D" text-anchor="middle">?</text>
      <ellipse cx="-30" cy="22" rx="8" ry="6" fill="${c.fur}" stroke="${ink}" stroke-width="2"/><ellipse cx="30" cy="22" rx="8" ry="6" fill="${c.fur}" stroke="${ink}" stroke-width="2"/></g>`;
  } else if (type === "operator") {
    // special-forces operator: tactical helmet with flipped-up NVGs, face paint, comms, plate carrier
    const gear = "#3A4536", gearD = "#252D23", coy = "#B39A6B";
    props = `<path d="M46 84 Q44 30 100 26 Q156 30 154 84 Q128 70 100 70 Q72 70 46 84 Z" fill="${gear}" stroke="${ink}" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M52 66 h18 M130 66 h18" stroke="${gearD}" stroke-width="5" stroke-linecap="round"/>
      <path d="M64 40 q36 -14 72 0" fill="none" stroke="${gearD}" stroke-width="2" stroke-dasharray="4 4"/>
      <path d="M54 74 L58 28 L88 50 Z" fill="${c.fur}" stroke="${ink}" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M146 74 L142 28 L112 50 Z" fill="${c.fur}" stroke="${ink}" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M63 58 L65 40 L79 51 Z" fill="#FFB8C8"/><path d="M137 58 L135 40 L121 51 Z" fill="#FFB8C8"/>
      <rect x="90" y="34" width="20" height="12" rx="3" fill="${gearD}" stroke="${ink}" stroke-width="2"/>
      <g transform="translate(100 28)"><rect x="-19" y="-20" width="16" height="22" rx="5" fill="${gearD}" stroke="${ink}" stroke-width="2.5"/>
        <rect x="3" y="-20" width="16" height="22" rx="5" fill="${gearD}" stroke="${ink}" stroke-width="2.5"/>
        <circle cx="-11" cy="-19" r="5" fill="#4FE39A" stroke="${ink}" stroke-width="2"/><circle cx="11" cy="-19" r="5" fill="#4FE39A" stroke="${ink}" stroke-width="2"/></g>
      <path d="M68 102 l12 -2 M68 109 l12 -2 M132 102 l-12 -2 M132 109 l-12 -2" stroke="${gearD}" stroke-width="3.5" stroke-linecap="round"/>
      <rect x="40" y="82" width="12" height="20" rx="5" fill="${gearD}" stroke="${ink}" stroke-width="2"/>
      <path d="M46 100 Q50 122 76 122" fill="none" stroke="${ink}" stroke-width="3" stroke-linecap="round"/><circle cx="78" cy="122" r="4" fill="${ink}"/>`;
    eyes = eyesRound(7) + `<path d="M69 78 l18 5 M131 78 l-18 5" stroke="${ink}" stroke-width="4.5" stroke-linecap="round"/>`;
    front = `<path d="M56 146 Q100 132 144 146 L148 196 L52 196 Z" fill="${gear}" stroke="${ink}" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M70 140 v18 M130 140 v18" stroke="${gearD}" stroke-width="6" stroke-linecap="round"/>
      <rect x="64" y="166" width="20" height="22" rx="4" fill="${coy}" stroke="${ink}" stroke-width="2"/>
      <rect x="90" y="166" width="20" height="22" rx="4" fill="${coy}" stroke="${ink}" stroke-width="2"/>
      <rect x="116" y="166" width="20" height="22" rx="4" fill="${coy}" stroke="${ink}" stroke-width="2"/>
      <path d="M64 172 h20 M90 172 h20 M116 172 h20" stroke="${ink}" stroke-width="2"/>
      <rect x="86" y="146" width="28" height="14" rx="3" fill="${c.dark}" stroke="${ink}" stroke-width="2"/>
      <path d="M100 149 l2 3.5 h4 l-3 2.5 l1 4 l-4 -2.4 l-4 2.4 l1 -4 l-3 -2.5 h4 z" fill="#F2C14E"/>`;
  }

  if (type === "mascot") {
    // crimson collar, gold bell, little gold crown
    props = `<g transform="translate(100 34) rotate(-8)"><path d="M-22 10 L-24 -12 L-11 -1 L0 -16 L11 -1 L24 -12 L22 10 Z" fill="#F2C14E" stroke="#B8860B" stroke-width="2.5" stroke-linejoin="round"/>
      <circle cx="0" cy="-16" r="3.5" fill="#1E4FA3"/><circle cx="-24" cy="-12" r="3" fill="#fff"/><circle cx="24" cy="-12" r="3" fill="#fff"/></g>`;
    front = `<path d="M60 132 Q100 148 140 132" fill="none" stroke="#1E4FA3" stroke-width="9" stroke-linecap="round"/>
      <circle cx="100" cy="146" r="9" fill="#F2C14E" stroke="#B8860B" stroke-width="2.5"/><path d="M95 148 h10" stroke="#B8860B" stroke-width="2.5" stroke-linecap="round"/>`;
    eyes = eyesRound(8);
  }
  const label = opts.label || `${type === "mascot" ? "Mindprint" : TYPES[type].name} cat avatar`;
  return `<svg class="cat" width="${size}" height="${size}" viewBox="0 0 200 200" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">
    <defs><clipPath id="c${id}"><circle cx="100" cy="100" r="98"/></clipPath></defs>${bg}
    <g clip-path="${opts.noBg ? "" : `url(#c${id})`}">${tail}${body}${paws}${ears}${head}${props}${eyes}${nose}${mouth}${whiskers}${blush}${front}</g></svg>`;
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

/* Creative ID emblem: the four-quadrant compass. */
function compassEmblem() {
  return `<svg viewBox="0 0 120 120" role="img" aria-label="Four-quadrant creative compass" xmlns="http://www.w3.org/2000/svg">
    <circle cx="60" cy="60" r="54" fill="none" stroke="#F6DC8E" stroke-width="2" stroke-dasharray="3 5"/>
    <circle cx="60" cy="60" r="42" fill="rgba(255,255,255,.08)" stroke="#F6DC8E" stroke-width="2"/>
    <path d="M60 22 v76 M22 60 h76" stroke="rgba(255,255,255,.75)" stroke-width="2"/>
    <circle cx="44" cy="44" r="7" fill="#F2C14E"/><circle cx="76" cy="44" r="7" fill="#FFFFFF"/>
    <circle cx="44" cy="76" r="7" fill="#AFC0FF"/><circle cx="76" cy="76" r="7" fill="#6FE0C0"/>
    <circle cx="67" cy="51" r="5" fill="#fff" stroke="#F2C14E" stroke-width="2"/>
  </svg>`;
}
/* Plain cat silhouette for the card watermark (no details). */
function catSilhouette() {
  return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><g fill="#fff">
    <path d="M150 182 C196 176 198 124 172 108" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round"/>
    <ellipse cx="100" cy="164" rx="54" ry="40"/>
    <path d="M46 92 Q46 64 54 26 L90 52 Q100 49 110 52 L146 26 Q154 64 154 92 Q154 136 100 138 Q46 136 46 92 Z"/></g></svg>`;
}

/* ---------- Landing scene illustrations ---------- */
function catIn(type, x, y, w) {
  const inner = catAvatar(type, 200, { noBg: true }).replace(/^<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "");
  return `<svg x="${x}" y="${y}" width="${w}" height="${w}" viewBox="0 0 200 200">${inner}</svg>`;
}
function sceneRoom(inner) {
  const ink = "#1d1a33";
  return `<svg viewBox="0 0 600 420" role="img" xmlns="http://www.w3.org/2000/svg">
    <polygon points="40,70 330,10 580,60 560,350 300,410 20,340" fill="#EEF2FA"/>
    <g>
      <rect x="92" y="62" width="200" height="190" fill="#E2E8F4" stroke="#B9C2D6" stroke-width="8"/>
      <rect x="300" y="56" width="214" height="196" fill="#E2E8F4" stroke="#B9C2D6" stroke-width="8"/>
      <g fill="#C9D2E4"><rect x="110" y="150" width="34" height="98"/><rect x="150" y="120" width="26" height="128"/><rect x="182" y="170" width="40" height="78"/><rect x="230" y="135" width="30" height="113"/>
        <rect x="318" y="140" width="38" height="108"/><rect x="362" y="110" width="28" height="138"/><rect x="396" y="160" width="44" height="88"/><rect x="448" y="128" width="30" height="120"/><rect x="484" y="168" width="24" height="80"/></g>
      <circle cx="140" cy="96" r="14" fill="#fff"/>
    </g>
    <ellipse cx="300" cy="372" rx="250" ry="22" fill="#D7DEEC"/>
    ${inner}
  </svg>`;
}
function sceneYou() {
  const ink = "#1d1a33";
  // a cat studying a big profile board (radar chart) on an easel
  const board = `<g transform="translate(300 96)">
      <path d="M40 250 L70 120 M190 250 L160 120 M115 250 L115 200" stroke="#8A6A45" stroke-width="7" stroke-linecap="round"/>
      <rect x="10" y="0" width="210" height="190" rx="10" fill="#fff" stroke="${ink}" stroke-width="3"/>
      <rect x="10" y="0" width="210" height="28" rx="10" fill="#14326B"/><rect x="10" y="18" width="210" height="10" fill="#14326B"/>
      <text x="115" y="19" font-family="Bricolage Grotesque, sans-serif" font-weight="800" font-size="13" fill="#F6DC8E" text-anchor="middle">MY MINDPRINT</text>
      <g transform="translate(78 108)">
        <polygon points="0,-58 58,0 0,58 -58,0" fill="none" stroke="#E5E9F2" stroke-width="2"/>
        <polygon points="0,-29 29,0 0,29 -29,0" fill="none" stroke="#E5E9F2" stroke-width="2"/>
        <polygon points="0,-36 50,0 0,30 -24,0" fill="#1E4FA3" fill-opacity=".18" stroke="#1E4FA3" stroke-width="2.5"/>
        <circle cx="0" cy="-36" r="5" fill="#B8860B"/><circle cx="50" cy="0" r="5" fill="#C2410C"/><circle cx="0" cy="30" r="5" fill="#12957A"/><circle cx="-24" cy="0" r="5" fill="#2F6FDB"/></g>
      <g transform="translate(150 50)"><rect x="0" y="0" width="56" height="9" rx="4" fill="#E5E9F2"/><rect x="0" y="0" width="44" height="9" rx="4" fill="#C2410C"/>
        <rect x="0" y="20" width="56" height="9" rx="4" fill="#E5E9F2"/><rect x="0" y="20" width="32" height="9" rx="4" fill="#12957A"/>
        <rect x="0" y="40" width="56" height="9" rx="4" fill="#E5E9F2"/><rect x="0" y="40" width="28" height="9" rx="4" fill="#2F6FDB"/>
        <rect x="0" y="60" width="56" height="9" rx="4" fill="#E5E9F2"/><rect x="0" y="60" width="22" height="9" rx="4" fill="#B8860B"/>
        <path d="M2 96 l8 -10 l10 6 l12 -16 l14 4" fill="none" stroke="#1E4FA3" stroke-width="2.5" stroke-linecap="round"/></g>
    </g>`;
  const plant = `<g transform="translate(470 290)"><rect x="0" y="40" width="44" height="40" rx="6" fill="#E3B448" stroke="${ink}" stroke-width="2.5"/>
      <path d="M22 40 C10 20 0 10 4 -6 C16 6 22 20 22 40 C24 18 30 4 44 -4 C46 14 36 28 22 40" fill="#3FB598" stroke="${ink}" stroke-width="2.5" stroke-linejoin="round"/></g>`;
  return sceneRoom(board + plant + catIn("mascot", 96, 150, 220));
}
function sceneTeam() {
  const ink = "#1d1a33";
  // four cats around a table with the compass on a whiteboard
  const wb = `<g transform="translate(220 36)"><rect x="0" y="0" width="160" height="120" rx="8" fill="#fff" stroke="${ink}" stroke-width="3"/>
      <g transform="translate(80 60)"><rect x="-44" y="-44" width="44" height="44" fill="#B8860B" opacity=".18"/><rect x="0" y="-44" width="44" height="44" fill="#C2410C" opacity=".18"/>
        <rect x="-44" y="0" width="44" height="44" fill="#2F6FDB" opacity=".18"/><rect x="0" y="0" width="44" height="44" fill="#12957A" opacity=".18"/>
        <path d="M-44 0 h88 M0 -44 v88" stroke="${ink}" stroke-width="2"/>
        <circle cx="-22" cy="-24" r="5" fill="#B8860B"/><circle cx="24" cy="-18" r="5" fill="#C2410C"/><circle cx="-18" cy="22" r="5" fill="#2F6FDB"/><circle cx="20" cy="26" r="5" fill="#12957A"/></g></g>`;
  const table = `<g><path d="M150 316 h300 l-20 24 h-260 z" fill="#9BB3D8" stroke="${ink}" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M180 340 v28 M420 340 v28" stroke="${ink}" stroke-width="6" stroke-linecap="round"/>
      <rect x="250" y="300" width="40" height="16" rx="3" fill="#F2C14E" stroke="${ink}" stroke-width="2"/><rect x="310" y="304" width="30" height="12" rx="3" fill="#fff" stroke="${ink}" stroke-width="2"/></g>`;
  return sceneRoom(wb + catIn("auditor", 30, 176, 150) + catIn("inventor", 150, 150, 150) + catIn("architect", 300, 150, 150) + catIn("operator", 420, 176, 150) + table);
}

function sceneRoad() {
  const ink = "#1d1a33";
  // the mascot with a suitcase, a map with a dotted route and pins
  const map = `<g transform="translate(300 70)">
      <path d="M0 20 L70 0 L140 20 L210 0 L210 190 L140 210 L70 190 L0 210 Z" fill="#fff" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M70 0 V190 M140 20 V210" stroke="#E5E9F2" stroke-width="3"/>
      <path d="M30 160 C60 120 90 150 110 110 S160 60 180 50" fill="none" stroke="#1E4FA3" stroke-width="3" stroke-dasharray="6 6" stroke-linecap="round"/>
      ${[[30,160],[110,110],[180,50]].map(([x,y],i)=>`<g transform="translate(${x} ${y})"><path d="M0 0 C-12 -14 -12 -30 0 -30 C12 -30 12 -14 0 0 Z" fill="${["#2F6FDB","#C2410C","#B8860B"][i]}" stroke="${ink}" stroke-width="2.5"/><circle cx="0" cy="-20" r="4" fill="#fff"/></g>`).join("")}
    </g>`;
  const bag = `<g transform="translate(230 270)"><rect x="0" y="0" width="74" height="70" rx="10" fill="#14326B" stroke="${ink}" stroke-width="3"/>
      <path d="M24 0 v-14 h26 v14" fill="none" stroke="${ink}" stroke-width="4"/>
      <path d="M0 26 h74" stroke="#F2C14E" stroke-width="5"/><circle cx="18" cy="74" r="6" fill="${ink}"/><circle cx="56" cy="74" r="6" fill="${ink}"/>
      <circle cx="54" cy="46" r="9" fill="#F2C14E"/><path d="M50 46 h8" stroke="#14326B" stroke-width="2.5"/></g>`;
  return sceneRoom(map + bag + catIn("mascot", 70, 150, 210));
}
