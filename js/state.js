/* ============================================================
   ÉTAT ET SAUVEGARDE LOCALE
   ============================================================ */
const STORE_KEY = "mijote-v1";
const defaultCfg = () => ({ days: { 0: "dinner", 1: "dinner", 2: "dinner", 3: "dinner", 4: "dinner" }, people: 2, budget: 80, styles: [], diets: [], equip: ["base", "four"], exclude: [], leftovers: false, seasonal: true, level: "adaptive", store: "moyenne" });
const state = {
  tab: "plan", view: "wizard", step: 0, cfg: defaultCfg(), plan: null,
  checked: new Set(), pantry: new Set(), favorites: new Set(), history: {}, storeFixes: sanitizeFixes(),
  catalog: { q: "", course: [], styles: [], region: [], diff: [], time: "all", fav: false, compatible: false, season: false, batch: false },
  picker: null, busy: false, shop: null
};
const snapshot = () => ({
  v: 1, tab: state.tab, view: state.view, cfg: state.cfg, plan: state.plan,
  checked: [...state.checked], pantry: [...state.pantry], favorites: [...state.favorites], history: state.history, storeFixes: state.storeFixes,
  catalog: state.catalog
});
let storeLocked = false; /* vrai pendant un import : empêche pagehide de réécrire l'ancien état */
function save() {
  if (storeLocked) return;
  try { localStorage.setItem(STORE_KEY, JSON.stringify(snapshot())); } catch (e) { /* stockage indisponible (navigation privée) */ }
}
let saveTimer;
const persist = () => { clearTimeout(saveTimer); saveTimer = setTimeout(save, 250); };
function load() {
  let d = null;
  try { d = JSON.parse(localStorage.getItem(STORE_KEY) || "null"); } catch (e) { d = null; }
  if (!d) return;
  state.cfg = { ...defaultCfg(), ...(d.cfg || {}) };
  if (!STORE_LABEL[state.cfg.store]) state.cfg.store = "moyenne";
  state.storeFixes = sanitizeFixes(d.storeFixes);
  applyStore(state.cfg.store, state.storeFixes);
  state.checked = new Set(d.checked || []);
  state.pantry = new Set(d.pantry || []);
  state.favorites = new Set((d.favorites || []).filter(id => recipeById(id)));
  state.history = Object.fromEntries(Object.entries(d.history || {}).filter(([id]) => recipeById(id)));
  state.catalog = { ...state.catalog, ...(d.catalog || {}) };
  if (d.plan && Array.isArray(d.plan.slots) && d.plan.slots.every(s => !s.rid || recipeById(s.rid))) {
    state.plan = d.plan;
    state.view = d.view === "plan" ? "plan" : "wizard";
  }
  state.tab = ["plan", "catalog", "progress"].includes(d.tab) ? d.tab : "plan";
}

/* ---------- toast ---------- */
let toastTimer;
function toast(msg, ms = 2800) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), ms);
}

/* ---------- thème ---------- */
const THEME_KEY = "mijote-theme";
function toggleTheme(e) {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  try { localStorage.setItem(THEME_KEY, next); } catch (err) { /* ignore */ }
  const apply = () => { document.documentElement.dataset.theme = next; $('meta[name="theme-color"]').content = next === "dark" ? "#0E0F11" : "#F4F1EA"; };
  if (document.startViewTransition && !motionOff()) {
    const r = e.currentTarget.getBoundingClientRect();
    document.documentElement.style.setProperty("--vx", (r.left + r.width / 2) + "px");
    document.documentElement.style.setProperty("--vy", (r.top + r.height / 2) + "px");
    document.startViewTransition(apply);
  } else apply();
}
window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", e => {
  let stored = null;
  try { stored = localStorage.getItem(THEME_KEY); } catch (err) { /* ignore */ }
  if (!stored) document.documentElement.dataset.theme = e.matches ? "dark" : "light";
});

/* ============================================================
   NAVIGATION PRINCIPALE
   ============================================================ */
function updateTabs(instant) {
  $$("#tabs [data-tab]").forEach(b => {
    const on = b.dataset.tab === state.tab;
    b.classList.toggle("is-active", on);
    if (on) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
  });
  requestAnimationFrame(() => movePill($("#tabs .tabs-pill"), $("#tabs .is-active"), instant));
}
function switchTab(tab) {
  if (tab === state.tab && !state.picker) return;
  if (tab !== "catalog") state.picker = null;
  state.tab = tab;
  closeObservers();
  updateTabs();
  const v = $("#view");
  const go = () => { render({ intro: true }); window.scrollTo({ top: 0 }); persist(); };
  if (motionOff()) return go();
  anim(v, [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(10px)" }], { duration: 180, easing: E_IN, fill: "forwards" }).finished.then(() => { go(); anim(v, [{ opacity: 0 }, { opacity: 1 }], { duration: 1 }); }, go);
}
function render(opts = {}) {
  $("#view").getAnimations && $("#view").getAnimations().forEach(a => a.cancel());
  document.body.classList.toggle("in-wizard", state.tab === "plan" && state.view !== "plan");
  if (state.tab === "catalog") return renderCatalog(opts);
  if (state.tab === "progress") return renderProgress(opts);
  if (state.plan && state.view === "plan") return renderPlan(opts);
  showWizard();
}

