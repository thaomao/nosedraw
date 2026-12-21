// Nose Draw — "How to play" card behind the "?" button (mouse only).
// Four groups, matching the game modes:
//   Core mechanics   — explained in the tutorial, every mode
//   Hidden mechanics — discovered while playing; until then just a "?" (Collab + Free)
//   Gimmicks         — little surprises; until found just a "?" (every mode; Competitive only 😉)
//   Experimental     — Free mode only, always explained (hot strokes, 67, middle finger, texture brush, body FX)
// Nothing is remembered: every time the page opens, all hidden mechanics and gimmicks are covered again.
// The first time a hidden mechanic or gimmick happens, a "New secret unlocked!" note pops up and the card explains it.
// The mode switch on the card (Competitive · Collab · Free) switches the lab to exactly that mode's functions.
// Hover (mouse) or keyboard focus on a mechanic shows a short looping animation of the move. The card is mouse only.
//
// Real GIFs: record a clip, put it in static/help/ and add its path to GIFS below, e.g. draw: "static/help/draw.gif".
// Names: draw width eat clear color submit save · wiggle blow · kiss smile wink · hot died67 middle texture snot tears scarf octopus
// It then replaces the drawn animation for that mechanic.

export const GIFS = {
  // draw: "static/help/draw.gif",
};

const STORE = "nd-secrets-v1";
let sfx = null;                 // handed in by lab.js (same sound engine, see initHelp)
let onMode = null;
export function initHelp(o) {
  sfx = o.sfx; onMode = o.onMode;
  document.querySelectorAll("#help .modes button").forEach((b) => b.addEventListener("click", (e) => {
    e.currentTarget.blur(); setMode(b.dataset.mode);
  }));
  renderHelp();
}
export function setMode(m) {
  if (!MODES[m]) return;
  mode = m;
  onMode?.(m, MODES[m]);
  renderHelp();
}

/* ---------- small white icons for the black circles (24×24, stroked) ---------- */
const ICON = {
  draw: '<ellipse cx="12" cy="15" rx="5.5" ry="4"/><path d="M3.5 7.5c2.5-2.6 5-2.6 7 0s5 2.6 7.5 0"/>',
  width: '<path d="M4 6h16" stroke-width="1.2"/><path d="M4 11.5h16" stroke-width="2.6"/><path d="M4 18h16" stroke-width="4.6"/>',
  color: '<path d="M12 3c3.6 4.6 6 7.7 6 10.6a6 6 0 0 1-12 0C6 10.7 8.4 7.6 12 3z"/>',
  eat: '<path d="M20 12.5A8 8 0 1 1 11.5 4a3 3 0 0 0 4 4 3 3 0 0 0 4.5 4.5z"/><circle cx="9" cy="11" r=".6"/><circle cx="12" cy="15" r=".6"/><circle cx="8" cy="15.5" r=".6"/>',
  clear: '<path d="M2.5 12s3.6-6 9.5-6 9.5 6 9.5 6-3.6 6-9.5 6-9.5-6-9.5-6z"/><circle cx="12" cy="12" r="2.5"/><path d="M4 20 20 4"/>',
  submit: '<path d="M7 11v9H4v-9h3zm0 0 3.6-7c1.6 0 2.7 1.1 2.4 2.7L12.6 10h5.6a2 2 0 0 1 2 2.4l-1.2 5.9a2 2 0 0 1-2 1.7H7"/>',
  blow: '<path d="M3 9h10.5a2.8 2.8 0 1 0-2.8-2.8M3 15h14a2.8 2.8 0 1 1-2.8 2.8M3 12h7"/>',
  save: '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>',
};

/* ---------- looping animations of each move (viewBox 160×110) ----------
   Literal on purpose: the nose leads the line, the mouth eats the line, the hands cover the eyes.
   The face is see-through so the move itself stays in front. Hands are emoji — everyone knows them. */
const T = 3;                                   // seconds per loop
// a face whose NOSE TIP sits at (0,0) — it rides along a path, so the line comes out of the nose
const noseFace = (o = 0.42, mouth = '<ellipse cx="0" cy="10" rx="5" ry="4" class="ink a-mouth"/>') => `
  <g opacity="${o}"><circle cx="0" cy="-5" r="23" class="sk"/><circle cx="-8" cy="-12" r="2.4" class="ink"/><circle cx="8" cy="-12" r="2.4" class="ink"/>
  <path d="M0 -9q-3 5 0 9" class="ln thin"/>${mouth}</g>
  <circle r="4.5" class="nosepen"/>`;
// a face whose MOUTH sits at (0,0) — for eating along the line
const mouthFace = (o = 0.42) => `
  <g opacity="${o}"><circle cx="0" cy="-14" r="23" class="sk"/><circle cx="-8" cy="-21" r="2.4" class="ink"/><circle cx="8" cy="-21" r="2.4" class="ink"/>
  <path d="M0 -18q-3 5 0 9" class="ln thin"/></g>
  <ellipse cx="0" cy="0" rx="7" ry="6" class="ink a-chomp"/>`;
// the line is drawn exactly as fast as the face moves along it (same path, same timing)
// (dash gap 1.05, not 1: otherwise a zero-length dash shows up as a round dot at the end of a not-yet-drawn line)
const along = (d, body, { from = 0.15, to = 0.75, dur = T, cls = "ln pen", style = "", eat = false, line = true } = {}) => `${!line ? "" : `
  <path d="${d}" class="${cls}" style="${style}" pathLength="1" stroke-dasharray="1 1.05" stroke-dashoffset="${eat ? 0 : 1}">
    <animate attributeName="stroke-dashoffset" values="${eat ? "0;0;-1.06;-1.06" : "1;1;0;0"}" keyTimes="0;${from};${to};1" dur="${dur}s" repeatCount="indefinite"/></path>`}
  <g class="mover"><animateMotion path="${d}" keyPoints="0;0;1;1" keyTimes="0;${from};${to};1" calcMode="linear" dur="${dur}s" repeatCount="indefinite"/>${body}</g>`;
const seg = (d, w, a, b, color) => `<path d="${d}" class="ln pen" style="stroke-width:${w}px${color ? `;stroke:${color}` : ""}" pathLength="1" stroke-dasharray="1 1.05" stroke-dashoffset="1">
  <animate attributeName="stroke-dashoffset" values="1;1;0;0" keyTimes="0;${a};${b};1" dur="${T}s" repeatCount="indefinite"/></path>`;
const spark = (x, y, s = 1) => `<path d="M${x} ${y - 6 * s}l${1.6 * s} ${4.4 * s} ${4.4 * s} ${1.6 * s}-${4.4 * s} ${1.6 * s}-${1.6 * s} ${4.4 * s}-${1.6 * s}-${4.4 * s}-${4.4 * s}-${1.6 * s} ${4.4 * s}-${1.6 * s}z"/>`;
// cartoon finger: dark outline under a skin-colored stroke
const finger = (d, w = 9) => `<path d="${d}" fill="none" stroke="#18181b" stroke-width="${w + 3.5}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#f2c9a8" stroke-width="${w}" stroke-linecap="round"/>`;
// "L" hand: index finger along one edge, thumb along the other, the rest curled into a fist
const lHand = (x, y, sx, sy) => `<g transform="translate(${x} ${y}) scale(${sx} ${sy})">
  ${finger("M2 -1H26", 10)}${finger("M-1 2V18", 10)}
  <rect x="-20" y="-20" width="22" height="22" rx="8" fill="#f2c9a8" stroke="#18181b" stroke-width="2.5"/>
  <path d="M-19 -9h9M-19 -3h9M-16 -15h7" class="ln thin"/></g>`;
const pixelHand = ["..#..", "..#..", "..#..", ".###.", "#####", "#####", ".###."];

const ANIM = {
  draw: along("M22 74C46 30 84 96 138 44", noseFace()),
  width: `${seg("M20 70Q40 46 60 60", 3, 0.15, 0.35)}${seg("M60 60Q80 74 100 56", 12, 0.35, 0.55)}${seg("M100 56Q120 40 140 50", 3, 0.55, 0.75)}
    ${along("M20 70Q40 46 60 60Q80 74 100 56Q120 40 140 50", noseFace(0.42, '<ellipse cx="0" cy="10" rx="5" ry="4" class="ink a-mouthwide"/>'), { line: false })}`,
  color: `
    <circle cx="124" cy="60" r="28" class="room"/>
    <text x="60" y="72" class="emo hand">👉</text>
    <circle cx="100" cy="60" r="9" class="pick"/>
    <circle cx="100" cy="60" r="14" class="ln ring a-ring" pathLength="1"/>
    <path d="M95 60l4 4 7-8" class="ln white a-check"/>
    <rect x="12" y="12" width="20" height="20" rx="6" class="a-swatch"/><text x="38" y="27" class="cap left">pen</text>`,
  eat: along("M18 62C46 30 84 92 142 50", mouthFace(), { cls: "ln eatline", eat: true, from: 0.12, to: 0.82 }),   // the line disappears right where the mouth is
  clear: `
    <path d="M16 30c12-10 24 6 14 14s-14 20 2 24M128 20l8 14 14 2-10 9 3 14-15-7M120 92c8-8 18-8 26 0" class="ln pen a-gone"/>
    <g opacity=".5"><circle cx="80" cy="54" r="28" class="sk"/><circle cx="70" cy="46" r="3" class="ink"/><circle cx="90" cy="46" r="3" class="ink"/>
      <path d="M80 50q-4 7 0 10" class="ln thin"/><path d="M71 68q9 6 18 0" class="ln"/></g>
    <rect width="160" height="110" class="a-dark"/>
    <g class="a-hands"><text x="69" y="58" class="emo hand-s">🤚</text><text x="92" y="58" class="emo hand-s">✋</text></g>
    <g class="a-spark">${spark(28, 26)}${spark(134, 84)}${spark(130, 22, 0.7)}</g>`,
  submit: `
    <text x="44" y="78" class="emo a-thumb">👍</text><text x="92" y="78" class="emo a-thumb d2">👍</text>
    <g class="a-confetti"><rect x="30" y="8" width="6" height="10" fill="#ff5a36"/><rect x="70" y="4" width="6" height="10" fill="#2e6bff"/><rect x="104" y="10" width="6" height="10" fill="#16b364"/><rect x="132" y="6" width="6" height="10" fill="#ffb800"/><rect x="52" y="0" width="6" height="10" fill="#b04bff"/></g>`,
  blow: `
    <g opacity=".45"><circle cx="38" cy="54" r="28" class="sk"/><circle cx="29" cy="46" r="3" class="ink"/><circle cx="47" cy="46" r="3" class="ink"/><path d="M38 50q-4 7 0 10" class="ln thin"/></g>
    <circle cx="38" cy="70" r="4.5" class="ink"/>
    <g class="a-wind"><path d="M48 66q10-4 20 0" class="ln thin"/><path d="M48 72q14 0 26 4" class="ln thin"/><path d="M48 60q8-6 16-6" class="ln thin"/></g>
    <path d="M78 74c6-16 16-16 18-2s12 12 16-4" class="ln pen a-drift"/>`,
  save: `
    <path d="M60 78V54l20-15 20 15v24zM74 78V64h12v14" class="ln"/>
    <rect x="40" y="26" width="80" height="64" rx="4" class="frame a-frame"/>
    <g class="a-cornerL">${lHand(40, 26, 1, 1)}</g><g class="a-cornerR">${lHand(120, 90, -1, -1)}</g>
    <g class="a-spark late">${spark(132, 20)}${spark(28, 96, 0.8)}</g>`,
  wink: `
    <g class="a-hat"><path d="M66 30 80 2l14 28z" fill="#ff5a36"/><path d="M70 22l20-4M74 13l13-2" class="ln white thin"/><circle cx="80" cy="3" r="4" fill="#ffb800"/></g>
    <circle cx="80" cy="55" r="30" class="sk"/>
    <circle cx="70" cy="48" r="2.8" class="ink"/><ellipse cx="90" cy="48" rx="3.2" ry="2.8" class="ink a-wink"/>
    <path d="M80 50q-4 8 0 10" class="ln thin"/><path d="M68 66q12 10 24 0" class="ln"/>`,
  smile: `<defs><linearGradient id="hp-rb" gradientUnits="userSpaceOnUse" x1="20" x2="140"><stop offset="0" stop-color="#ff3b3b"/><stop offset=".25" stop-color="#ffb800"/><stop offset=".5" stop-color="#16b364"/><stop offset=".75" stop-color="#2e6bff"/><stop offset="1" stop-color="#b04bff"/></linearGradient></defs>
    ${along("M22 74C46 30 84 96 138 44", noseFace(0.6, '<path d="M-10 6q10 12 20 0z" class="teeth"/><path d="M-8 7.5h16" class="ln thin"/>'), { cls: "ln rb", style: "stroke:url(#hp-rb)" })}
    <g class="a-spark">${spark(118, 24)}${spark(60, 96, 0.7)}</g>`,
  kiss: `
    ${along("M8 92C30 64 52 74 74 56", noseFace(0.35, ""), { from: 0.1, to: 0.62 })}
    ${along("M152 18C130 44 108 38 86 54", noseFace(0.35, ""), { from: 0.1, to: 0.62, cls: "ln p2" })}
    <g class="a-love"><path d="M80 44c-6-8-18-2-10 8l10 9 10-9c8-10-4-16-10-8z" fill="#ff4d8d"/><path d="M58 26c-3-4-9-1-5 4l5 4 5-4c4-5-2-8-5-4zM104 24c-3-4-9-1-5 4l5 4 5-4c4-5-2-8-5-4z" fill="#ff5a36"/></g>`,
  wiggle: `
    <g class="a-boil"><path d="M46 58c10-22 26-22 34 0s24 22 34 0" class="ln pen v1"/><path d="M46 56c11-20 25-24 34 2s25 20 34-2" class="ln pen v2"/><path d="M47 60c9-24 27-20 33-2s23 24 33-2" class="ln pen v3"/></g>
    <text x="20" y="96" class="emo hand a-jiggle">🖐️</text><text x="140" y="96" class="emo hand a-jiggle d2">🖐️</text>`,
  middle: `
    <g class="a-pixels">${pixelHand.flatMap((row, r) => [...row].map((c, k) => c === "#" ? `<rect x="${57 + k * 9.5}" y="${12 + r * 10.5}" width="9.5" height="10.5" fill="${["#e8b796", "#d9a07e", "#f2c9a8", "#c98d6a"][(r * 3 + k * 5) % 4]}"/>` : "")).join("")}</g>
    <text x="80" y="104" class="cap">pixelated 🙈</text>`,
  died67: `
    <text x="40" y="78" class="emo hand a-scaleL">🫴</text><text x="120" y="78" class="emo hand a-scaleR">🫴</text>
    <text x="80" y="30" class="cap big">6 · 7</text>
    <g class="a-died"><rect width="160" height="110" fill="#000"/><text x="80" y="62" class="died">YOU DIED</text></g>`,
  hot: `<defs><linearGradient id="hp-fire" gradientUnits="userSpaceOnUse" x1="20" x2="140"><stop offset="0" stop-color="#b3190f"/><stop offset=".4" stop-color="#ff4a12"/><stop offset=".75" stop-color="#ffa21f"/><stop offset="1" stop-color="#fff1a8"/></linearGradient></defs>
    <path d="M18 84C40 20 70 104 96 40s38 30 48 0" class="ln" stroke-width="6" pathLength="1" stroke-dasharray="1 1.05" stroke-dashoffset="1">
      <animate attributeName="stroke-dashoffset" values="1;1;0;0" keyTimes="0;.1;.32;1" dur="${T}s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0;0;0;1;1" keyTimes="0;.1;.35;.85;1" dur="${T}s" repeatCount="indefinite"/></path>
    <g>${along("M18 84C40 20 70 104 96 40s38 30 48 0", `<g class="speed"><path d="M-30 -4h-14M-28 4h-18" class="ln thin"/></g>${noseFace(0.35, "")}`, { from: 0.1, to: 0.32, cls: "ln fire", style: "stroke:url(#hp-fire)" })}
      <animate attributeName="opacity" values="1;1;1;0;0" keyTimes="0;.1;.35;.85;1" dur="${T}s" repeatCount="indefinite"/></g>`,
  snot: `
    <g opacity=".42"><circle cx="80" cy="34" r="26" class="sk"/><circle cx="71" cy="27" r="2.4" class="ink"/><circle cx="89" cy="27" r="2.4" class="ink"/><path d="M80 30q-3 6 0 10" class="ln thin"/><path d="M73 50q7 4 14 0" class="ln thin"/></g>
    <circle cx="84" cy="42" r="2.2" class="ink"/>
    ${along("M84 43C87 54 94 62 102 70", '<text x="0" y="30" class="emo hand-s">☝️</text>', { cls: "ln snot", from: 0.12, to: 0.7 })}`,
  tears: `
    <g opacity=".42"><circle cx="80" cy="34" r="26" class="sk"/><circle cx="71" cy="27" r="2.4" class="ink"/><circle cx="89" cy="27" r="2.4" class="ink"/><path d="M80 30q-3 6 0 10" class="ln thin"/><path d="M72 51q8-5 16 0" class="ln thin"/></g>
    ${along("M70 33c-6 7 6 11 0 17s6 11 0 17", '<text x="0" y="30" class="emo hand-s">☝️</text>', { cls: "ln tear", from: 0.12, to: 0.7 })}`,
  scarf: `
    <g opacity=".42"><circle cx="58" cy="34" r="26" class="sk"/><circle cx="49" cy="26" r="2.4" class="ink"/><circle cx="67" cy="26" r="2.4" class="ink"/><path d="M58 29q-3 6 0 10" class="ln thin"/></g>
    <ellipse cx="58" cy="48" rx="7" ry="6" class="ink"/>
    ${seg("M58 50Q70 62 82 64", 10, 0.12, 0.27, "#ff3b6b")}${seg("M82 64Q96 66 106 74", 10, 0.27, 0.42, "#ffb800")}${seg("M106 74Q116 82 126 84", 10, 0.42, 0.57, "#3ddc84")}${seg("M126 84Q138 86 148 96", 10, 0.57, 0.72, "#2ec5ff")}
    ${along("M58 50Q70 62 82 64Q96 66 106 74Q116 82 126 84Q138 86 148 96", '<text x="6" y="12" class="emo hand-s">🤏</text>', { line: false, from: 0.12, to: 0.72 })}`,
  octopus: `
    <g opacity=".5"><circle cx="80" cy="38" r="25" class="sk"/><circle cx="71" cy="31" r="2.4" class="ink"/><circle cx="89" cy="31" r="2.4" class="ink"/><path d="M80 34q-3 6 0 10" class="ln thin"/></g>
    <circle cx="66" cy="46" r="7" class="cheek a-puff"/><circle cx="94" cy="46" r="7" class="cheek a-puff"/>
    <circle cx="80" cy="53" r="3.5" class="ink"/>
    <text x="50" y="50" class="emo hand-s">🤚</text><text x="110" y="50" class="emo hand-s">✋</text>
    ${[[-34, 46, 0], [-12, 52, 0.2], [14, 50, 0.4], [36, 44, 0.6], [2, 54, 0.8]].map(([dx, dy, d]) => `<circle cx="80" cy="56" r="5" class="drop" style="--dx:${dx}px;--dy:${dy}px;animation-delay:${d}s"/>`).join("")}
    <g class="a-splats"><circle cx="46" cy="100" r="7" class="drop"/><circle cx="68" cy="106" r="6" class="drop"/><circle cx="94" cy="104" r="7" class="drop"/><circle cx="116" cy="98" r="6" class="drop"/></g>`,
  texture: `<defs><pattern id="hp-tex" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#5aa9e6"/><path d="M-2 10L10 -2" stroke="#ffd166" stroke-width="3"/></pattern></defs>
    <rect x="100" y="8" width="54" height="46" rx="8" style="fill:url(#hp-tex)"/>
    <rect x="114" y="18" width="26" height="26" rx="3" class="texsq"/>
    <rect x="111" y="15" width="32" height="32" rx="5" class="ln ring" pathLength="1" stroke-dasharray="1 1.05" stroke-dashoffset="1">
      <animate attributeName="stroke-dashoffset" values="1;0;0;1" keyTimes="0;.4;.95;1" dur="${T}s" repeatCount="indefinite"/></rect>
    <text x="127" y="86" class="emo hand">✋</text>
    <path d="M12 86C30 52 60 100 92 64" class="ln" stroke-width="12" style="stroke:url(#hp-tex)" pathLength="1" stroke-dasharray="1 1.05" stroke-dashoffset="1">
      <animate attributeName="stroke-dashoffset" values="1;1;0;0" keyTimes="0;.45;.85;1" dur="${T}s" repeatCount="indefinite"/></path>`,
};

/* ---------- the mechanics ---------- */
export const CORE = [
  { key: "draw", n: 1, name: "Draw", how: "Open your mouth", text: "Mouth open = the pen draws (the pen sits on your nose). Talking doesn't draw." },
  { key: "width", n: 2, name: "Stroke width", how: "Open wider or less", text: "A little open = thin line, wide open = thick line." },
  { key: "eat", n: 3, name: "Eat to erase", how: "Chew twice", text: "Chew “mampf mampf” to get the eraser, then eat your lines with your mouth. Calm mouth = pen again." },
  { key: "clear", n: 4, name: "Clear all", how: "Cover your eyes", text: "Hide your eyes with your hands — the screen goes dark and the canvas is empty." },
  { key: "color", n: 5, name: "Pick a color", how: "Point & hold", text: "Point your index finger at anything in your room and hold 1.5 s — its color is yours." },
  { key: "submit", n: 6, name: "Done", how: "Two thumbs up", text: "Both thumbs up shows your finished masterpiece." },
  { key: "save", n: 7, name: "Save image", how: "Frame your artwork", text: "Make an L with thumb and index finger of both hands around a part and hold 3 s." },
];
// hidden mechanics: a "?" until found (hint = a teaser text, not shown on the card right now)
export const HIDDEN = [
  { key: "wiggle", emoji: "✨", name: "Wiggly strokes", how: "Wiggle your fingers", text: "Wiggle the fingers of both hands like a spell — your lines come alive. Again = calm.",
    hint: "Something happens when both your hands get fidgety…" },
  { key: "blow", emoji: "🌬️", name: "Move your painting", how: "Blow it away", text: "Purse your lips, hold a moment, then blow — the drawing drifts. Turn or nod to steer.",
    hint: "Your drawing is as light as a feather. What moves feathers?" },
];
// gimmicks: a plain "?" until found
export const GIMMICKS = [
  { key: "kiss", emoji: "💋", name: "Kiss", how: "Touch another pen", text: "Touch another player's pen with yours while you draw — hearts fly. (In the lab: the multiplayer simulation.)" },
  { key: "smile", emoji: "🌈", name: "Rainbow pen", how: "Big toothy smile", text: "Smile wide with your teeth while you draw — your line turns into a rainbow." },
  { key: "wink", emoji: "😉", name: "Wink", how: "Wink one eye", text: "Try on hats and glasses. Every wink brings the next one." },
];
// experimental: Free mode only, always explained
export const EXPERIMENTAL = [
  { key: "hot", emoji: "🔥", name: "Hot strokes", how: "Draw really fast", text: "Fast lines glow like fire and cool down to your color." },
  { key: "died67", emoji: "💀", name: "67", how: "Hands up and down", text: "Hold both hands like scales and move them up and down in turns: YOU DIED — and the canvas is clear." },
  { key: "middle", emoji: "🖕", name: "Middle finger", how: "You know which one", text: "Show it to the camera… and it gets pixelated." },
  { key: "texture", emoji: "🖼️", name: "Texture brush", how: "Flat hand, hold", text: "Palm to the camera: hold 1.5 s to pick a piece of your room, then paint with it. Replaces picking a color." },
  { key: "snot", emoji: "💧", name: "Snot strings", how: "Pull from your nostril", text: "Fingertip on a nostril, pull — a snot string follows. Hold still 1.5 s = done. It swings with your head; headbang = pinwheel. Wipe under your nose = gone." },
  { key: "tears", emoji: "😢", name: "Tears", how: "Pull from under your eye", text: "Fingertip just under an eye, draw a wavy tear, hold still to finish. Wipe across it with your hand = gone." },
  { key: "scarf", emoji: "🧣", name: "Magic scarf", how: "Pinch & pull from your mouth", text: "Open your mouth — a corner of cloth peeks out. Pinch it and pull: scarves keep coming. Open your hand to let go." },
  { key: "octopus", emoji: "🐙", name: "Octopus paint", how: "Hold your ears, puff cheeks", text: "One hand on each ear and puffed cheeks: paint shoots out of your mouth in your pen color. Turn your head to aim." },
];
const SECRETS = [...HIDDEN, ...GIMMICKS];

/* ---------- game modes (which groups are in which mode) ---------- */
export const MODES = {
  competitive: { label: "Competitive", emoji: "🏆", groups: ["core", "gimmicks"], only: { gimmicks: ["wink"] } },
  collab: { label: "Collab", emoji: "🤝", groups: ["core", "hidden", "gimmicks"] },
  free: { label: "Free", emoji: "🤪", groups: ["core", "hidden", "gimmicks", "experimental"] },
};
let mode = null;
export const currentMode = () => mode;
const inMode = (group, key) => !mode || (MODES[mode].groups.includes(group) && (!MODES[mode].only?.[group] || MODES[mode].only[group].includes(key)));
const modesOf = (group, key) => Object.entries(MODES).filter(([, m]) => m.groups.includes(group) && (!m.only?.[group] || m.only[group].includes(key))).map(([, m]) => m.label);

/* ---------- discovered secrets (only for this visit) ---------- */
let found = new Set();
try { localStorage.removeItem(STORE); localStorage.removeItem("nd-mode-v1"); } catch {}   // older versions remembered finds: start clean
const save = () => {};                    // nothing is remembered — every visit starts with everything covered
export const isFound = (k) => found.has(k);

let noteTimer;
// call this wherever a hidden mechanic happens; only the very first time does anything
export function unlockSecret(key) {
  if (found.has(key)) return false;
  const m = SECRETS.find((h) => h.key === key); if (!m) return false;
  found.add(key); save();
  const note = document.getElementById("unlock");
  if (note) {
    note.querySelector(".u-ic").textContent = m.emoji;
    note.querySelector(".u-name").textContent = m.name;
    note.querySelector(".u-title").textContent = HIDDEN.includes(m) ? "Hidden move discovered!" : "New secret unlocked!";
    note.classList.remove("show"); void note.offsetWidth; note.classList.add("show");
    clearTimeout(noteTimer); noteTimer = setTimeout(() => note.classList.remove("show"), 4200);
  }
  document.getElementById("help-btn")?.classList.add("new");    // dot on the "?" until the card is opened
  sfx?.lock(); setTimeout(() => sfx?.sparkle(), 120);
  renderHelp();
  return true;
}
export function resetSecrets() { found = new Set(); save(); document.getElementById("help-btn")?.classList.remove("new"); renderHelp(); }

/* ---------- the card ---------- */
const svg = (inner, cls = "") => `<svg viewBox="0 0 160 110" class="${cls}" aria-hidden="true">${inner}</svg>`;
const media = (key) => GIFS[key] ? `<img src="${GIFS[key]}" alt="">` : svg(ANIM[key], "anim");
function item(m, group) {
  const avail = inMode(group, m.key);
  const off = avail ? "" : ` off-mode" title="Not in ${MODES[mode].label} — ${modesOf(group, m.key).join(" & ")} only`;
  const open = group === "core" || group === "experimental" || found.has(m.key);
  if (!open) return `<button type="button" class="mech locked${off}" data-mech="${m.key}" aria-label="Gimmick — not discovered yet">
      <span class="circle">?</span><b>Not discovered yet</b>
      <span class="peek"><span class="peek-locked">🤫</span><b>Still a secret</b><small>Keep playing — you'll stumble upon it.</small></span></button>`;
  const ic = m.emoji ? `<span class="emoji">${m.emoji}</span>` : `<svg viewBox="0 0 24 24" class="ic" aria-hidden="true">${ICON[m.key]}</svg>`;
  return `<button type="button" class="mech${off}" data-mech="${m.key}">
      <span class="circle">${ic}${m.n ? `<i class="n">${m.n}</i>` : ""}</span><b>${m.name}</b><small>${m.how}</small>
      <span class="peek">${media(m.key)}<b>${m.how}</b><small>${m.text}</small></span></button>`;
}
const GROUPS = { core: CORE, hidden: HIDDEN, gimmicks: GIMMICKS, experimental: EXPERIMENTAL };
const NOTES = { core: "explained in the tutorial", hidden: "", gimmicks: "", experimental: "" };
export function renderHelp() {
  const card = document.querySelector("#help .help-card"); if (!card) return;
  for (const [g, list] of Object.entries(GROUPS)) {
    const box = document.getElementById("mechs-" + g); if (!box) continue;
    box.style.setProperty("--n", list.length);
    box.innerHTML = list.map((m) => item(m, g)).join("");
    const sec = box.closest(".cat"), avail = !mode || MODES[mode].groups.includes(g);
    sec.classList.toggle("off-mode", !avail);
    const n = list.filter((m) => found.has(m.key)).length;
    const where = { core: "all modes", hidden: "Collab & Free", gimmicks: "all modes (Competitive: 😉 only)", experimental: "Free mode only" }[g];
    const parts = [NOTES[g], g === "hidden" || g === "gimmicks" ? `${n} / ${list.length} found` : "", where].filter(Boolean);
    sec.querySelector(".cat-note").textContent = parts.join(" · ");
  }
  card.querySelectorAll(".modes button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.mode === mode)));
  const n = SECRETS.filter((m) => found.has(m.key)).length;
  const mc = card.querySelector(".mode-cap");
  if (mc) mc.textContent = mode ? `${MODES[mode].emoji} ${MODES[mode].label} mode — lab switched to its functions` : "Pick a mode to test it";
  return n;
}
export function helpOpened() { document.getElementById("help-btn")?.classList.remove("new"); renderHelp(); }
