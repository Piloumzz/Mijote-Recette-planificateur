/* ============================================================
   MODALES
   ============================================================ */
let modal = null;
function openModal({ html, footer = "", wide = false, opener }) {
  if (modal) closeModal(true);
  const root = $("#modal-root");
  root.innerHTML = `<div class="overlay" data-overlay></div><div class="sheet-wrap"><div class="sheet${wide ? " wide" : ""}" role="dialog" aria-modal="true" aria-labelledby="dlg-title" tabindex="-1">
    <div class="grab" aria-hidden="true"><span></span></div><div class="sheet-scroll">${html}</div>${footer ? `<div class="sheet-foot">${footer}</div>` : ""}</div></div>`;
  modal = { opener: opener || document.activeElement, closing: false };
  const sbw = window.innerWidth - document.documentElement.clientWidth;
  document.body.style.overflow = "hidden";
  if (sbw > 0) document.body.style.paddingRight = sbw + "px";
  $("main").inert = true; $("#topbar").inert = true;
  const sheet = $(".sheet", root);
  anim($(".overlay", root), [{ opacity: 0 }, { opacity: 1 }], { duration: 360, easing: "ease-out" });
  anim(sheet, DESK.matches ? [{ opacity: 0, transform: "translateY(30px) scale(.96)" }, { opacity: 1, transform: "none" }] : [{ transform: "translateY(100%)" }, { transform: "none" }], { duration: DESK.matches ? 560 : 600, easing: E_OUT });
  sheet.focus({ preventScroll: true });
  enableDrag(sheet);
  return sheet;
}
function closeModal(instant) {
  if (!modal || modal.closing) return;
  modal.closing = true;
  const root = $("#modal-root"), sheet = $(".sheet", root), ov = $(".overlay", root);
  const done = () => {
    root.innerHTML = "";
    document.body.style.overflow = ""; document.body.style.paddingRight = "";
    $("main").inert = false; $("#topbar").inert = false;
    const o = modal && modal.opener;
    modal = null;
    if (o && document.contains(o)) o.focus({ preventScroll: true });
  };
  if (instant === true || motionOff() || !sheet) return done();
  const curT = getComputedStyle(sheet).transform, curO = getComputedStyle(ov).opacity;
  anim(ov, [{ opacity: curO }, { opacity: 0 }], { duration: 280, easing: "ease-in", fill: "forwards" });
  anim(sheet, DESK.matches ? [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(18px) scale(.97)" }] : [{ transform: curT === "none" ? "none" : curT }, { transform: "translateY(100%)" }], { duration: 300, easing: E_IN, fill: "forwards" }).finished.then(done, done);
}
function enableDrag(sheet) {
  const grab = $(".grab", sheet), ov = $("#modal-root .overlay");
  let y0 = null, dy = 0, t0 = 0;
  grab.addEventListener("pointerdown", e => { if (DESK.matches || e.button !== 0) return; y0 = e.clientY; dy = 0; t0 = performance.now(); grab.setPointerCapture(e.pointerId); });
  grab.addEventListener("pointermove", e => { if (y0 === null) return; dy = Math.max(0, e.clientY - y0); sheet.style.transform = `translateY(${dy}px)`; ov.style.opacity = String(1 - Math.min(1, dy / 420)); });
  const end = () => {
    if (y0 === null) return;
    const v = dy / Math.max(1, performance.now() - t0);
    y0 = null;
    if (dy > 120 || (v > 0.5 && dy > 30)) return closeModal();
    anim(sheet, [{ transform: `translateY(${dy}px)` }, { transform: "none" }], { duration: 520, easing: E_SPRING });
    sheet.style.transform = ""; ov.style.opacity = "";
  };
  grab.addEventListener("pointerup", end);
  grab.addEventListener("pointercancel", end);
}

/* ----- fiche recette (planning, catalogue, progression) ----- */
function recipeContext(rid, slotIdx) {
  const P = state.cfg.people;
  const sl = slotIdx !== undefined && state.plan ? state.plan.slots[slotIdx] : null;
  const double = sl && sl.feeds !== undefined;
  const leftoverSlot = sl && sl.leftoverOf !== undefined;
  return { r: recipeById(rid), P, portions: P * (double ? 2 : 1), sl, double, leftoverSlot };
}
function starsHTML(rid) {
  const cur = (state.history[rid] || {}).rating || 0;
  return `<div class="stars" role="radiogroup" aria-label="Votre note">${[1, 2, 3, 4, 5].map(n => `<button type="button" role="radio" aria-checked="${cur === n}" class="star${n <= cur ? " on" : ""}" data-rate="${n}" data-rid="${rid}" aria-label="${n} sur 5">${ICON.star}</button>`).join("")}</div>`;
}
function openRecipe(rid, opener, slotIdx) {
  const { r, P, portions, sl, double, leftoverSlot } = recipeContext(rid, slotIdx);
  const tags = `<span class="tag tag-cat">${esc(isMain(r) ? STYLE_LABEL[r.category] : COURSE_LABEL[r.course])}</span>` + (r.country ? `<span class="tag">${esc(r.country)}</span>` : "") + (r.batch ? `<span class="tag">Batch cooking</span>` : "") + r.diet.map(t => `<span class="tag">${DIET_LABEL[t]}</span>`).join("");
  const ing = r.ingredients.map(g => { const l = recipeIngredientLine(g, portions); return `<li><span class="ing-q">${esc(l.qty)}</span><span>${esc(l.name)}</span></li>`; }).join("");
  const equip = r.equipments.length ? r.equipments.map(e => EQUIP_LABEL[e]).join(", ") : "Aucun matériel de cuisson";
  const facts = [[fmtDur(totalTime(r)), "temps total"], [`${r.prepTime} min`, "préparation"], [r.cookTime ? fmtDur(r.cookTime) : "Aucune", "cuisson"]];
  if (r.waitTime) facts.push([`${r.waitTime} min`, "marinade ou repos"]);
  facts.push([`${r.calories}`, "kcal par pers. (est.)"], [`${r.protein} g`, "protéines (est.)"], [DIFF_LABEL[r.difficulty], "difficulté"]);
  const oos = outOfSeason(r), h = state.history[r.id];
  const where = sl ? `${DAYS[sl.day]} · ${MEAL_LABEL[sl.meal].toLowerCase()}${leftoverSlot ? " · restes" : ""}` : isMain(r) ? STYLE_LABEL[r.category] : COURSE_LABEL[r.course];
  const notes = [], bad = excludedBy(r, state.cfg), safe = t => !state.cfg.exclude.some(x => textExcluded(t, x));
  const tips = (r.tips || []).filter(safe), variants = (r.variants || []).filter(safe); /* pas de conseil citant un ingrédient exclu */
  if (bad) notes.push(`<p class="alert tone-err" role="alert"><span><strong>Contient un ingrédient que vous avez exclu :</strong> ${esc(bad)}.</span></p>`);
  if (double) notes.push(`<p class="alert tone-info"><span><strong>Quantités pour ${portions} portions :</strong> gardez la moitié pour demain midi, dans une boîte fermée au réfrigérateur dès que le plat a tiédi (moins de 2 heures). À consommer sous 3 jours.</span></p>`);
  if (leftoverSlot) notes.push(`<p class="alert tone-info"><span><strong>Restes :</strong> réchauffez jusqu'à ce que le plat soit bien chaud à cœur, en ajoutant un trait d'eau aux plats en sauce ou aux féculents. Les quantités ci-dessous sont celles de la recette d'origine, déjà cuisinée hier soir.</span></p>`);
  if (portions >= 5) notes.push(`<p class="alert tone-warn"><span><strong>${portions} portions :</strong> faites saisir viandes, poissons et légumes en plusieurs fois, ou dans deux poêles. Une poêle surchargée fait bouillir au lieu de dorer. Les temps de cuisson au four peuvent s'allonger de 5 à 10 minutes pour un plat plus rempli.</span></p>`);
  if (r.ahead) notes.push(`<p class="alert tone-info"><span><strong>À anticiper :</strong> ${esc(r.ahead)}</span></p>`);
  if (state.cfg.seasonal && oos.length) notes.push(`<p class="alert tone-warn"><span><strong>Hors saison en ${MONTHS[currentMonth() - 1]} :</strong> ${esc(oos.join(", "))}. Plus cher et moins goûteux : remplacez si possible par un légume de saison.</span></p>`);
  const pickMode = state.picker !== null && opener && opener.closest && opener.closest("#rgrid");
  const footer = `${favBtn(r.id, " fav-lg")}
    ${pickMode ? `<button type="button" class="btn btn-primary" data-assign="${r.id}">${ICON.calendar}<span>Mettre au planning</span></button>` : `<button type="button" class="btn btn-ghost" data-cook="${r.id}" data-portions="${portions}">${ICON.chef}<span>Mode cuisine</span></button>
    <button type="button" class="btn btn-primary" data-cooked="${r.id}">${ICON.done}<span class="lbl">${h && h.n ? `Cuisiné ${h.n} fois · encore` : "J'ai cuisiné ce plat"}</span></button>`}`;
  openModal({ opener, wide: true, footer, html: `
    <header class="rcp-hero" style="--c:${STYLE_COLOR[r.category]}">
      <span class="rcp-art" aria-hidden="true">${iconFor(r)}</span>
      <div class="rcp-head"><p class="eyebrow">${esc(where)}</p><h2 id="dlg-title">${esc(r.name)}</h2><div class="tags">${tags}</div>
        <p class="rcp-cost">${eur(r.costPerPerson * portions)} pour ${portions} ${plur(portions, "portion", "portions")} · ${eur(r.costPerPerson)} par personne</p></div>
      <button type="button" class="x-btn" data-close aria-label="Fermer la recette">${CLOSE}</button>
    </header>
    ${photoFigure(r)}
    <dl class="facts">${facts.map(([v, l]) => `<div class="fact"><dd>${v}</dd><dt>${l}</dt></div>`).join("")}</dl>
    ${notes.join("")}
    ${r.skills && r.skills.length ? `<section class="learn" aria-labelledby="learn-h"><h3 id="learn-h" class="eyebrow">Ce que vous allez apprendre</h3><ul>${r.skills.map(k => `<li>${esc(k)}</li>`).join("")}</ul></section>` : ""}
    <div class="rcp-cols">
      <section aria-labelledby="ing-h"><h3 id="ing-h">Ingrédients <span class="muted">· ${portions} ${plur(portions, "portion", "portions")}</span></h3><ul class="ing-list">${ing}</ul><p class="small muted">Sel et eau ne sont pas comptés. Le poivre n'apparaît que lorsqu'il est un ingrédient principal.</p></section>
      <section aria-labelledby="prep-h"><h3 id="prep-h">Préparation</h3><ol class="steps-tl">${r.instructions.map(s => { const [t, d] = splitStep(scaleStep(s, portions)); return `<li><div>${t ? `<strong class="step-title">${esc(t)}</strong>` : ""}<p>${esc(d)}</p></div></li>`; }).join("")}</ol>
        ${tips.length ? `<aside class="tips" aria-label="Astuces de chef"><p class="eyebrow">Astuces de chef</p><ul>${tips.map(t => `<li>${esc(t)}</li>`).join("")}</ul></aside>` : ""}
        ${variants.length ? `<aside class="tips" aria-label="Variantes et substitutions"><p class="eyebrow">Variantes et substitutions</p><ul>${variants.map(t => `<li>${esc(t)}</li>`).join("")}</ul></aside>` : ""}
        <p class="small muted">Matériel : ${esc(equip)}</p>
        <div class="rate-row"><span class="eyebrow">Votre note</span>${starsHTML(r.id)}</div></section>
    </div>` });
  const root = $("#modal-root");
  anim($(".rcp-art", root), [{ transform: "scale(.5) rotate(-20deg)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 800, delay: 120, easing: E_SPRING, fill: "backwards" });
  enter($$(".fact, .learn li, .ing-list li, .steps-tl li, .tips", root), { y: 10, delay: 200, step: 22, dur: 520 });
}
/* ---------- photos : image générée (img/l) ou photo perso stockée sur l'appareil (IndexedDB) ---------- */
const PHOTO_DB = "mijote-photos", PHOTO_STORE = "photos";
const photoDB = () => new Promise((res, rej) => {
  if (!window.indexedDB) return rej(new Error("indexedDB indisponible"));
  const q = indexedDB.open(PHOTO_DB, 1);
  q.onupgradeneeded = () => q.result.createObjectStore(PHOTO_STORE);
  q.onsuccess = () => res(q.result);
  q.onerror = () => rej(q.error);
});
const photoTx = (mode, fn) => photoDB().then(db => new Promise((res, rej) => {
  const tx = db.transaction(PHOTO_STORE, mode), st = tx.objectStore(PHOTO_STORE), out = fn(st);
  tx.oncomplete = () => { db.close(); res(out && out.result); };
  tx.onerror = tx.onabort = () => { db.close(); rej(tx.error); };
}));
function loadPhotos() {
  return photoDB().then(db => new Promise(res => {
    const out = [], q = db.transaction(PHOTO_STORE).objectStore(PHOTO_STORE).openCursor();
    q.onsuccess = () => { const c = q.result; if (c) { out.push([c.key, c.value]); c.continue(); } else { db.close(); res(out); } };
    q.onerror = () => { db.close(); res(out); };
  })).then(rows => { rows.forEach(([id, blob]) => userPhotos.set(id, URL.createObjectURL(blob))); }).catch(() => {});
}
function photoFigure(r) {
  const mine = userPhotos.has(r.id);
  return `<figure class="rcp-photo" data-photo-fig="${r.id}">
    <img class="art-img" data-rid="${r.id}" src="${artSrc(r, "l")}" alt="${mine ? "Votre photo de" : "Illustration de"} ${esc(r.name)}" decoding="async">
    <figcaption class="rcp-photo-bar">${mine ? "" : `<span class="rcp-photo-note">Illustration générée</span>`}
      <label class="chip chip-sm rcp-photo-btn"><input type="file" accept="image/*" class="sr-only" data-photo-in="${r.id}">${mine ? "Changer ma photo" : "Ma photo"}</label>
      ${mine ? `<button type="button" class="chip chip-sm rcp-photo-btn" data-photo-del="${r.id}">Retirer</button>` : ""}</figcaption></figure>`;
}
function refreshPhoto(rid) {
  const fig = $(`[data-photo-fig="${rid}"]`);
  if (fig) { const r = recipeById(rid); fig.outerHTML = photoFigure(r); const lbl = $(`[data-photo-fig="${rid}"] label`); if (lbl) lbl.focus?.(); }
}
async function resizeImage(file, max = 1000) {
  const bmp = await createImageBitmap(file, { imageOrientation: "from-image" });
  const k = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const cv = document.createElement("canvas");
  cv.width = Math.round(bmp.width * k); cv.height = Math.round(bmp.height * k);
  cv.getContext("2d").drawImage(bmp, 0, 0, cv.width, cv.height);
  bmp.close && bmp.close();
  const blob = await new Promise(r => cv.toBlob(r, "image/webp", 0.82));
  return blob && blob.type === "image/webp" ? blob : new Promise(r => cv.toBlob(r, "image/jpeg", 0.85));
}
document.addEventListener("error", e => { const t = e.target; if (t && t.classList && t.classList.contains("art-img")) { const fig = t.closest(".rcp-photo"); t.remove(); if (fig) fig.classList.add("no-img"); } }, true);
document.addEventListener("change", async e => {
  const inp = e.target.closest && e.target.closest("[data-photo-in]");
  if (!inp || !inp.files || !inp.files[0]) return;
  const rid = inp.dataset.photoIn;
  try {
    const blob = await resizeImage(inp.files[0]);
    await photoTx("readwrite", st => st.put(blob, rid));
    if (userPhotos.has(rid)) URL.revokeObjectURL(userPhotos.get(rid));
    userPhotos.set(rid, URL.createObjectURL(blob));
    refreshPhoto(rid); toast("Photo enregistrée sur cet appareil");
  } catch (err) { toast("Impossible d'enregistrer cette photo"); }
});
document.addEventListener("click", async e => {
  const b = e.target.closest && e.target.closest("[data-photo-del]");
  if (!b) return;
  const rid = b.dataset.photoDel;
  try { await photoTx("readwrite", st => st.delete(rid)); } catch (err) { /* ignore */ }
  if (userPhotos.has(rid)) { URL.revokeObjectURL(userPhotos.get(rid)); userPhotos.delete(rid); }
  refreshPhoto(rid); toast("Photo retirée");
});
function markCooked(rid, rating) {
  const before = levelFor(state.history);
  const h = state.history[rid] || { n: 0, last: 0, rating: 0 };
  const firstTime = !h.n;
  const recent = h.last && Date.now() - h.last < 3 * 3600e3;
  if (rating === undefined) { if (!recent) h.n += 1; h.last = Date.now(); }
  else { h.rating = rating; if (!h.n) { h.n = 1; h.last = Date.now(); } }
  state.history[rid] = h;
  persist();
  const after = levelFor(state.history);
  if (after.index > before.index) toast(`Niveau supérieur : vous êtes ${after.name}`, 4000);
  else if (firstTime) { const sk = recipeById(rid).skills || []; toast(sk.length ? `Techniques acquises : ${sk.slice(0, 2).join(", ")}${sk.length > 2 ? "…" : ""}` : "Recette ajoutée à votre progression"); }
  else if (rating === undefined) toast("Bien joué, c'est noté");
  return h;
}
function toggleFav(rid) {
  if (state.favorites.has(rid)) state.favorites.delete(rid); else state.favorites.add(rid);
  const on = state.favorites.has(rid);
  $$(`[data-fav="${rid}"]`).forEach(b => {
    b.classList.toggle("is-on", on);
    b.setAttribute("aria-pressed", on);
    b.setAttribute("aria-label", on ? "Retirer des favoris" : "Ajouter aux favoris");
    anim(b.querySelector("svg"), [{ transform: "scale(.6)" }, { transform: "scale(1.25)" }, { transform: "none" }], { duration: 500, easing: E_SPRING });
  });
  toast(on ? "Ajouté aux favoris : proposé plus souvent" : "Retiré des favoris");
  persist();
}
function startPicker(idx) {
  state.picker = idx;
  state.tab = "catalog";
  updateTabs();
  closeObservers();
  render({ intro: true });
  window.scrollTo({ top: 0 });
}
function assignFromPicker(rid) {
  const idx = state.picker, cfg = state.cfg;
  const before = planTicket(state.plan, cfg.people);
  assignSlot(state.plan, idx, rid);
  const after = planTicket(state.plan, cfg.people);
  state.picker = null;
  closeModal(true);
  state.tab = "plan";
  state.view = "plan";
  updateTabs();
  renderPlan({ intro: true });
  const li = $(`.meal[data-idx="${idx}"]`);
  if (li) { li.classList.remove("pre-reveal"); li.scrollIntoView({ block: "center", behavior: motionOff() ? "auto" : "smooth" }); anim(li, [{ boxShadow: "0 0 0 3px var(--accent)" }, { boxShadow: "0 0 0 0 transparent" }], { duration: 1400, easing: "ease-out" }); }
  const over = !gastroMode(cfg) && after > cfg.budget && after > before;
  toast(over ? `Ajouté au planning. Attention : budget dépassé de ${eur(after - cfg.budget)}` : "Ajouté au planning", 3400);
  persist();
}

