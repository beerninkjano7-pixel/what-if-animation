// Generates the custom visualisations (SVG -> PNG) used in the deck.
const sharp = require("sharp");

const BLUE = "#2E7BFF", TURQ = "#00D4C8", AMBER = "#FF8F3F", BG = "#070B16";

// Deterministic pseudo-random numbers so every build looks identical.
function rng(seed) { return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646; }

function titleSvg(W = 2667, H = 1500) {
  const r = rng(7);
  const cx = W * 0.72, cy = H * 0.5;
  let lines = "";
  for (let i = 0; i < 34; i++) {
    const t = i / 33;
    const y0 = H * (0.05 + 0.9 * t);
    const amp = 70 + 160 * Math.sin(t * Math.PI);
    const op = (0.12 + 0.55 * Math.sin(t * Math.PI) ** 2).toFixed(2);
    const sw = (1.2 + 2.6 * Math.sin(t * Math.PI) ** 3).toFixed(2);
    lines += `<path d="M ${W * 0.32} ${y0} C ${W * 0.52} ${y0 - amp}, ${cx - 260} ${cy + (y0 - cy) * 0.12}, ${cx} ${cy + (y0 - cy) * 0.08} S ${W * 0.93} ${y0 + amp * 0.6}, ${W + 40} ${y0 + (y0 - cy) * 0.25}" stroke="url(#lg)" stroke-width="${sw}" fill="none" opacity="${op}"/>`;
  }
  let rings = "";
  [150, 240, 340, 460, 600].forEach((rad, i) => {
    rings += `<circle cx="${cx}" cy="${cy}" r="${rad}" fill="none" stroke="${i % 2 ? BLUE : TURQ}" stroke-width="${i === 0 ? 3 : 1.5}" opacity="${0.5 - i * 0.08}" stroke-dasharray="${i % 2 ? "4 14" : "none"}"/>`;
  });
  let dots = "";
  for (let i = 0; i < 140; i++) {
    const a = r() * Math.PI * 2, d = 120 + r() ** 0.7 * 760;
    const x = cx + Math.cos(a) * d * 1.25, y = cy + Math.sin(a) * d * 0.8;
    if (x < W * 0.4 || y < 0 || y > H) continue;
    dots += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(1 + r() * 3.5).toFixed(1)}" fill="${r() > 0.5 ? TURQ : "#9CC3FF"}" opacity="${(0.25 + r() * 0.6).toFixed(2)}"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <radialGradient id="bg" cx="72%" cy="50%" r="70%"><stop offset="0" stop-color="#11285A"/><stop offset="0.45" stop-color="#0A1430"/><stop offset="1" stop-color="${BG}"/></radialGradient>
    <linearGradient id="lg" x1="0" x2="1"><stop offset="0" stop-color="${BLUE}" stop-opacity="0"/><stop offset="0.45" stop-color="${BLUE}"/><stop offset="1" stop-color="${TURQ}"/></linearGradient>
    <radialGradient id="core"><stop offset="0" stop-color="#FFFFFF"/><stop offset="0.18" stop-color="#B8FFF8"/><stop offset="0.45" stop-color="${TURQ}" stop-opacity="0.55"/><stop offset="1" stop-color="${BLUE}" stop-opacity="0"/></radialGradient>
    <filter id="blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <g filter="url(#blur)" opacity="0.7">${lines}</g>
  <g>${lines}</g>
  ${rings}
  ${dots}
  <circle cx="${cx}" cy="${cy}" r="330" fill="url(#core)"/>
  <circle cx="${cx}" cy="${cy}" r="46" fill="#FFFFFF"/>
</svg>`;
}

// Energy-flow (Sankey) diagram: 100 % in, 80 % useful, 20 % loss. 1800 x 900 px.
function sankeySvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1800" height="900" viewBox="0 0 1800 900">
  <defs>
    <linearGradient id="gin" x1="0" x2="1"><stop offset="0" stop-color="#1D4FB8"/><stop offset="1" stop-color="${BLUE}"/></linearGradient>
    <linearGradient id="gn" x1="520" x2="1780" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${BLUE}"/><stop offset="0.45" stop-color="${TURQ}"/><stop offset="1" stop-color="${TURQ}"/></linearGradient>
    <linearGradient id="gl" x1="520" y1="570" x2="860" y2="880" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${BLUE}"/><stop offset="0.55" stop-color="${AMBER}"/><stop offset="1" stop-color="${AMBER}"/></linearGradient>
    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="18"/></filter>
  </defs>
  <g filter="url(#glow)" opacity="0.45">
    <rect x="0" y="120" width="525" height="500" fill="url(#gin)"/>
    <rect x="520" y="120" width="1120" height="400" fill="url(#gn)"/>
  </g>
  <rect x="0" y="120" width="525" height="500" rx="0" fill="url(#gin)"/>
  <rect x="520" y="120" width="1122" height="400" fill="url(#gn)"/>
  <path d="M 1640 70 L 1790 320 L 1640 570 Z" fill="${TURQ}"/>
  <path d="M 519 570 C 760 570, 850 600, 850 770" stroke="url(#gl)" stroke-width="100" fill="none"/>
  <path d="M 760 768 L 940 768 L 850 890 Z" fill="${AMBER}"/>
  <g stroke="${AMBER}" stroke-width="6" fill="none" stroke-linecap="round" opacity="0.8">
    <path d="M 1000 640 q 18 -22 0 -44 q -18 -22 0 -44"/>
    <path d="M 1050 650 q 18 -22 0 -44 q -18 -22 0 -44"/>
    <path d="M 1100 640 q 18 -22 0 -44 q -18 -22 0 -44"/>
  </g>
</svg>`;
}

// Electric motor illustration. 1600 x 900 px.
function motorSvg() {
  let fins = "";
  for (let i = 0; i < 7; i++) fins += `<rect x="${560 + i * 70}" y="245" width="34" height="410" rx="10" fill="#1A2744" stroke="#2C3E66" stroke-width="3"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900">
  <defs>
    <linearGradient id="body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22345C"/><stop offset="1" stop-color="#0F1A33"/></linearGradient>
    <linearGradient id="ein" x1="0" x2="1"><stop offset="0" stop-color="${BLUE}" stop-opacity="0.15"/><stop offset="1" stop-color="${BLUE}"/></linearGradient>
    <linearGradient id="heat" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${AMBER}"/><stop offset="1" stop-color="${AMBER}" stop-opacity="0"/></linearGradient>
    <filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>
  </defs>
  <!-- electrical input -->
  <rect x="40" y="400" width="420" height="100" fill="url(#ein)"/>
  <path d="M 455 360 L 545 450 L 455 540 Z" fill="${BLUE}"/>
  <path d="M 250 330 L 205 455 L 255 455 L 225 570 L 320 420 L 268 420 L 300 330 Z" fill="#FFFFFF" opacity="0.95"/>
  <!-- motor body -->
  <rect x="520" y="215" width="560" height="470" rx="60" fill="url(#body)" stroke="#3A5288" stroke-width="5"/>
  ${fins}
  <rect x="1080" y="330" width="60" height="240" rx="14" fill="#2C3E66"/>
  <!-- shaft -->
  <rect x="1140" y="425" width="250" height="50" rx="12" fill="#C9D6F2"/>
  <!-- rotation arrow -->
  <g filter="url(#glow)" opacity="0.6"><path d="M 1300 300 A 160 160 0 1 1 1180 340" stroke="${TURQ}" stroke-width="36" fill="none"/></g>
  <path d="M 1300 300 A 160 160 0 1 1 1180 340" stroke="${TURQ}" stroke-width="30" fill="none" stroke-linecap="round"/>
  <path d="M 1342 268 L 1265 350 L 1250 262 Z" fill="${TURQ}"/>
  <!-- heat -->
  <g stroke="url(#heat)" stroke-width="12" fill="none" stroke-linecap="round">
    <path d="M 650 190 q 30 -35 0 -70 q -30 -35 0 -70"/>
    <path d="M 800 190 q 30 -35 0 -70 q -30 -35 0 -70"/>
    <path d="M 950 190 q 30 -35 0 -70 q -30 -35 0 -70"/>
  </g>
  <!-- sound -->
  <g stroke="${AMBER}" stroke-width="9" fill="none" stroke-linecap="round" opacity="0.85">
    <path d="M 900 720 a 50 50 0 0 1 0 70" transform="rotate(90 900 755)"/>
    <path d="M 870 745 a 90 90 0 0 0 120 0"/>
    <path d="M 840 775 a 130 130 0 0 0 180 0"/>
    <path d="M 810 805 a 170 170 0 0 0 240 0"/>
  </g>
</svg>`;
}

// Small glow orb for the closing slide. 1000 x 1000 px.
function orbSvg() {
  let rings = "";
  [120, 200, 290, 390, 480].forEach((rad, i) => {
    rings += `<circle cx="500" cy="500" r="${rad}" fill="none" stroke="${i % 2 ? BLUE : TURQ}" stroke-width="${i === 0 ? 3 : 2}" opacity="${0.55 - i * 0.09}" stroke-dasharray="${i % 2 ? "4 14" : "none"}"/>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1000" viewBox="0 0 1000 1000">
  <defs><radialGradient id="c"><stop offset="0" stop-color="#FFFFFF"/><stop offset="0.15" stop-color="#B8FFF8"/><stop offset="0.45" stop-color="${TURQ}" stop-opacity="0.5"/><stop offset="1" stop-color="${BLUE}" stop-opacity="0"/></radialGradient></defs>
  ${rings}<circle cx="500" cy="500" r="300" fill="url(#c)"/><circle cx="500" cy="500" r="30" fill="#FFFFFF"/>
</svg>`;
}

async function png(svg) { return (await sharp(Buffer.from(svg)).png().toBuffer()).toString("base64"); }

async function buildAssets() {
  return {
    title: "image/png;base64," + (await png(titleSvg())),
    sankey: "image/png;base64," + (await png(sankeySvg())),
    motor: "image/png;base64," + (await png(motorSvg())),
    orb: "image/png;base64," + (await png(orbSvg())),
  };
}

module.exports = { buildAssets };
