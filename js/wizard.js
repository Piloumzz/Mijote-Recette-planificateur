/* ============================================================
   FORMULAIRE
   ============================================================ */
const STEP_TITLES = ["Jours et repas", "Personnes", "Styles", "Régimes", "Équipements", "Budget et niveau"];
const STEP_HEAD = [
  ["Quels jours planifier ?", "Cochez les jours, puis choisissez le ou les repas. Les restes du dîner peuvent devenir le déjeuner du lendemain."],
  ["Pour combien de personnes ?", "Les quantités de chaque recette s'adaptent automatiquement."],
  ["Quels styles de cuisine ?", "Choisissez-en plusieurs. La gamme Gastronomique n'apparaît que si vous la cochez, et rend le budget indicatif."],
  ["Des restrictions alimentaires ?", "Ces filtres sont stricts : une recette qui ne les respecte pas n'est jamais proposée. Vous pouvez aussi exclure des ingrédients."],
  ["De quel matériel disposez-vous ?", "Seules les recettes réalisables avec votre équipement sont proposées."],
  ["Budget et niveau", "Le budget couvre le ticket de caisse estimé, en paquets entiers. Le niveau adaptatif propose un défi par semaine et monte avec vous."]
];
function wizardShell() {
  $("#view").innerHTML = `
    <div class="wizard" id="wizard">
      <aside class="wz-side">
        <p class="eyebrow">Planificateur de repas</p>
        <p class="wz-title">Planifiez votre <em>semaine</em></p>
        <p class="wz-lead">Six questions, une semaine de repas et la liste de courses qui va avec.</p>
        <nav aria-label="Étapes du formulaire"><div class="stepper" id="stepper"><span class="stepper-pill" aria-hidden="true"></span>
          <ol>${STEP_TITLES.map((t, k) => `<li><button type="button" class="step" data-goto="${k}"><span class="step-n">${k + 1}</span><span class="step-txt"><span class="step-t">${t}</span><span class="step-v"></span></span></button></li>`).join("")}</ol>
        </div></nav>
        ${state.plan ? `<button type="button" class="btn btn-ghost btn-sm back-plan" data-action="back-plan">${ICON.left}<span>Revenir au planning</span></button>` : ""}
      </aside>
      <section class="wz-main card" aria-labelledby="step-title">
        <div class="wz-head"><span class="eyebrow" id="step-count"></span>
          <div class="progress" role="progressbar" aria-label="Progression du formulaire" aria-valuemin="1" aria-valuemax="6"><span id="progress-fill"></span></div></div>
        <div class="stage" id="stage"></div>
        <div class="wz-nav">
          <button type="button" id="back" class="btn btn-ghost">${ICON.left}<span>Retour</span></button>
          <button type="button" id="next" class="btn btn-primary"><span class="lbl">Continuer</span><span class="arrow">${ICON.right}</span></button>
        </div>
      </section>
    </div>`;
}
function stepValues() {
  const c = state.cfg, nD = Object.keys(c.days).filter(k => c.days[k]).length;
  const slots = slotList(c.days, c.leftovers), cooked = cookedSlots(slots).length;
  const lvl = c.level === "adaptive" ? `adaptatif (${levelFor(state.history).name.toLowerCase()})` : c.level === "all" ? "tous niveaux" : DIFF_LABEL[+c.level].toLowerCase();
  return [
    nD ? `${nD} ${plur(nD, "jour", "jours")} · ${slots.length} repas${c.leftovers && cooked < slots.length ? `, ${cooked} à cuisiner` : ""}` : "À choisir",
    `${c.people} ${plur(c.people, "personne", "personnes")}`,
    c.styles.length ? (c.styles.length === 1 ? STYLE_LABEL[c.styles[0]] : `${c.styles.length} styles`) : "Tous les styles",
    (c.diets.length ? (c.diets.length === 1 ? DIET_LABEL[c.diets[0]] : `${c.diets.length} restrictions`) : "Aucune restriction") + (c.exclude.length ? ` · ${c.exclude.length} exclu${c.exclude.length > 1 ? "s" : ""}` : ""),
    `${c.equip.length} ${plur(c.equip.length, "appareil", "appareils")}`,
    `${eur(c.budget)}${gastroMode(c) ? " indicatif" : ""} · ${lvl}${c.store !== "moyenne" ? " · " + STORE_LABEL[c.store] : ""}`
  ];
}
function updateStepValues() {
  const v = stepValues();
  $$("#stepper .step-v").forEach((el, k) => { if (el.textContent !== v[k]) el.textContent = v[k]; });
}
function placeStepPill(instant) {
  const cur = $("#stepper .step.is-current"), pill = $("#stepper .stepper-pill");
  if (!cur || !pill) return;
  movePill(pill, cur, instant || !pill.dataset.ready);
  pill.dataset.ready = "1";
  centerInTrack($("#stepper"), cur);
}
function stripPane(p) {
  p.querySelectorAll("*").forEach(n => Array.from(n.attributes).forEach(a => {
    if (a.name === "id" || a.name === "name" || a.name === "for" || (a.name.startsWith("data-") && a.name !== "data-m")) n.removeAttribute(a.name);
  }));
  p.inert = true;
  p.setAttribute("aria-hidden", "true");
}
function swapPane(stage, html, dir) {
  Array.from(stage.children).slice(0, -1).forEach(c => c.remove());
  const old = stage.lastElementChild;
  const pane = document.createElement("div");
  pane.className = "pane";
  pane.innerHTML = html;
  if (!old || !dir || motionOff()) { stage.replaceChildren(pane); return pane; }
  const h0 = stage.offsetHeight, box = { top: old.offsetTop, left: old.offsetLeft, width: old.offsetWidth };
  stripPane(old);
  old.style.cssText = `position:absolute;top:${box.top}px;left:${box.left}px;width:${box.width}px`;
  stage.appendChild(pane);
  anim(stage, [{ height: h0 + "px" }, { height: stage.offsetHeight + "px" }], { duration: 560, easing: E_OUT });
  anim(old, [{ opacity: 1, transform: "none", filter: "blur(0)" }, { opacity: 0, transform: `translateX(${-dir * 56}px)`, filter: "blur(5px)" }], { duration: 280, easing: E_IN, fill: "forwards" }).finished.then(() => old.remove(), () => old.remove());
  anim(pane, [{ opacity: 0, transform: `translateX(${dir * 80}px)` }, { opacity: 1, transform: "none" }], { duration: 680, delay: 90, easing: E_OUT, fill: "backwards" });
  return pane;
}
const STEP_FN = () => [stepDays, stepPeople, stepStyles, stepDiets, stepEquip, stepBudget];
const SYNC_FN = () => [syncDays, syncPeople, syncPool, syncDiets, syncPool, syncBudget];
function paneHTML(s) {
  return `<h1 id="step-title" class="pane-title" tabindex="-1">${STEP_HEAD[s][0]}</h1><p class="pane-desc">${STEP_HEAD[s][1]}</p><div class="pane-body">${STEP_FN()[s]()}</div>`;
}
function updateWizard(dir = 0) {
  const s = state.step;
  if (!$("#wizard")) wizardShell();
  $$("#stepper .step").forEach((b, k) => {
    b.classList.toggle("is-current", k === s);
    b.classList.toggle("is-done", k < s);
    if (k === s) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current");
    b.querySelector(".step-n").innerHTML = k < s ? TICK : String(k + 1);
  });
  $("#step-count").textContent = `Étape ${s + 1} sur 6`;
  $(".wz-head .progress").setAttribute("aria-valuenow", s + 1);
  $("#progress-fill").style.width = ((s + 1) / 6) * 100 + "%";
  const back = $("#back");
  back.disabled = s === 0;
  back.classList.toggle("is-hidden", s === 0);
  const next = $("#next");
  next.classList.toggle("btn-final", s === 5);
  next.classList.toggle("btn-primary", s !== 5);
  next.querySelector(".arrow").innerHTML = s === 5 ? ICON.sparkle : ICON.right;
  setLabel(next, s === 5 ? "Générer le planning" : "Continuer");
  const pane = swapPane($("#stage"), paneHTML(s), dir);
  SYNC_FN()[s]();
  updateStepValues();
  requestAnimationFrame(() => placeStepPill());
  enter($$(".pane-body > *:not(.days-list):not(.opts), .days-list > li, .opts > *", pane), { y: 14, delay: dir ? 160 : 220, step: 32, dur: 600 });
  updateNav();
  return pane;
}
function optCard(attr, id, title, desc, checked, icon, color) {
  return `<label class="opt"${color ? ` style="--c:${color}"` : ""}><input type="checkbox" class="vh" ${attr}="${id}" ${checked ? "checked" : ""}><span class="opt-body">${icon ? `<span class="opt-ico" aria-hidden="true">${icon}</span>` : ""}<span class="opt-txt"><span class="opt-title">${title}</span><span class="opt-desc">${desc}</span></span><span class="tick" aria-hidden="true">${TICK}</span></span></label>`;
}
function switchRow(id, title, desc, on) {
  return `<label class="switch-row"><span class="sw-txt"><span class="opt-title">${title}</span><span class="opt-desc">${desc}</span></span><input type="checkbox" class="vh" role="switch" id="${id}" ${on ? "checked" : ""}><span class="switch" aria-hidden="true"><i></i></span></label>`;
}

/* ----- étape 1 : jours ----- */
function stepDays() {
  const meals = [["lunch", "Déjeuner"], ["dinner", "Dîner"], ["both", "Les deux"]];
  return `
    <div class="quick" role="group" aria-label="Sélection rapide des jours">
      <button type="button" class="chip" data-quick="all">Tous les jours</button>
      <button type="button" class="chip" data-quick="week">Semaine</button>
      <button type="button" class="chip" data-quick="weekend">Week-end</button>
      <button type="button" class="chip" data-quick="none">Tout décocher</button>
    </div>
    <ul class="days-list">${DAYS.map((d, k) => `
      <li class="dayrow" data-row="${k}">
        <label class="day-chk"><input type="checkbox" class="vh" data-day="${k}"><span class="tick" aria-hidden="true">${TICK}</span><span>${d}</span></label>
        <div class="seg-wrap"><div class="seg-clip"><div class="seg" role="radiogroup" aria-label="Repas du ${d.toLowerCase()}"><span class="seg-thumb" aria-hidden="true"></span>
          ${meals.map(([v, l]) => `<label><input type="radio" class="vh" name="meal-${k}" value="${v}" data-meal="${k}"><span>${l}</span></label>`).join("")}
        </div></div></div>
      </li>`).join("")}
    </ul>
    <div class="bulk" role="group" aria-label="Appliquer un type de repas à tous les jours cochés"><span>Même repas pour tous les jours cochés</span>
      <div class="bulk-btns"><button type="button" class="chip" data-bulk="lunch">Déjeuner</button><button type="button" class="chip" data-bulk="dinner">Dîner</button><button type="button" class="chip" data-bulk="both">Les deux</button></div></div>
    ${switchRow("sw-leftovers", "Restes pour le midi", "Le dîner est cuisiné en double : la moitié devient le déjeuner du lendemain. Moins de cuisine, moins de dépenses.", state.cfg.leftovers)}
    <p id="days-summary" class="summary" aria-live="polite"></p>`;
}
function syncDays() {
  const days = state.cfg.days;
  DAYS.forEach((_, k) => {
    const row = $(`[data-row="${k}"]`);
    if (!row) return;
    const on = !!days[k];
    row.classList.toggle("is-on", on);
    row.dataset.m = on ? days[k] : "";
    $(`[data-day="${k}"]`).checked = on;
    $$(`[data-meal="${k}"]`).forEach(r => { r.checked = on && r.value === days[k]; });
  });
  const keys = Object.keys(days).filter(k => days[k]).map(Number).sort().join(",");
  const presets = { all: "0,1,2,3,4,5,6", week: "0,1,2,3,4", weekend: "5,6", none: "" };
  $$("[data-quick]").forEach(b => b.classList.toggle("is-active", presets[b.dataset.quick] === keys));
  const vals = Object.values(days).filter(Boolean);
  $$("[data-bulk]").forEach(b => b.classList.toggle("is-active", vals.length > 0 && vals.every(v => v === b.dataset.bulk)));
  const slots = slotList(days, state.cfg.leftovers), cooked = cookedSlots(slots).length, left = slots.length - cooked;
  const sum = $("#days-summary");
  sum.classList.toggle("is-empty", !vals.length);
  sum.innerHTML = vals.length
    ? `${ICON.done}<span>${vals.length} ${plur(vals.length, "jour", "jours")}, ${slots.length} repas${left ? `, dont ${left} ${plur(left, "déjeuner", "déjeuners")} de restes : ${cooked} à cuisiner` : ""}</span>`
    : `${ICON.alert}<span>Aucun jour sélectionné : cochez au moins un jour pour continuer.</span>`;
  if (state.cfg.leftovers && vals.length && !left) sum.innerHTML += `<span class="muted small sum-note">Les restes s'appliquent quand un déjeuner suit le dîner de la veille : cochez « Les deux » sur des jours consécutifs.</span>`;
  updateStepValues();
  updateNav();
}

/* ----- étape 2 : personnes ----- */
function stepPeople() {
  return `
    <div class="people">
      <button type="button" class="round" data-people="-1" aria-label="Retirer une personne"><span aria-hidden="true">−</span></button>
      <div><div class="num-window"><label for="people-input" class="sr-only">Nombre de personnes (1 à 8)</label>
        <input id="people-input" class="num-input" type="number" min="1" max="8" step="1" inputmode="numeric" value="${state.cfg.people}"></div>
        <p class="people-label" id="people-label"></p></div>
      <button type="button" class="round" data-people="1" aria-label="Ajouter une personne"><span aria-hidden="true">+</span></button>
    </div>
    <div class="plates" aria-hidden="true">${Array.from({ length: 8 }, (_, k) => `<span class="plate" style="--k:${k}"></span>`).join("")}</div>
    <p id="people-hint" class="hint" aria-live="polite"></p>`;
}
function syncPeople() {
  const P = state.cfg.people, N = cookedSlots(slotList(state.cfg.days, state.cfg.leftovers)).length;
  $("#people-label").textContent = plur(P, "personne", "personnes");
  $('[data-people="-1"]').disabled = P <= 1;
  $('[data-people="1"]').disabled = P >= 8;
  $$(".plate").forEach((d, k) => d.classList.toggle("on", k < P));
  $("#people-hint").innerHTML = `150 g de poulet par personne deviennent <strong>${FR.format(150 * P)} g</strong>. Sur ${N} ${plur(N, "repas cuisiné", "repas cuisinés")}, cela fait <strong>${N * P * (state.cfg.leftovers ? 1 : 1)} portions</strong> à préparer${state.cfg.leftovers ? ", plus les restes" : ""}.${P >= 5 ? " À partir de 5 personnes, les cuissons à la poêle se font en plusieurs fois : les fiches vous le rappelleront." : ""}`;
  updateStepValues();
}
function setPeople(v) {
  const old = state.cfg.people;
  state.cfg.people = Math.min(8, Math.max(1, v));
  const inp = $("#people-input");
  if (inp && document.activeElement !== inp) {
    inp.value = state.cfg.people;
    if (old !== state.cfg.people) { const d = state.cfg.people > old ? 1 : -1; anim(inp, [{ transform: `translateY(${d * 45}%)`, opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 520, easing: E_OUT }); }
  }
  syncPeople();
}

/* ----- étapes 3 à 5 ----- */
function poolInfo() {
  const cfg = state.cfg, N = cookedSlots(slotList(cfg.days, cfg.leftovers)).length, pool = poolFor(cfg), n = pool.length;
  if (n === 0) {
    const h = relaxHints(cfg);
    return { cls: "err", html: `<strong>Aucune recette ne correspond à ces filtres.</strong> ${h.length ? "Essayez de " + h.map(x => `${x.label} (${x.count} recettes)`).join(", ou de ") + "." : "Retirez un filtre pour élargir le choix."}` };
  }
  if (n < N) {
    const h = relaxHints(cfg);
    return { cls: "warn", html: `<strong>${n} ${plur(n, "recette compatible", "recettes compatibles")} pour ${N} repas à cuisiner.</strong> Une recette n'est jamais proposée deux fois : ${N - n} ${plur(N - n, "repas resterait vide", "repas resteraient vides")}.${h.length ? " Pour élargir : " + h.map(x => `${x.label} (${x.count} recettes)`).join(", ") + "." : ""}` };
  }
  if (cfg.styles.length) {
    const s = pool.filter(r => prefersStyle(r, cfg)).length;
    if (s < N) return { cls: "warn", html: `<strong>${n} recettes compatibles, dont ${s} dans les styles choisis.</strong> D'autres styles compléteront le planning.` };
    return { cls: "info", html: `<strong>${n} recettes compatibles</strong>, dont ${s} dans les styles choisis.` };
  }
  return { cls: "info", html: `<strong>${n} recettes compatibles</strong> avec vos filtres et votre matériel.` };
}
function syncPool() {
  const el = $("#pool");
  if (el) {
    const p = poolInfo(), html = `<span>${p.html}</span>`;
    el.className = "pool tone-" + p.cls;
    if (el.innerHTML !== html) { const first = !el.innerHTML; el.innerHTML = html; if (!first) anim(el, [{ transform: "scale(.985)" }, { transform: "none" }], { duration: 450, easing: E_SPRING }); }
  }
  updateStepValues();
  updateNav();
}
const poolBox = '<div id="pool" class="pool tone-info" role="status" aria-live="polite"></div>';
function stepStyles() {
  return `<div class="opts">${STYLES.map(s => optCard("data-style", s.id, s.label, s.desc, state.cfg.styles.includes(s.id), s.id === "gastronomique" ? ICON.sparkle : '<span class="cat-dot"></span>', STYLE_COLOR[s.id])).join("")}</div>${poolBox}`;
}
const EXCLUDE_SUGGEST = ["Coriandre", "Champignons", "Olives", "Câpres", "Aubergine", "Chou-fleur", "Avocat", "Fromage", "Alcool"];
function stepDiets() {
  const none = optCard("data-diet", "none", "Aucune", "Pas de restriction particulière", state.cfg.diets.length === 0);
  return `<div class="opts">${none}${DIETS.map(d => optCard("data-diet", d.id, d.label, d.desc, state.cfg.diets.includes(d.id))).join("")}</div>
    <div class="exclude">
      <label for="ex-input" class="opt-title">Ingrédients à exclure</label>
      <p class="opt-desc">Toute recette qui en contient est écartée. Un ingrédient (coriandre), une famille (fromage, porc) ou un allergène.</p>
      <form class="ex-form" id="ex-form"><input id="ex-input" class="field" type="text" autocomplete="off" placeholder="Coriandre" maxlength="40"><button type="submit" class="btn btn-ghost btn-sm">Exclure</button></form>
      <div class="ex-chips" id="ex-chips"></div>
      <ul class="ex-detail" id="ex-detail"></ul>
      <div class="ex-suggest" id="ex-allergens"></div>
      <div class="ex-suggest" id="ex-suggest"></div>
      <p class="alert tone-warn"><span><strong>Allergie : vérifiez toujours les étiquettes.</strong> Mijote compare les ingrédients à une liste établie à la main. Il ne connaît ni les traces, ni la composition exacte des marques, et ne remplace pas un avis médical.</span></p>
    </div>${poolBox}`;
}
function syncDiets() {
  const chips = $("#ex-chips"), sug = $("#ex-suggest"), detail = $("#ex-detail"), alg = $("#ex-allergens");
  const taken = new Set(state.cfg.exclude.map(exclusionKey)), free = l => !taken.has(exclusionKey(l));
  const addChip = l => `<button type="button" class="chip chip-sm" data-exclude="${esc(l)}">+ ${esc(l)}</button>`;
  if (chips) chips.innerHTML = state.cfg.exclude.map(x => `<button type="button" class="chip ${exclusion(x).known ? "is-active" : "is-unknown"}" data-unexclude="${esc(x)}" aria-label="Ne plus exclure ${esc(x)}">${esc(x)} ${CLOSE}</button>`).join("");
  if (sug) {
    const left = EXCLUDE_SUGGEST.filter(free), algs = ALLERGENS.map(a => a.label).filter(free);
    sug.innerHTML = left.length ? `<span class="muted small">Suggestions :</span> ` + left.map(addChip).join("") : "";
    alg.innerHTML = algs.length ? `<span class="muted small">Allergènes :</span> ` + algs.map(addChip).join("") : "";
    /* Dire exactement ce qui est écarté : l'utilisateur doit pouvoir repérer un oubli. */
    detail.innerHTML = state.cfg.exclude.map(x => {
      const e = exclusion(x);
      if (!e.known) return `<li class="ex-bad"><strong>${esc(x)} : non reconnu, rien n'est écarté.</strong> Vérifiez l'orthographe ou choisissez un allergène ci-dessous.</li>`;
      return `<li><strong>${esc(x)}</strong> : ${e.items.length ? esc(e.items.join(", ")) : "aucun ingrédient du catalogue n'en contient habituellement"}</li>`;
    }).join("");
  }
  syncPool();
}
function stepEquip() {
  return `<div class="opts">${EQUIP.map(e => optCard("data-equip", e.id, e.label, e.desc, state.cfg.equip.includes(e.id), EQUIP_ICON[e.id])).join("")}</div>${poolBox}`;
}

/* ----- choix de l'enseigne (étape budget et liste de courses) ----- */
const isRealStore = () => STORE_IDS.includes(state.cfg.store);
/* De vrais boutons, pas des cases radio masquées : même comportement au doigt dans tous les navigateurs. */
const storeSeg = () => `<div class="stores" role="group" aria-label="Magasin où vous faites vos courses">${STORES.map(x => `<button type="button" class="store-btn" data-store="${x.id}" aria-pressed="${state.cfg.store === x.id}">${esc(x.label)}</button>`).join("")}</div>`;
/* Ce que le magasin choisi change pour ce planning : total et articles à trouver ailleurs. */
function storeResult() {
  const label = STORE_LABEL[state.cfg.store], total = eur(Math.round(planTicket(state.plan, state.cfg.people) * 100) / 100);
  if (!isRealStore()) return `<p class="store-result"><strong>Prix moyens : ${total}</strong> pour la semaine. Choisissez votre magasin pour utiliser ses prix.</p>`;
  const groups = buildShopping(state.plan, state.cfg.people, { store: state.cfg.store, fixes: state.storeFixes, exclude: state.cfg.exclude });
  const items = groups.filter(g => g.aisle !== "Placard").flatMap(g => g.items), known = items.filter(i => i.src !== "estime").length;
  const check = items.filter(i => i.stock !== "courant").map(i => i.name);
  return `<p class="store-result"><strong>${esc(label)} : ${total}</strong> pour la semaine. ${known} ${plur(known, "article a un prix", "articles ont un prix")} ${esc(label)} sur ${items.length}, les autres sont au prix moyen.</p>
    <p class="small muted">${check.length ? `À vérifier ou à acheter ailleurs : ${esc(check.join(", "))}.` : "Tous les articles sont habituellement en rayon."} Vos repas ne changent pas.</p>`;
}
function storeNote() {
  if (!isRealStore()) return "Prix moyens en grande surface. Choisissez une enseigne pour utiliser ses prix, dans le budget comme dans la liste de courses.";
  const n = Object.keys(STORE_PRICES[state.cfg.store]).length, all = Object.keys(PRICES).length, mine = Object.values(state.storeFixes[state.cfg.store]).filter(f => !f.out).length;
  return `${STORE_LABEL[state.cfg.store]} : ${n} prix relevés sur ${all}${mine ? `, ${mine} ${plur(mine, "saisi", "saisis")} par vous` : ""}. Le reste est estimé au prix moyen. Vous pouvez corriger chaque prix dans la liste de courses.`;
}
function setStore(id) {
  if (!STORE_LABEL[id]) return;
  state.cfg.store = id;
  applyStore(id, state.storeFixes);
  persist();
}

/* ----- étape 6 : budget et niveau ----- */
function stepBudget() {
  const b = state.cfg.budget, lvl = levelFor(state.history);
  const levels = [["adaptive", "Adaptatif"], ["1", "Facile"], ["2", "Intermédiaire"], ["all", "Tous niveaux"]];
  return `
    <div class="budget-top">
      <div><label for="budget-num" class="eyebrow">Budget hebdomadaire total</label>
        <div class="money"><input id="budget-num" type="number" min="20" max="400" step="1" inputmode="numeric" value="${b}"><span class="cur" aria-hidden="true">€</span></div></div>
      <div class="presets" id="presets" role="group" aria-label="Budgets suggérés selon vos repas"></div>
    </div>
    <div><label for="budget-range" class="sr-only">Curseur du budget, de 20 à 400 euros</label>
      <input id="budget-range" class="range" type="range" min="20" max="400" step="5" value="${b}">
      <div class="range-scale" aria-hidden="true"><span>20 €</span><span>400 €</span></div></div>
    <div class="per-card">
      <p class="muted small" id="b-meals"></p>
      <div class="per-line" aria-live="polite"><span class="per-num" id="b-per" data-v="0">0 €</span><span class="muted">par personne et par repas</span><span class="level" id="b-level"></span></div>
      <div class="gauge" aria-hidden="true"><i class="g1"></i><i class="g2"></i><i class="g3"></i><span class="marker" id="b-marker"></span></div>
      <div class="gauge-labels" aria-hidden="true"><span style="left:0">0 €</span><span style="left:30%">3 €</span><span style="left:60%">6 €</span><span style="left:100%">10 € et plus</span></div>
      <p id="b-text" class="b-text"></p>
      <p id="b-warn" class="alert tone-warn" role="status" hidden></p>
      <p id="b-gastro" class="alert tone-info" hidden><span><strong>Gamme gastronomique cochée :</strong> le budget devient indicatif, le planning privilégie la qualité. Le coût réel reste affiché.</span></p>
    </div>
    <div class="prefs">
      <p class="eyebrow">Magasin</p>
      ${storeSeg()}
      <p class="opt-desc" id="store-desc">${esc(storeNote())}</p>
    </div>
    <div class="prefs">
      <p class="eyebrow">Niveau de cuisine</p>
      <div class="seg seg-level" role="radiogroup" aria-label="Niveau de difficulté proposé" data-lv="${esc(state.cfg.level)}"><span class="seg-thumb" aria-hidden="true"></span>
        ${levels.map(([v, l]) => `<label><input type="radio" class="vh" name="level" value="${v}" data-level ${state.cfg.level === v ? "checked" : ""}><span>${l}</span></label>`).join("")}</div>
      <p class="opt-desc" id="level-desc">Adaptatif : vous êtes <strong>${lvl.name}</strong> (${lvl.cooked} ${plur(lvl.cooked, "recette cuisinée", "recettes cuisinées")}). Le planning reste à votre niveau, avec un défi d'un cran au-dessus chaque semaine.</p>
      ${switchRow("sw-season", "Privilégier les produits de saison", `Nous sommes en ${MONTHS[currentMonth() - 1]} : les recettes à base de légumes hors saison passent après les autres.`, state.cfg.seasonal)}
    </div>
    ${poolBox}`;
}
/* Recalculé seulement si autre chose que le budget change : le curseur appelle syncBudget à chaque pas. */
let cheapCache = { key: "", v: 0 };
function weekMinimum() {
  const { budget, ...rest } = state.cfg, key = JSON.stringify([rest, state.storeFixes]);
  if (cheapCache.key !== key) cheapCache = { key, v: cheapestTicket(state.cfg) };
  return cheapCache.v;
}
function budgetPresets() {
  const n = Math.max(1, slotList(state.cfg.days, state.cfg.leftovers).length) * state.cfg.people;
  const clamp = v => Math.min(400, Math.max(20, Math.ceil(v / 5) * 5)), min = weekMinimum();
  /* Seul ou pour peu de repas, les paquets entiers pèsent plus que le prix par portion. */
  return [["Éco", 2.5, 1.2], ["Équilibré", 4.5, 1.7], ["Confort", 7, 2.4]].map(([l, per, k]) => ({ l, v: clamp(Math.max(n * per, min * k)) }));
}
function syncBudget(skipInputs) {
  const { budget, people, days, leftovers } = state.cfg;
  const meals = slotList(days, leftovers).length, per = budget / (Math.max(1, meals) * people), lvl = budgetLevel(per);
  const num = $("#budget-num"), range = $("#budget-range");
  if (!num) return;
  if (!skipInputs) { num.value = budget; range.value = budget; } else if (document.activeElement !== num) num.value = budget;
  range.style.setProperty("--p", ((range.value - 20) / 380) * 100 + "%");
  const pr = budgetPresets(), sig = pr.map(p => p.v).join(","), box = $("#presets");
  if (box.dataset.sig !== sig) { box.dataset.sig = sig; box.innerHTML = pr.map(p => `<button type="button" class="chip" data-preset="${p.v}">${p.l} <b>${eur(p.v)}</b></button>`).join(""); }
  $$("[data-preset]", box).forEach(b => b.classList.toggle("is-active", +b.dataset.preset === budget));
  $("#b-meals").textContent = `${meals} repas pour ${people} ${plur(people, "personne", "personnes")}`;
  tween($("#b-per"), Math.round(per * 100) / 100, fmtEur, 500);
  const lv = $("#b-level"); lv.textContent = lvl.label; lv.dataset.l = lvl.id;
  $("#b-text").textContent = lvl.text;
  $("#b-marker").style.left = Math.min(100, (per / 10) * 100) + "%";
  $("#b-gastro").hidden = !gastroMode(state.cfg);
  const w = $("#b-warn");
  const min = weekMinimum();
  if (budget < min && !gastroMode(state.cfg)) { w.hidden = false; w.innerHTML = `<span>Budget difficile à tenir : en paquets entiers, la semaine la moins chère trouvée coûte environ ${eur(Math.ceil(min))}. Augmentez le budget ou réduisez le nombre de repas.</span>`; }
  else w.hidden = true;
  syncPool();
}
function setBudget(v, skipInputs) {
  state.cfg.budget = Math.min(400, Math.max(20, Math.round(v)));
  const range = $("#budget-range");
  if (skipInputs && range && document.activeElement !== range) range.value = state.cfg.budget;
  syncBudget(skipInputs);
}

/* ----- navigation du formulaire ----- */
function updateNav() {
  const next = $("#next");
  if (!next) return;
  let ok = !!slotList(state.cfg.days).length;
  if (state.step === 5 && poolFor(state.cfg).length === 0) ok = false;
  next.disabled = !ok;
}
function goStep(k) {
  if (k > 0 && !slotList(state.cfg.days).length) { toast("Cochez au moins un jour pour continuer"); k = 0; }
  k = Math.max(0, Math.min(5, k));
  if (k === state.step) return;
  const dir = k > state.step ? 1 : -1;
  state.step = k;
  const pane = updateWizard(dir);
  $("h1", pane).focus({ preventScroll: true });
  const w = $("#wizard");
  if (w && w.getBoundingClientRect().top < 0) window.scrollTo({ top: 0, behavior: motionOff() ? "auto" : "smooth" });
}
function showWizard() {
  $("#view").innerHTML = "";
  closeObservers();
  const pane = updateWizard(0);
  enter([$(".wz-side"), $(".wz-head"), $("#stage")], { y: 22, step: 90, dur: 700 });
  return pane;
}
function generate() {
  if (state.busy) return;
  if (poolFor(state.cfg).length === 0) { toast("Aucune recette ne correspond à vos filtres"); return; }
  state.busy = true;
  state.plan = buildPlan(state.cfg, { history: state.history, favorites: state.favorites });
  state.checked = new Set();
  const go = () => {
    state.busy = false;
    state.view = "plan";
    document.body.classList.remove("in-wizard");
    window.scrollTo({ top: 0 });
    renderPlan({ intro: true });
    $("#plan-title").focus({ preventScroll: true });
    persist();
  };
  const w = $("#wizard");
  if (!w || motionOff()) return go();
  anim(w, [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-18px) scale(.985)" }], { duration: 300, easing: E_IN, fill: "forwards" }).finished.then(go, go);
}

