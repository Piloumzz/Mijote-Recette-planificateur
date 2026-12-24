/* ============================================================
   MIJOTE : INTERFACE
   Onglets Planning / Recettes / Progression, sauvegarde locale,
   mode cuisine, rappels, liste de courses avec placard.
   ============================================================ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const plur = (n, one, many) => (n > 1 ? many : one);

/* ---------- animation ---------- */
const RM = window.matchMedia("(prefers-reduced-motion: reduce)");
const DESK = window.matchMedia("(min-width: 720px)");
const motionOff = () => RM.matches;
const E_OUT = "cubic-bezier(.16,1,.3,1)", E_SPRING = "cubic-bezier(.34,1.45,.64,1)", E_IN = "cubic-bezier(.5,0,.75,0)";
const NOOP = { finished: Promise.resolve(), cancel() {} };
function anim(el, frames, opts) {
  if (!el || typeof el.animate !== "function" || motionOff()) return NOOP;
  const a = el.animate(frames, opts);
  a.finished.catch(() => {});
  return a;
}
function enter(els, { y = 16, x = 0, delay = 0, step = 45, dur = 640, scale = 1 } = {}) {
  els.filter(Boolean).forEach((el, i) => anim(el, [{ opacity: 0, transform: `translate(${x}px, ${y}px) scale(${scale})` }, { opacity: 1, transform: "none" }], { duration: dur, delay: delay + i * step, easing: E_OUT, fill: "backwards" }));
}
function countTo(from, to, set, dur = 800) {
  if (motionOff() || Math.abs(from - to) < 1e-6) { set(to); return () => {}; }
  const t0 = performance.now();
  let raf;
  const tick = now => { const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 4); set(from + (to - from) * e); if (p < 1) raf = requestAnimationFrame(tick); };
  raf = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(raf);
}
function tween(el, to, fmt, dur) {
  if (!el) return;
  const from = el.dataset.v !== undefined ? parseFloat(el.dataset.v) : to;
  el.dataset.v = to;
  if (el._stop) el._stop();
  el._stop = countTo(from, to, v => { el.textContent = fmt(v); }, dur);
}
const fmtEur = v => eur(Math.round(v * 100) / 100);
const fmtInt = v => String(Math.round(v));
function movePill(pill, target, instant) {
  if (!pill || !target) return;
  if (instant) pill.style.transition = "none";
  pill.style.width = target.offsetWidth + "px";
  pill.style.height = target.offsetHeight + "px";
  pill.style.transform = `translate(${target.offsetLeft}px, ${target.offsetTop}px)`;
  if (instant) { void pill.offsetWidth; pill.style.transition = ""; }
}
function centerInTrack(track, el) {
  if (!track || !el || track.scrollWidth <= track.clientWidth) return;
  track.scrollTo({ left: el.offsetLeft - track.clientWidth / 2 + el.offsetWidth / 2, behavior: motionOff() ? "auto" : "smooth" });
}
function setLabel(btn, text) {
  const l = btn && btn.querySelector(".lbl");
  if (!l || l.textContent === text) return;
  if (!l.textContent || motionOff()) { l.textContent = text; return; }
  const out = anim(l, [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-9px)" }], { duration: 140, easing: E_IN, fill: "forwards" });
  out.finished.then(() => { l.textContent = text; out.cancel(); anim(l, [{ opacity: 0, transform: "translateY(9px)" }, { opacity: 1, transform: "none" }], { duration: 420, easing: E_OUT }); }, () => {});
}

/* ---------- icônes ---------- */
const svg = (p, s = 18, w = 1.9) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const TICK = '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const CLOSE = svg('<path d="M6 6l12 12M18 6 6 18"/>', 18, 2);
const ICON = {
  right: svg('<path d="M5 12h14M13 6l6 6-6 6"/>'), left: svg('<path d="M19 12H5M11 6l-6 6 6 6"/>'),
  cart: svg('<path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.6L21 8H6.2"/><circle cx="10" cy="20" r="1.2"/><circle cx="17" cy="20" r="1.2"/>'),
  refresh: svg('<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8"/><path d="M4 4v4h4"/><path d="M4 13a8 8 0 0 0 14.3 4.9L20 16"/><path d="M20 20v-4h-4"/>', 16),
  sliders: svg('<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>'),
  clock: svg('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>', 13, 2.1),
  flame: svg('<path d="M12 3c.5 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2.4 1.3-3.8 2.5-5 .3 1.6 1 2.5 2 3 0-3 0-5.5.5-8Z"/>', 13, 2.1),
  sparkle: svg('<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8Z"/><path d="M19 17l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7Z"/>'),
  copy: svg('<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>'),
  share: svg('<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.2 10.8 7.6-4.4M8.2 13.2l7.6 4.4"/>'),
  done: svg('<circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.6 2.5L16 9.5"/>', 20),
  alert: svg('<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.5h.01"/>', 20),
  plate: svg('<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/>', 30, 1.6),
  heart: svg('<path d="M12 20s-7-4.4-9-8.6C1.6 8.3 3.5 5 7 5c2 0 3.4 1.2 5 3 1.6-1.8 3-3 5-3 3.5 0 5.4 3.3 4 6.4-2 4.2-9 8.6-9 8.6Z"/>', 18),
  leftover: svg('<rect x="4" y="8" width="16" height="11" rx="2.5"/><path d="M3 8h18M9 4h6"/><path d="M9 13h6"/>', 16),
  chef: svg('<path d="M7 17v-4.2A4 4 0 0 1 8.5 5 4.5 4.5 0 0 1 12 3.5 4.5 4.5 0 0 1 15.5 5 4 4 0 0 1 17 12.8V17Z"/><path d="M7 20h10"/>', 18),
  play: svg('<path d="M8 5v14l11-7Z"/>', 16), pause: svg('<path d="M8 5v14M16 5v14"/>', 16), stop: svg('<rect x="6" y="6" width="12" height="12" rx="2"/>', 16),
  timer: svg('<circle cx="12" cy="13" r="7.5"/><path d="M12 9.5V13l2.5 1.5M10 2.5h4"/>', 16),
  search: svg('<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>', 18),
  calendar: svg('<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>', 18),
  book: svg('<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2Z"/><path d="M4 19V5M8 7h7"/>', 18),
  trophy: svg('<path d="M8 4h8v5a4 4 0 0 1-8 0Z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8.5 20h7M10 17h4"/>', 18),
  download: svg('<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>', 16),
  bell: svg('<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15Z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>', 18),
  star: '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9Z" fill="currentColor"/></svg>'
};
const EQUIP_ICON = {
  base: svg('<circle cx="10" cy="13" r="6"/><path d="M16 13h6"/>', 22),
  four: svg('<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/><rect x="7" y="12" width="10" height="5" rx="1"/>', 22),
  airfryer: svg('<path d="M7 3h10l2 6v9a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V9Z"/><path d="M5 10h14"/><circle cx="12" cy="15.5" r="2.5"/>', 22),
  "micro-ondes": svg('<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><rect x="5.5" y="8" width="10" height="8" rx="1"/><path d="M18.5 9v.01M18.5 12v.01M18.5 15v.01"/>', 22),
  mixeur: svg('<path d="M7 3h10l-1.5 11h-7Z"/><path d="M8.5 14h7l1 7h-9Z"/><path d="M12 17.5v.01"/>', 22),
  vapeur: svg('<path d="M4 13h16v2a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5Z"/><path d="M3 13h18"/><path d="M9 4c-1 1.2 1 2.3 0 3.5M12 4c-1 1.2 1 2.3 0 3.5M15 4c-1 1.2 1 2.3 0 3.5"/>', 22)
};
const STYLE_COLOR = { proteine: "#E5533D", fastfood: "#E89B12", sain: "#2F9A63", vegan: "#6FAE2E", mediterraneen: "#2C7BC0", monde: "#C06A1B", express: "#8A5CF0", economique: "#109C97", gastronomique: "#9B2C4F" };
const AISLE_COLOR = { [ELSEWHERE]: "#D9921A", "Fruits & Légumes": "#2F9A63", "Boucherie / Poissonnerie": "#E5533D", "Épicerie": "#E89B12", "Produits frais": "#2C7BC0", "Placard": "#8A8F98" };
const DIFF_LABEL = ["", "Facile", "Intermédiaire", "Avancé"];
const diffPill = d => `<span class="pill diff" data-d="${d}" title="Difficulté"><span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>${DIFF_LABEL[d]}</span>`;
const fmtDur = m => (m >= 90 ? `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, "0")}` : `${m} min`);
function splitStep(s) { const k = s.indexOf("|"); return k < 0 ? [null, s] : [s.slice(0, k), s.slice(k + 1)]; }
const MONTHS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];

