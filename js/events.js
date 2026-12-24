/* ============================================================
   ÉVÉNEMENTS
   ============================================================ */
const view = $("#view"), modalRoot = $("#modal-root"), cookRoot = $("#cook-root");

$("#tabs").addEventListener("click", e => { const b = e.target.closest("[data-tab]"); if (b) switchTab(b.dataset.tab); });

view.addEventListener("click", e => {
  const t = e.target.closest("button");
  if (!t || t.disabled) return;
  const d = t.dataset;
  if (d.goto !== undefined) return goStep(+d.goto);
  if (t.id === "back") return goStep(state.step - 1);
  if (t.id === "next") return state.step < 5 ? goStep(state.step + 1) : generate();
  if (d.action === "back-plan") { state.view = "plan"; document.body.classList.remove("in-wizard"); renderPlan({ intro: true }); return persist(); }
  if (d.quick) {
    const sel = { all: [0, 1, 2, 3, 4, 5, 6], week: [0, 1, 2, 3, 4], weekend: [5, 6], none: [] }[d.quick];
    const old = state.cfg.days, days = {};
    sel.forEach(k => { days[k] = old[k] || "dinner"; });
    state.cfg.days = days;
    return syncDays();
  }
  if (d.bulk) { Object.keys(state.cfg.days).forEach(k => { state.cfg.days[k] = d.bulk; }); return syncDays(); }
  if (d.people) return setPeople(state.cfg.people + +d.people);
  if (d.preset) {
    const from = state.cfg.budget, to = +d.preset;
    setBudget(to);
    const num = $("#budget-num");
    countTo(from, to, v => { if (document.contains(num)) num.value = Math.round(v); }, 600);
    return;
  }
  if (d.store) return chooseStore(d.store);
  if (d.exclude) { addExclude(d.exclude); return; }
  if (d.unexclude !== undefined) { state.cfg.exclude = state.cfg.exclude.filter(x => x !== d.unexclude); return syncDiets(); }
  if (d.fav) return toggleFav(d.fav);
  if (d.open !== undefined) { const sl = state.plan.slots[+d.open]; return openRecipe(sl.rid, t, +d.open); }
  if (d.recipe) return openRecipe(d.recipe, t);
  if (d.replace !== undefined) return replaceSlot(+d.replace, t);
  if (d.pick !== undefined) return startPicker(+d.pick);
  if (d.jump !== undefined) return jumpToDay(+d.jump);
  if (d.action === "cancel-pick") { state.picker = null; state.tab = "plan"; updateTabs(); return render({ intro: true }); }
  if (d.cfilter) {
    const key = d.cfilter, val = key === "diff" ? +d.val : d.val, arr = state.catalog[key];
    state.catalog[key] = arr.includes(val) ? arr.filter(x => x !== val) : arr.concat(val);
    t.classList.toggle("is-active"); t.setAttribute("aria-pressed", state.catalog[key].includes(val));
    return fillCatalog();
  }
  if (d.ctime) { state.catalog.time = d.ctime; $$("[data-ctime]").forEach(b => { b.classList.toggle("is-active", b === t); b.setAttribute("aria-pressed", b === t); }); return fillCatalog(); }
  if (d.ctoggle) { const k = d.ctoggle; state.catalog[k] = !state.catalog[k]; t.classList.toggle("is-active", state.catalog[k]); t.setAttribute("aria-pressed", state.catalog[k]); return fillCatalog(); }
  if (d.action === "reset-filters") { state.catalog = { q: "", course: [], styles: [], region: [], diff: [], time: "all", fav: false, compatible: false, season: false, batch: false }; return renderCatalog(); }
  if (d.action === "export-data") return exportData();
  if (d.action === "reset-history") {
    if (confirm("Effacer toute la progression (recettes cuisinées et notes) ? Cette action est définitive.")) { state.history = {}; persist(); renderProgress(); toast("Progression effacée"); }
    return;
  }
  if (t.id === "btn-shop") return openShopping(t);
  if (t.id === "btn-regen") return regenerate(t);
  if (t.id === "btn-edit") return editChoices();
});
/* ---------- export / import des données (portabilité, sauvegarde) ---------- */
const blobToDataURL = b => new Promise((res, rej) => { const fr = new FileReader(); fr.onload = () => res(fr.result); fr.onerror = () => rej(fr.error); fr.readAsDataURL(b); });
function dataURLToBlob(url) {
  const [head, b64] = url.split(","), bin = atob(b64), buf = new Uint8Array(bin.length);
  for (let k = 0; k < bin.length; k++) buf[k] = bin.charCodeAt(k);
  return new Blob([buf], { type: head.slice(5, head.indexOf(";")) });
}
async function exportData() {
  save();
  const photos = {};
  try {
    const rows = await photoDB().then(db => new Promise(res => {
      const out = [], q = db.transaction(PHOTO_STORE).objectStore(PHOTO_STORE).openCursor();
      q.onsuccess = () => { const c = q.result; if (c) { out.push([c.key, c.value]); c.continue(); } else { db.close(); res(out); } };
      q.onerror = () => { db.close(); res(out); };
    }));
    for (const [id, blob] of rows) photos[id] = await blobToDataURL(blob);
  } catch (e) { /* pas d'IndexedDB : export sans photos */ }
  let theme = null;
  try { theme = localStorage.getItem(THEME_KEY); } catch (e) { /* ignore */ }
  const backup = { app: BACKUP_APP, format: BACKUP_FORMAT, exportedAt: new Date().toISOString(), data: snapshot(), theme, photos };
  const url = URL.createObjectURL(new Blob([JSON.stringify(backup)], { type: "application/json" }));
  const a = document.createElement("a");
  a.href = url; a.download = `mijote-sauvegarde-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast("Sauvegarde exportée");
}
const IMPORT_MAX_BYTES = 40 * 1024 * 1024;
async function importData(file) {
  if (file.size > IMPORT_MAX_BYTES) { toast("Fichier trop volumineux pour une sauvegarde Mijote"); return; }
  let clean;
  try { clean = sanitizeBackup(JSON.parse(await file.text())); }
  catch (e) { toast(e instanceof SyntaxError ? "Fichier illisible : ce n'est pas du JSON valide" : e.message, 4200); return; }
  const nPhotos = Object.keys(clean.photos).length, nCooked = Object.keys(clean.data.history).length;
  if (!confirm(`Remplacer les données de cet appareil par cette sauvegarde ? (${nCooked} ${plur(nCooked, "recette cuisinée", "recettes cuisinées")}, ${clean.data.favorites.length} ${plur(clean.data.favorites.length, "favori", "favoris")}, ${nPhotos} ${plur(nPhotos, "photo", "photos")})`)) return;
  clearTimeout(saveTimer); storeLocked = true;
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(clean.data));
    if (clean.theme) localStorage.setItem(THEME_KEY, clean.theme);
  } catch (e) { storeLocked = false; toast("Impossible d'écrire dans le stockage du navigateur"); return; }
  try {
    await photoTx("readwrite", st => { st.clear(); Object.entries(clean.photos).forEach(([id, url]) => st.put(dataURLToBlob(url), id)); });
  } catch (e) { /* photos non restaurées, le reste l'est */ }
  location.reload();
}
document.addEventListener("change", e => {
  const inp = e.target.closest && e.target.closest("[data-import]");
  if (!inp || !inp.files || !inp.files[0]) return;
  const f = inp.files[0]; inp.value = "";
  importData(f);
});
function addExclude(raw) {
  const v = String(raw).trim().replace(/\s+/g, " ").slice(0, 40);
  if (!v) return;
  if (state.cfg.exclude.some(x => exclusionKey(x) === exclusionKey(v))) { toast("Déjà exclu"); return; }
  state.cfg.exclude = state.cfg.exclude.concat(v);
  const e = exclusion(v), n = RECIPES.filter(r => excludedBy(r, { exclude: [v] })).length;
  if (!e.known) toast(`« ${v} » n'est pas reconnu : rien n'est écarté`, 5000);
  else toast(n ? `${n} ${plur(n, "recette écartée", "recettes écartées")}` : `Aucune recette ne contient cet ingrédient (${e.label})`);
  syncDiets();
}
view.addEventListener("submit", e => {
  if (e.target.id !== "ex-form") return;
  e.preventDefault();
  const inp = $("#ex-input");
  addExclude(inp.value);
  inp.value = "";
  inp.focus();
});
view.addEventListener("change", e => {
  const t = e.target, d = t.dataset;
  if (d.day !== undefined) {
    const k = +d.day;
    if (t.checked) state.cfg.days[k] = state.cfg.days[k] || "dinner"; else delete state.cfg.days[k];
    return syncDays();
  }
  if (d.meal !== undefined) { state.cfg.days[+d.meal] = t.value; return syncDays(); }
  if (t.id === "sw-leftovers") { state.cfg.leftovers = t.checked; return syncDays(); }
  if (t.id === "sw-season") { state.cfg.seasonal = t.checked; return updateStepValues(); }
  if (d.level !== undefined) { state.cfg.level = t.value; $(".seg-level").dataset.lv = t.value; return updateStepValues(); }
  if (d.style) {
    const s = new Set(state.cfg.styles);
    t.checked ? s.add(d.style) : s.delete(d.style);
    state.cfg.styles = STYLES.map(x => x.id).filter(id => s.has(id));
    return syncPool();
  }
  if (d.diet) {
    if (d.diet === "none") state.cfg.diets = [];
    else { const s = new Set(state.cfg.diets); t.checked ? s.add(d.diet) : s.delete(d.diet); state.cfg.diets = DIETS.map(x => x.id).filter(id => s.has(id)); }
    $$("#stage [data-diet]").forEach(i => { i.checked = i.dataset.diet === "none" ? state.cfg.diets.length === 0 : state.cfg.diets.includes(i.dataset.diet); });
    return syncPool();
  }
  if (d.equip) {
    const s = new Set(state.cfg.equip);
    t.checked ? s.add(d.equip) : s.delete(d.equip);
    state.cfg.equip = EQUIP.map(x => x.id).filter(id => s.has(id));
    return syncPool();
  }
  if (t.id === "people-input") { setPeople(parseInt(t.value, 10) || state.cfg.people); t.value = state.cfg.people; }
  if (t.id === "budget-num") setBudget(parseFloat(t.value) || state.cfg.budget);
});
/* Choix du magasin, depuis le planning, l'étape budget ou la liste de courses. */
function chooseStore(id) {
  setStore(id);
  const btn = root => $(`${root} [data-store="${id}"]`);
  if ($("#plan")) refreshPlanPrices();
  else if ($("#store-desc")) {
    $$("#view [data-store]").forEach(b => b.setAttribute("aria-pressed", b.dataset.store === id));
    $("#store-desc").textContent = storeNote();
    syncBudget();
    updateStepValues();
  }
  if (modal) { shopEdit = null; refreshShopping(() => btn("#modal-root")); }
  else if ($("#plan")) btn("#plan").focus({ preventScroll: true });
  toast(isRealStore() ? `Magasin choisi : ${STORE_LABEL[id]}` : "Prix moyens utilisés");
}
let searchTimer;
view.addEventListener("input", e => {
  const t = e.target;
  if (t.id === "people-input") { const v = parseInt(t.value, 10); if (v >= 1 && v <= 8) setPeople(v); }
  if (t.id === "budget-range") setBudget(+t.value, true);
  if (t.id === "budget-num") { const v = parseFloat(t.value); if (v >= 20 && v <= 400) setBudget(v, true); }
  if (t.id === "cat-q") { state.catalog.q = t.value; clearTimeout(searchTimer); searchTimer = setTimeout(() => fillCatalog(false), 120); }
});

modalRoot.addEventListener("click", e => {
  const t = e.target;
  if (t.closest("[data-close]") || t.matches("[data-overlay]") || t.matches(".sheet-wrap")) return closeModal();
  const b = t.closest("button");
  if (!b) return;
  if (b.id === "copy-btn") return copyShopping();
  if (b.id === "share-btn") return shareShopping();
  if (b.dataset.store) return chooseStore(b.dataset.store);
  if (b.dataset.price) {
    const key = b.dataset.price;
    shopEdit = shopEdit === key ? null : key;
    return refreshShopping(() => (shopEdit ? $("#fix-form [name=p]") : priceBtn(key)));
  }
  if (b.dataset.fix) return saveFix(b.closest("form").dataset.key, b.dataset.fix === "out" ? { out: true } : null);
  if (b.dataset.fav) return toggleFav(b.dataset.fav);
  if (b.dataset.assign) return assignFromPicker(b.dataset.assign);
  if (b.dataset.cook) return openCook(b.dataset.cook, +b.dataset.portions);
  if (b.dataset.rate) return rate(b);
  if (b.dataset.cooked) { const h = markCooked(b.dataset.cooked); setLabel(b, `Cuisiné ${h.n} fois · encore`); refreshAfterHistory(); }
});
function rate(b) {
  const rid = b.dataset.rid, n = +b.dataset.rate;
  markCooked(rid, n);
  $$(`.star[data-rid="${rid}"]`).forEach(s => { const on = +s.dataset.rate <= n; s.classList.toggle("on", on); s.setAttribute("aria-checked", +s.dataset.rate === n); if (on) anim(s, [{ transform: "scale(.6)" }, { transform: "scale(1.2)" }, { transform: "none" }], { duration: 420, delay: (+s.dataset.rate - 1) * 50, easing: E_SPRING }); });
  refreshAfterHistory();
}
function refreshAfterHistory() {
  if (state.tab === "progress") renderProgress();
  if (state.tab === "catalog") fillCatalog(false);
}
modalRoot.addEventListener("submit", e => {
  if (e.target.id !== "fix-form") return;
  e.preventDefault();
  const f = e.target.elements;
  saveFix(e.target.dataset.key, { p: parseFloat(f.p.value), q: parseFloat(f.q.value) });
});
modalRoot.addEventListener("change", e => {
  const t = e.target;
  if (t.dataset.item !== undefined) { t.checked ? state.checked.add(t.dataset.item) : state.checked.delete(t.dataset.item); updateChecked(); persist(); }
  if (t.dataset.pantry !== undefined) { t.checked ? state.pantry.add(t.dataset.pantry) : state.pantry.delete(t.dataset.pantry); persist(); }
});
cookRoot.addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.hasAttribute("data-cook-close")) return closeCook();
  if (b.hasAttribute("data-cook-next")) return cookGo(1);
  if (b.hasAttribute("data-cook-prev")) return cookGo(-1);
  if (b.dataset.timer) return addTimer(+b.dataset.timer, b.dataset.tlabel);
  if (b.dataset.tstop) { cook.timers = cook.timers.filter(t => String(t.id) !== b.dataset.tstop); return drawTimers(); }
  if (b.dataset.tpause) {
    const t = cook.timers.find(x => String(x.id) === b.dataset.tpause);
    if (t.running) { t.running = false; t.left = (t.end - Date.now()) / 1000; } else { t.running = true; t.end = Date.now() + t.left * 1000; if (!cook.tick) cook.tick = setInterval(tickTimers, 250); }
    return drawTimers();
  }
  if (b.dataset.rate) return rate(b);
  if (b.dataset.cooked) { markCooked(b.dataset.cooked); refreshAfterHistory(); setTimeout(closeCook, 600); }
});

document.addEventListener("keydown", e => {
  if (cook.rid && $("#cook-root .cook")) {
    if (e.key === "Escape") { e.preventDefault(); return closeCook(); }
    if (e.key === "ArrowRight") return cookGo(1);
    if (e.key === "ArrowLeft") return cookGo(-1);
    return;
  }
  const dlg = $("#modal-root .sheet");
  if (!dlg) return;
  if (e.key === "Escape") { e.preventDefault(); return closeModal(); }
  if (e.key !== "Tab") return;
  const f = $$('button, [href], input:not([type="hidden"]), textarea, [tabindex]:not([tabindex="-1"])', dlg).filter(x => !x.disabled && !x.closest("[hidden]"));
  if (!f.length) return;
  const first = f[0], last = f[f.length - 1];
  if (e.shiftKey && (document.activeElement === first || document.activeElement === dlg)) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});
document.addEventListener("click", () => persist(), true);
document.addEventListener("change", () => persist(), true);
window.addEventListener("pagehide", save);

window.addEventListener("scroll", () => {
  $("#topbar").classList.toggle("is-scrolled", window.scrollY > 4);
  const track = $("#daynav");
  if (track && track._set && Date.now() > jumpLock && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
    const last = $$("button", track).pop();
    track._set(+last.dataset.jump);
  }
}, { passive: true });
let resizeRaf;
window.addEventListener("resize", () => {
  cancelAnimationFrame(resizeRaf);
  resizeRaf = requestAnimationFrame(() => {
    placeStepPill(true);
    updateTabs(true);
    const track = $("#daynav"), act = track && $("button.is-active", track);
    if (act) movePill($(".daynav-pill", track), act, true);
  });
});
$("#theme-btn").addEventListener("click", toggleTheme);

/* installation (PWA) */
let installEvt = null;
window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); installEvt = e; $("#install-btn").hidden = false; });
$("#install-btn").addEventListener("click", async () => {
  if (!installEvt) return;
  installEvt.prompt();
  await installEvt.userChoice.catch(() => {});
  installEvt = null;
  $("#install-btn").hidden = true;
});
if ("serviceWorker" in navigator && /^https?:/.test(location.protocol)) {
  window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  /* Mise à jour installée : recharger tout de suite si l'application vient de s'ouvrir, sinon
     prévenir sans interrompre une recette ou une liste en cours. Rien à faire à la première visite. */
  const hadVersion = !!navigator.serviceWorker.controller;
  let updated = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!hadVersion || updated) return;
    updated = true;
    if (performance.now() < 8000 && !modal && !cook.rid) location.reload();
    else toast("Nouvelle version prête : rouvrez Mijote pour l'utiliser", 6000);
  });
}

/* démarrage */
load();
updateTabs(true);
render({ intro: true });
loadPhotos().then(() => $$("img.art-img[data-rid]").forEach(img => { const u = userPhotos.get(img.dataset.rid); if (u) img.src = u; }));
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { placeStepPill(true); updateTabs(true); const tr = $("#daynav"), a = tr && $("button.is-active", tr); if (a) movePill($(".daynav-pill", tr), a, true); });
