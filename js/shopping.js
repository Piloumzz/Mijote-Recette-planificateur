/* ----- liste de courses ----- */
function shoppingHeader() {
  const meals = state.plan.slots.filter(s => s.rid).length, P = state.cfg.people;
  return `Liste de courses Mijote${isRealStore() ? " (" + STORE_LABEL[state.cfg.store] + ")" : ""} : ${P} ${plur(P, "personne", "personnes")}, ${meals} repas`;
}
const RING_C = 2 * Math.PI * 26;
function updateChecked() {
  const keys = $$("[data-item]", $("#modal-root"));
  const n = keys.filter(k => k.checked).length, total = keys.length || 1;
  const el = $("#shop-count");
  if (el) el.textContent = `${n} sur ${keys.length} ${plur(keys.length, "article coché", "articles cochés")}`;
  const ring = $("#ring-fill");
  if (ring) ring.style.strokeDashoffset = String(RING_C * (1 - n / total));
  const pct = $("#ring-pct");
  if (pct) pct.textContent = Math.round((n / total) * 100) + "%";
}
const SRC_LABEL = { perso: "votre prix", releve: "relevé", estime: "estimé" };
const shopKey = key => { const k = key.lastIndexOf("|"); return [key.slice(0, k), key.slice(k + 1)]; };
const perUnit = (v, unit) => eur(Math.round(v * 100) / 100) + (unit === "g" ? " le kilo" : unit === "ml" ? " le litre" : ` par ${UNIT_LABEL[unit] || unit}`);
let shopEdit = null; /* article dont le prix est en cours de correction */

/* D'où vient le prix affiché : relevé daté, prix moyen ou prix saisi. */
function priceSource(item, unit) {
  const store = state.cfg.store, label = STORE_LABEL[store], info = priceInfo(item, unit, store, state.storeFixes), rec = info.rec;
  const out = [];
  if (info.src === "perso") out.push(`Votre prix : ${perUnit(info.price, unit)}.`);
  if (rec) {
    const [y, m] = rec[2].split("-");
    out.push(`Relevé chez ${label} : ${perUnit(rec[0], unit)}, ${rec[1] > 1 ? `médiane de ${rec[1]} prix, le dernier` : "un seul prix,"} en ${MONTHS[+m - 1]} ${y}${rec[3] ? `, converti avec un poids moyen de ${rec[3]} g pièce` : ""}.`);
  } else out.push(`Aucun relevé chez ${label}. Prix moyen en grande surface : ${perUnit(PRICES[item + "|" + unit], unit)}.`);
  return out.join(" ");
}
function fixForm(it) {
  const fix = state.storeFixes[state.cfg.store][it.key], bulk = byBulk(it.unit);
  const q = fix && fix.q ? fix.q : PACKS[it.item] ? PACKS[it.item][0] : bulk ? 1000 : 1;
  return `<form class="fix-form" id="fix-form" data-key="${esc(it.key)}">
    <p class="small muted">${esc(priceSource(it.item, it.unit))}</p>
    <div class="fix-fields">
      <label><span class="small strong">Prix payé (€)</span><input class="field" name="p" type="number" min="0.01" max="${FIX_LIMITS.price}" step="any" inputmode="decimal" required value="${fix && fix.p ? fix.p : ""}"></label>
      <label><span class="small strong">Pour quelle quantité (${esc(UNIT_LABEL[it.unit] || it.unit)})</span><input class="field" name="q" type="number" min="1" max="${FIX_LIMITS.qty}" step="any" inputmode="decimal" required value="${q}"></label>
    </div>
    <div class="fix-actions"><button type="submit" class="btn btn-primary btn-sm">Enregistrer</button>${fix && fix.out ? "" : '<button type="button" class="btn btn-ghost btn-sm" data-fix="out">Introuvable ici</button>'}${fix ? '<button type="button" class="btn btn-ghost btn-sm" data-fix="reset">Effacer ma correction</button>' : ""}</div>
  </form>`;
}
function shopRow(it) {
  const real = isRealStore(), open = real && shopEdit === it.key;
  return `<li><div class="shop-row"><label class="check"><input type="checkbox" class="vh" data-item="${esc(it.key)}" ${state.checked.has(it.key) ? "checked" : ""}><span class="tick" aria-hidden="true">${TICK}</span><span class="qty">${esc(it.qty)}</span><span class="txt">${esc(it.name)}${it.pack ? `<span class="pack">${esc(it.pack)}</span>` : ""}${it.hint ? `<span class="pack stock-hint">${esc(it.hint)}</span>` : ""}</span></label>${real
    ? `<button type="button" class="price-btn" data-price="${esc(it.key)}" aria-expanded="${open}" aria-label="${esc(`${it.name} : ${eur(Math.round(it.paid * 100) / 100)}, prix ${SRC_LABEL[it.src]}. Corriger`)}"><b>${eur(Math.round(it.paid * 100) / 100)}</b><span class="src" data-src="${it.src}">${SRC_LABEL[it.src]}</span></button>` : ""}</div>${open ? fixForm(it) : ""}</li>`;
}
function shopBody() {
  const groups = buildShopping(state.plan, state.cfg.people, { store: state.cfg.store, fixes: state.storeFixes, exclude: state.cfg.exclude });
  state.shop = groups;
  const main = groups.filter(g => g.aisle !== "Placard"), pantry = groups.find(g => g.aisle === "Placard");
  const items = main.flatMap(g => g.items), total = items.length;
  const meals = state.plan.slots.filter(s => s.rid).length, P = state.cfg.people, real = isRealStore();
  const sum = items.reduce((s, it) => s + it.paid, 0), sure = items.reduce((s, it) => s + (it.src === "estime" ? 0 : it.paid), 0);
  return `
    <header class="shop-head">
      <div class="ring" aria-hidden="true"><svg viewBox="0 0 64 64" width="64" height="64"><circle cx="32" cy="32" r="26" class="ring-track"/><circle cx="32" cy="32" r="26" class="ring-fill" id="ring-fill" stroke-dasharray="${RING_C}" stroke-dashoffset="${RING_C}"/></svg><b id="ring-pct">0%</b></div>
      <div class="shop-title"><h2 id="dlg-title">Liste de courses</h2><p class="muted small">${total} ${plur(total, "article", "articles")} · ${meals} repas · ${P} ${plur(P, "personne", "personnes")}</p><p id="shop-count" class="small strong" aria-live="polite"></p></div>
      <button type="button" class="x-btn" data-close aria-label="Fermer la liste de courses">${CLOSE}</button>
    </header>
    <section class="shop-store" aria-label="Magasin et total">
      ${storeSeg()}
      <p class="shop-total" role="status"><span>Ticket estimé${real ? " chez " + esc(STORE_LABEL[state.cfg.store]) : ""}</span><b>${eur(Math.round(planTicket(state.plan, P) * 100) / 100)}</b></p>
      <p class="small muted">${real ? `${sum ? Math.round(sure / sum * 100) : 0} % du montant hors placard vient de prix relevés ou saisis par vous, le reste est estimé. Touchez un prix pour le corriger. ` : ""}Calculé en paquets entiers. Le placard n'est compté que pour les quantités utilisées : prévoyez plus s'il vous manque des épices ou de l'huile. Ce que vous avez déjà chez vous n'est pas déduit.</p>
    </section>
    ${main.map(g => `
      <section class="aisle${g.aisle === ELSEWHERE ? " aisle-check" : ""}" aria-label="${esc(g.aisle)}" style="--c:${AISLE_COLOR[g.aisle]}">
        <h3 class="aisle-title"><span><i></i>${esc(g.aisle)}</span><span>${g.items.length}</span></h3>
        ${g.aisle === ELSEWHERE ? `<p class="small muted pantry-note">Disponibilité estimée, pas un inventaire du magasin. Si l'article est en rayon, saisissez son prix : il rejoindra la liste normale.</p>` : ""}
        <ul>${g.items.map(shopRow).join("")}</ul>
      </section>`).join("")}
    ${pantry ? `<section class="aisle pantry" aria-label="Placard" style="--c:${AISLE_COLOR.Placard}">
      <h3 class="aisle-title"><span><i></i>Placard : à vérifier</span><span>${pantry.items.length}</span></h3>
      <p class="small muted pantry-note">Épices, huiles et condiments : cochez ce que vous avez déjà. Mijote s'en souvient pour les semaines suivantes et les retire de la liste partagée.</p>
      <ul class="pantry-grid">${pantry.items.map(it => `<li><label class="check check-sm"><input type="checkbox" class="vh" data-pantry="${esc(it.item)}" ${state.pantry.has(it.item) ? "checked" : ""}><span class="tick" aria-hidden="true">${TICK}</span><span class="txt">${esc(it.name)}${it.hint ? `<span class="pack stock-hint">${esc(it.hint)}</span>` : ""}</span></label></li>`).join("")}</ul>
    </section>` : ""}
    ${real ? '<p class="small muted shop-credit">Prix relevés : Open Prices (prices.openfoodfacts.org), projet Open Food Facts, licence ODbL.</p>' : ""}
    <div id="copy-fallback" class="copy-fallback" hidden><label for="copy-area" class="small muted">Copie automatique impossible : sélectionnez et copiez ce texte.</label><textarea id="copy-area" rows="8" readonly></textarea></div>`;
}
function openShopping(opener) {
  const canShare = !!navigator.share;
  shopEdit = null;
  openModal({ opener, html: shopBody(),
    footer: `<button type="button" class="btn btn-ghost" data-close>Fermer</button>${canShare ? `<button type="button" class="btn btn-ghost" id="share-btn">${ICON.share}<span>Partager</span></button>` : ""}<button type="button" class="btn btn-primary" id="copy-btn">${ICON.copy}<span class="lbl">Copier la liste</span></button>` });
  requestAnimationFrame(() => requestAnimationFrame(updateChecked));
  enter($$("#modal-root .aisle"), { y: 14, delay: 180, step: 70, dur: 620 });
}
/* Redessine la liste ouverte sans perdre la position de lecture ni le focus clavier. */
function refreshShopping(focus) {
  const box = $("#modal-root .sheet-scroll"), y = box.scrollTop;
  box.innerHTML = shopBody();
  box.scrollTop = y;
  updateChecked();
  const el = focus && focus();
  if (el) { el.focus({ preventScroll: true }); el.scrollIntoView({ block: "nearest" }); }
}
const priceBtn = key => $$("#modal-root [data-price]").find(b => b.dataset.price === key);
/* Les prix ont changé : le planning affiché derrière la liste doit suivre. */
function refreshPlanPrices() {
  if (state.tab !== "plan" || state.view !== "plan" || !$("#plan")) return;
  const prev = { cost: $("#s-cost").dataset.v, kcal: $("#s-kcal").dataset.v, prot: $("#s-prot").dataset.v, bar: $("#s-bar").style.width }, y = window.scrollY;
  renderPlan({ prev });
  window.scrollTo(0, y);
  if (modal) modal.opener = $("#btn-shop");
}
function saveFix(key, fix) {
  const fixes = state.storeFixes[state.cfg.store];
  if (fix) fixes[key] = fix; else delete fixes[key];
  state.storeFixes = sanitizeFixes(state.storeFixes);
  applyStore(state.cfg.store, state.storeFixes);
  shopEdit = null;
  persist();
  refreshPlanPrices();
  refreshShopping(() => priceBtn(key));
  const name = shopKey(key)[0], label = STORE_LABEL[state.cfg.store];
  toast(!fix ? `${name} : correction effacée` : fix.out ? `${name} : noté introuvable chez ${label}` : `${name} : prix enregistré pour ${label}`);
}
async function copyText(text) {
  try { if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); return true; } } catch (e) { /* repli */ }
  try {
    const ta = document.createElement("textarea");
    ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return ok;
  } catch (e) { return false; }
}
const listText = () => shoppingText(state.shop, state.checked, state.pantry, shoppingHeader());
async function copyShopping() {
  const text = listText(), btn = $("#copy-btn");
  if (await copyText(text)) {
    toast("Liste copiée dans le presse-papiers");
    if (btn) { setLabel(btn, "Copiée"); setTimeout(() => { if (document.contains(btn)) setLabel(btn, "Copier la liste"); }, 1800); }
    return;
  }
  const box = $("#copy-fallback"), area = $("#copy-area");
  box.hidden = false; area.value = text; area.focus(); area.select();
}
async function shareShopping() {
  try { await navigator.share({ title: "Liste de courses Mijote", text: listText() }); } catch (e) { /* annulé */ }
}

