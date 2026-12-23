// Drawings for the wedding cake case, as SVG strings. All text here is fixed.
{
// One tier: sponge, shaded right side, lit left edge, icing drips along the top.
function tier(cx, top, w, h, fill) {
  const x = cx - w / 2, n = Math.max(3, Math.round(w / 24)), s = w / n;
  let drip = `M${x} ${top + 5}q0-5 5-5h${w - 10}q5 0 5 5v5`;
  for (let i = n; i > 0; i--) drip += `q${-s / 2} ${i % 2 ? 17 : 9} ${-s} 0`;
  const pearls = Array.from({ length: n * 2 }, (_, i) => `<circle cx="${x + (i + .5) * s / 2}" cy="${top + h - 3}" r="3.2" fill="#fff"/>`).join("");
  return `<rect x="${x}" y="${top}" width="${w}" height="${h}" rx="5" fill="${fill}"/>
  <path d="M${x + w * .72} ${top}h${w * .28 - 5}q5 0 5 5v${h - 10}q0 5-5 5h${-w * .28 + 5}z" fill="#d98a92" opacity=".45"/>
  <rect x="${x + 5}" y="${top + 9}" width="5" height="${h - 16}" rx="2.5" fill="#fff" opacity=".7"/>
  <path d="${drip}z" fill="#fffaf0"/>${pearls}`;
}
const C = "#ffe3cf", P = "#f9c9c4";
const pin = (x, y, n) => `<circle cx="${x}" cy="${y}" r="16" fill="#fff1d3" stroke="#6d1031" stroke-width="3"/><text x="${x}" y="${y + 6}" text-anchor="middle" font-family="Karla,sans-serif" font-weight="700" font-size="18" fill="#6d1031">${n}</text>`;
const splat = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-50 6q-12-14 8-16 6-16 28-9 16-14 32 0 26-6 28 9 20 6 4 16-50 14-100 0z" fill="#fffaf0"/><circle cx="${x + 62 * s}" cy="${y + 6}" r="${5 * s}" fill="#fffaf0"/>`;

const scene = `<svg viewBox="0 0 900 580" preserveAspectRatio="xMidYMax slice" role="img" aria-label="A hotel ballroom. Three tiers of a wedding cake stand on a table. The fourth is squashed flat and the top three lie on the carpet.">
<defs><linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8c173d"/><stop offset="1" stop-color="#c13a5e"/></linearGradient>
<linearGradient id="win" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f8cdb4"/><stop offset="1" stop-color="#fff1d3"/></linearGradient></defs>
<rect width="900" height="580" fill="url(#wall)"/>
${[70, 250].map(x => `<path d="M${x} 400V150q0-62 62-62t62 62v250z" fill="url(#win)"/><path d="M${x + 62} 88v312M${x} 200h124M${x} 300h124" stroke="#a62b50" stroke-width="5"/><path d="M${x - 24} 72h60q0 200-60 330zM${x + 148} 72h-60q0 200 60 330z" fill="#6d1031"/><path d="M${x - 24} 72h22q4 190-22 330z" fill="#8c173d"/>`).join("")}
<path d="M0 52q112 74 225 0t225 0 225 0 225 0" fill="none" stroke="#fff1d3" stroke-width="3"/>
${Array.from({ length: 18 }, (_, i) => { const x = 25 + i * 50, t = (x % 225) / 225, y = 52 + 148 * t * (1 - t); return `<path d="M${x - 13} ${y}h26l-13 28z" fill="${["#fff1d3", "#f6bdb9", "#3e9d8c"][i % 3]}"/>`; }).join("")}
<g transform="translate(770 130)"><rect x="-26" y="0" width="52" height="116" rx="26" fill="#fff1d3"/><rect x="-5" y="16" width="10" height="70" rx="5" fill="#e6c9a8"/><rect x="-5" y="52" width="10" height="36" rx="5" fill="#a51d49"/><circle cy="92" r="11" fill="#a51d49"/><text y="142" text-anchor="middle" font-family="Karla,sans-serif" font-weight="700" font-size="20" fill="#fff1d3">19°C</text></g>
<rect y="400" width="900" height="180" fill="#6d1031"/><path d="M0 400h900v10H0z" fill="#fff1d3"/>
<path d="M0 470h900M0 530h900" stroke="#7f1a3d" stroke-width="14" stroke-dasharray="26 40"/>
<ellipse cx="590" cy="536" rx="238" ry="20" fill="#4a0820"/>
<path d="M378 402h384l22 130q-22 14-44 0t-44 0-44 0-44 0-44 0-44 0-44 0-44 0-54 0z" fill="#fff1d3"/>
<path d="M660 402h102l22 130q-22 14-44 0t-44 0z" fill="#e8c9b2"/><path d="M430 412l-10 118M520 412l-4 118M610 412l4 118M700 412l10 118" stroke="#e0bfa6" stroke-width="4"/>
<ellipse cx="570" cy="402" rx="194" ry="13" fill="#fffaf0"/>
${tier(570, 354, 300, 46, C)}${tier(570, 308, 260, 46, P)}${tier(570, 264, 220, 44, C)}
<g class="mess">${splat(330, 520, 1.5)}${splat(200, 536, 1)}${splat(130, 520, .7)}${splat(430, 548, .6)}<path d="M462 266q14 18 26 2t24 4 22-2 22 4 24-4 22 2 24-2 22 2 22-6z" fill="#fffaf0"/></g>
<g class="part t4" style="--fall:f4">${tier(570, 222, 180, 42, P)}</g>
<g class="sticks">${[500, 545, 590, 635].map(x => `<rect x="${x}" y="224" width="8" height="40" rx="4" fill="#d9963f" stroke="#7b4712" stroke-width="2"/>`).join("")}</g>
<g class="part t5" style="--fall:f5">${tier(570, 182, 142, 40, C)}</g>
<g class="part t6" style="--fall:f6">${tier(570, 146, 106, 36, P)}</g>
<g class="part t7" style="--fall:f7">${tier(570, 114, 72, 32, C)}
<path d="M548 114l5-28h14l5 28z" fill="#fff"/><circle cx="560" cy="79" r="8" fill="#a86b45"/><rect x="574" y="86" width="16" height="28" rx="4" fill="#36101d"/><circle cx="582" cy="79" r="8" fill="#f0b48d"/></g>
<g class="mess">${pin(718, 330, 1)}${pin(690, 254, 2)}${pin(826, 190, 3)}</g>
</svg>`;

const bust = (label, skin, body, back = "", front = "") => `<svg viewBox="0 0 240 200" role="img" aria-label="${label}">${back}
<path d="M34 200q4-58 58-64h56q54 6 58 64z" fill="${body}"/><path d="M150 136q52 6 56 64h-42z" fill="#000" opacity=".14"/>
<rect x="104" y="112" width="32" height="38" rx="14" fill="${skin}"/><path d="M104 128q16 16 32 0v8q-16 14-32 0z" fill="#000" opacity=".16"/>
<ellipse cx="120" cy="88" rx="36" ry="42" fill="${skin}"/>${front}</svg>`;
const eyes = (dy = 0) => `<circle cx="106" cy="${88 + dy}" r="4" fill="#36101d"/><circle cx="134" cy="${88 + dy}" r="4" fill="#36101d"/>`;
const line = (d, w = 4, c = "#36101d") => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;

const portraits = {
  odile: bust("Odile, stern, in a tall chef's hat", "#eeb796", "#fffaf0", "",
    `<path d="M84 62q-26-14-12-34 8-16 28-10 20-18 40 0 22-6 28 10 12 20-12 34z" fill="#fffaf0"/><path d="M84 54h72v18H84z" fill="#f0dcc4"/>${eyes(4)}${line("M97 81l14 5M143 81l-14 5")}${line("M108 113q12-8 24 0")}<path d="M116 94l-4 9h9" fill="none" stroke="#b97353" stroke-width="3"/><path d="M92 142l28 18 28-18-8 34-20-14-20 14z" fill="#a51d49"/><circle cx="120" cy="188" r="4" fill="#6d1031"/>`),
  rupert: bust("Rupert, grinning too widely, with icing on his cuff", "#f5c7a5", "#36101d", "",
    `<path d="M82 78q-4-44 40-42 42-2 36 40-14-22-38-20-26 0-38 22z" fill="#c9802f"/>${eyes()}${line("M98 78q8-6 16-2M126 76q8-6 16 0")}<path d="M100 104q20 20 40 0z" fill="#fff" stroke="#36101d" stroke-width="3"/><path d="M104 138l16 20 16-20 8 62h-48z" fill="#fff"/><path d="M116 156h8l5 40h-18z" fill="#0c6b60"/><circle cx="166" cy="164" r="9" fill="#f6bdb9"/><circle cx="166" cy="164" r="4" fill="#a51d49"/><rect x="42" y="168" width="34" height="18" rx="4" fill="#fff" transform="rotate(-24 59 177)"/><path d="M44 172q8-14 18-6 14-4 10 8-12 10-28-2z" fill="#f9a8b0"/><ellipse cx="72" cy="158" rx="13" ry="11" fill="#f5c7a5"/>`),
  nell: bust("Nell, one eyebrow raised, in a bow tie", "#8d5535", "#fff1d3",
    `<circle cx="120" cy="32" r="20" fill="#2a1218"/>`,
    `<path d="M82 88q-4-48 38-48t38 48q-8-28-38-30-30 2-38 30z" fill="#2a1218"/>${eyes()}${line("M98 79h15M126 74q9-6 17 0")}${line("M110 111h18")}<path d="M34 200q4-58 58-64l20 64zM206 200q-4-58-58-64l-20 64z" fill="#0a4f47"/><path d="M120 148l-20-10v22zM120 148l20-10v22z" fill="#a51d49"/><circle cx="120" cy="148" r="5" fill="#6d1031"/>`),
  gus: bust("Gus, mild and moustached, in front of his tuba", "#dba17c", "#2f5d8a",
    `<path d="M176 200V84h22v116z" fill="#c98a24"/><ellipse cx="184" cy="52" rx="52" ry="34" fill="#e9b23f"/><ellipse cx="184" cy="48" rx="40" ry="23" fill="#8a5712"/>${line("M212 118q26 30 0 66", 12, "#e9b23f")}`,
    `<path d="M84 74q2-34 36-34t36 34q-10-12-36-12t-36 12z" fill="#8b8078"/>${eyes()}${line("M97 78q8-5 15-1M128 77q8-4 15 1")}<path d="M94 108q12-14 26-5 14-9 26 5-14 6-26-1-12 7-26 1z" fill="#8b8078"/><path d="M98 138l22 16 22-16v16l-22 10-22-10z" fill="#fffaf0"/><circle cx="120" cy="176" r="4" fill="#e9b23f"/><circle cx="120" cy="192" r="4" fill="#e9b23f"/>`),
};
globalThis.ART = { scene, portraits };
}
