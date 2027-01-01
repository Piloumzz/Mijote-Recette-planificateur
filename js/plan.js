/* ============================================================
   PLANNING
   ============================================================ */
function badgesFor(r, cfg) {
  const prio = [...new Set([...cfg.diets, "vegan", "vegetarien"])];
  const bad = excludedBy(r, cfg);
  let html = (bad ? `<span class="tag tag-err">Contient : ${esc(bad)}</span>` : "") + prio.filter(t => r.diet.includes(t)).slice(0, 2).map(t => `<span class="tag">${DIET_LABEL[t]}</span>`).join("");
  if (cfg.seasonal && outOfSeason(r).length) html += `<span class="tag tag-warn" title="Hors saison : ${esc(outOfSeason(r).join(", "))}">Hors saison</span>`;
  return html;
}
function favBtn(rid, extra = "") {
  const on = state.favorites.has(rid);
  return `<button type="button" class="fav${on ? " is-on" : ""}${extra}" data-fav="${rid}" aria-pressed="${on}" aria-label="${on ? "Retirer des favoris" : "Ajouter aux favoris"}">${ICON.heart}</button>`;
}
function slotHTML(sl, idx) {
  const { cfg, plan } = state, P = cfg.people;
  const r = sl.rid ? recipeById(sl.rid) : null;
  const label = `${DAYS[sl.day]}, ${MEAL_LABEL[sl.meal].toLowerCase()}`;
  if (sl.leftoverOf !== undefined && r) {
    const src = plan.slots[sl.leftoverOf];
    return `<li class="meal meal-left" data-idx="${idx}" style="--c:${STYLE_COLOR[r.category]}">
      <button type="button" class="meal-open" data-open="${idx}" aria-haspopup="dialog" aria-label="Restes : ${esc(r.name)}, ${esc(label)}">
        <span class="meal-art small" aria-hidden="true">${ICON.leftover}</span>
        <span class="meal-body"><span class="meal-kicker"><span>${MEAL_LABEL[sl.meal]}</span><span class="cat"><i></i>Restes du dîner de ${DAYS[src.day].toLowerCase()}</span></span>
          <span class="meal-name">${esc(r.name)}</span>
          <span class="small muted">Rien à cuisiner : réchauffez la portion mise de côté. Pour changer ce plat, changez le dîner de la veille.</span></span>
      </button></li>`;
  }
  if (!r) {
    return `<li class="meal meal-empty" data-idx="${idx}">
      <div class="meal-open"><span class="meal-art" aria-hidden="true">${ICON.plate}</span>
        <span class="meal-body"><span class="meal-kicker">${MEAL_LABEL[sl.meal]}</span><span class="meal-name">Aucune recette disponible</span>
        <span class="small muted">Toutes les recettes compatibles sont déjà utilisées ou dépasseraient le budget.</span></span></div>
      <div class="meal-foot"><span></span><span class="foot-actions"><button type="button" class="swap" data-pick="${idx}">${ICON.book}<span>Choisir</span></button><button type="button" class="swap" data-replace="${idx}" aria-label="Chercher une recette pour ${esc(label)}">${ICON.refresh}<span>Chercher</span></button></span></div>
    </li>`;
  }
  const double = sl.feeds !== undefined;
  return `<li class="meal" data-idx="${idx}" style="--c:${STYLE_COLOR[r.category]}">
    <button type="button" class="meal-open" data-open="${idx}" aria-haspopup="dialog" aria-label="Voir la recette ${esc(r.name)}, ${esc(label)}">
      <span class="meal-art" aria-hidden="true">${artFor(r)}</span>
      <span class="meal-body">
        <span class="meal-kicker"><span>${MEAL_LABEL[sl.meal]}</span><span class="cat"><i></i>${esc(STYLE_LABEL[r.category])}</span>${double ? `<span class="x2">× 2 pour demain midi</span>` : ""}</span>
        <span class="meal-name">${esc(r.name)}</span>
        <span class="meal-meta"><span class="pill">${ICON.clock}${fmtDur(totalTime(r))}</span><span class="pill">${ICON.flame}${r.calories} kcal</span><span class="pill">${eur(r.costPerPerson * P * (double ? 2 : 1))}</span>${diffPill(r.difficulty)}</span>
      </span>
    </button>
    <div class="meal-foot"><span class="tags">${badgesFor(r, cfg)}</span>
      <span class="foot-actions">${favBtn(r.id)}<button type="button" class="swap" data-pick="${idx}" aria-label="Choisir une recette pour ${esc(label)}">${ICON.book}<span>Choisir</span></button><button type="button" class="swap" data-replace="${idx}" aria-label="Remplacer au hasard : ${esc(r.name)}, ${esc(label)}">${ICON.refresh}<span>Remplacer</span></button></span></div>
  </li>`;
}
function dayCost(d) {
  const P = state.cfg.people;
  return state.plan.slots.reduce((s, sl) => s + (sl.day === d && sl.rid ? recipeById(sl.rid).costPerPerson * P : 0), 0);
}
function reminders(plan) {
  const out = [];
  plan.slots.forEach(s => {
    if (!s.rid || s.leftoverOf !== undefined) return;
    const r = recipeById(s.rid), when = `${DAYS[s.day].toLowerCase()} ${s.meal === "lunch" ? "midi" : "soir"}`;
    if (r.ahead) out.push({ day: s.day - 0.5, when: s.day > 0 ? `${DAYS[s.day - 1]} soir` : "Dimanche soir", what: r.ahead, about: `Pour ${when} : ${r.name}` });
    if (s.feeds !== undefined) out.push({ day: s.day + 0.4, when: `${DAYS[s.day]} soir`, what: `Cuisiner en double et mettre la moitié en boîte au réfrigérateur pour ${DAYS[s.day + 1].toLowerCase()} midi.`, about: r.name });
    if (r.waitTime >= 20) out.push({ day: s.day + (s.meal === "lunch" ? 0 : 0.3), when: `${DAYS[s.day]} ${s.meal === "lunch" ? "matin" : "après-midi"}`, what: `Prévoir ${r.waitTime} min de marinade ou de repos en plus du temps actif.`, about: r.name });
  });
  return out.sort((a, b) => a.day - b.day);
}
function renderPlan({ intro = false, prev = null } = {}) {
  const { cfg, plan } = state, P = cfg.people;
  const dayIdx = [...new Set(plan.slots.map(s => s.day))];
  const rem = reminders(plan);
  const cooked = cookedSlots(plan.slots).length;
  $("#view").innerHTML = `
    <div class="plan" id="plan">
      <header class="plan-hero">
        <div class="hero-txt">
          <p class="eyebrow">Planning de la semaine</p>
          <h1 id="plan-title" tabindex="-1">Votre semaine <em>à table</em></h1>
          <div class="plan-sub"><span class="pill">${dayIdx.length} ${plur(dayIdx.length, "jour", "jours")}</span><span class="pill">${plan.slots.length} repas${cooked < plan.slots.length ? `, ${cooked} cuisinés` : ""}</span><span class="pill">${P} ${plur(P, "personne", "personnes")}</span></div>
        </div>
        <div class="plan-actions">
          <button type="button" id="btn-shop" class="btn btn-primary">${ICON.cart}<span>Liste de courses</span><span class="count-badge" id="shop-badge"></span></button>
          <button type="button" id="btn-regen" class="btn btn-ghost">${ICON.refresh}<span>Régénérer</span></button>
          <button type="button" id="btn-edit" class="btn btn-ghost">${ICON.sliders}<span>Modifier mes choix</span></button>
        </div>
      </header>
      <section class="plan-store card" aria-labelledby="plan-store-h">
        <h2 id="plan-store-h">Où faites-vous vos courses ?</h2>
        ${storeSeg()}
        <div aria-live="polite">${storeResult()}</div>
      </section>
      <section class="stats" aria-label="Résumé du budget et de la nutrition">
        <div class="stat stat-cost" id="stat-cost">
          <div class="stat-row"><p class="eyebrow">Ticket estimé${isRealStore() ? " · " + esc(STORE_LABEL[cfg.store]) : ""}</p><span class="level" id="s-level"></span></div>
          <p class="stat-num"><span id="s-cost" data-v="${prev ? prev.cost : 0}"></span><span class="stat-of">sur ${eur(cfg.budget)}</span></p>
          <div class="meter" id="s-meter" role="progressbar" aria-label="Ticket estimé par rapport au budget" aria-valuemin="0" aria-valuemax="100"><span id="s-bar"${prev ? ` style="width:${prev.bar}"` : ""}></span></div>
          <p class="small stat-note" id="s-note"></p>
        </div>
        <div class="stat"><p class="eyebrow">Énergie</p><p class="stat-num"><span id="s-kcal" data-v="${prev ? prev.kcal : 0}"></span><small> kcal</small></p><p class="small muted">par repas et par personne, estimation</p></div>
        <div class="stat"><p class="eyebrow">Protéines</p><p class="stat-num"><span id="s-prot" data-v="${prev ? prev.prot : 0}"></span><small> g</small></p><p class="small muted">par repas et par personne, estimation</p></div>
      </section>
      <div class="alerts" id="alerts"></div>
      ${rem.length ? `<section class="ahead card" aria-labelledby="ahead-h"><div class="ahead-head">${ICON.bell}<h2 id="ahead-h">À anticiper</h2><span class="muted small">${rem.length} ${plur(rem.length, "rappel", "rappels")}</span></div>
        <ol class="ahead-list">${rem.map(x => `<li><span class="ahead-when">${esc(x.when)}</span><span><strong>${esc(x.what)}</strong><span class="muted small">${esc(x.about)}</span></span></li>`).join("")}</ol></section>` : ""}
      ${dayIdx.length > 1 ? `<nav class="daynav" aria-label="Aller directement à un jour"><div class="daynav-track" id="daynav"><span class="daynav-pill" aria-hidden="true"></span>${dayIdx.map(d => {
        const n = plan.slots.filter(s => s.day === d).length;
        return `<button type="button" data-jump="${d}" aria-label="${DAYS[d]}, ${n} repas">${DAYS[d].slice(0, 3)}<small aria-hidden="true">${n}</small></button>`;
      }).join("")}</div></nav>` : ""}
      <div class="days">${dayIdx.map(d => `
        <section class="day" id="day-${d}" aria-labelledby="day-h-${d}">
          <div class="day-head"><h2 id="day-h-${d}">${DAYS[d]}</h2><span class="day-meta" data-daymeta="${d}"></span></div>
          <ul class="meals">${plan.slots.map((sl, idx) => sl.day === d ? slotHTML(sl, idx) : "").join("")}</ul>
        </section>`).join("")}</div>
    </div>`;
  refreshPlanMeta();
  setupDayNav();
  if (intro) {
    enter([$(".hero-txt"), $(".plan-actions")], { y: 22, step: 90, dur: 760 });
    enter($$(".stat"), { y: 18, delay: 140, step: 70 });
    enter($$(".daynav, #alerts > *, .ahead"), { y: 12, delay: 300, step: 50 });
  }
  reveal($$(".day-head, .meal"), intro ? 340 : 60);
}
function refreshPlanMeta() {
  const { cfg, plan } = state, P = cfg.people, B = cfg.budget, gastro = gastroMode(cfg);
  const filled = plan.slots.filter(s => s.rid);
  const missing = plan.slots.length - filled.length;
  const nMeals = filled.length, cost = planTicket(plan, P), used = planCost(plan, P), over = !gastro && cost > B + 0.005;
  const perMeal = nMeals ? used / (nMeals * P) : 0, lvl = budgetLevel(perMeal);
  const avgK = nMeals ? Math.round(filled.reduce((s, x) => s + recipeById(x.rid).calories, 0) / nMeals) : 0;
  const avgP = nMeals ? Math.round(filled.reduce((s, x) => s + recipeById(x.rid).protein, 0) / nMeals) : 0;
  const fallback = cfg.styles.length ? cookedSlots(filled).filter(s => !prefersStyle(recipeById(s.rid), cfg)).length : 0;
  const poolSize = poolFor(cfg).length;
  tween($("#s-cost"), cost, fmtEur, 900);
  tween($("#s-kcal"), avgK, fmtInt, 900);
  tween($("#s-prot"), avgP, fmtInt, 900);
  $("#stat-cost").classList.toggle("is-over", over);
  $("#stat-cost").classList.toggle("is-gastro", gastro);
  const pct = Math.min(100, (cost / B) * 100), bar = $("#s-bar");
  void bar.offsetWidth;
  bar.style.width = pct + "%";
  $("#s-meter").setAttribute("aria-valuenow", Math.round(pct));
  $("#s-meter").setAttribute("aria-valuetext", `${eur(cost)} sur ${eur(B)}`);
  const usedNote = `Vos repas n'en utilisent que ${eur(Math.round(used * 100) / 100)}, soit ${eur(Math.round(perMeal * 100) / 100)} par personne et par repas : le reste sert les semaines suivantes ou se congèle.`;
  $("#s-note").innerHTML = gastro
    ? `Mode gastronomique : budget indicatif de ${eur(B)}${cost > B ? `, dépassé de <b>${eur(cost - B)}</b>` : ""}. ${usedNote}`
    : `${over ? `Dépassement de <b>${eur(cost - B)}</b>` : `Marge restante : <b>${eur(B - cost)}</b>`}, paquets entiers compris. ${usedNote}`;
  const lv = $("#s-level"); lv.textContent = lvl.label; lv.dataset.l = lvl.id;
  const alerts = [];
  if (over) alerts.push(`<div class="alert tone-err" role="alert"><span><strong>Budget dépassé de ${eur(cost - B)}.</strong> Augmentez le budget, réduisez le nombre de repas ou activez les restes pour le midi.</span></div>`);
  const risky = [...new Set(filled.map(s => recipeById(s.rid)))].map(r => [r, excludedBy(r, cfg)]).filter(x => x[1]);
  if (risky.length) alerts.unshift(`<div class="alert tone-err" role="alert"><span><strong>${risky.length} ${plur(risky.length, "plat contient un ingrédient exclu", "plats contiennent un ingrédient exclu")} :</strong> ${esc(risky.map(([r, i]) => `${r.name} (${i})`).join(", "))}. Remplacez-${plur(risky.length, "le", "les")} ou régénérez le planning.</span></div>`);
  if (missing) {
    const h = relaxHints(cfg);
    alerts.push(`<div class="alert tone-warn" role="status"><span><strong>${missing} repas sans recette.</strong> Seules ${poolSize} ${plur(poolSize, "recette respecte", "recettes respectent")} vos filtres, et aucune n'est proposée deux fois.${h.length ? " Pour élargir : " + h.map(x => `${x.label} (${x.count} recettes)`).join(", ") + "." : ""}</span></div>`);
  }
  if (fallback) alerts.push(`<div class="alert tone-warn" role="status"><span><strong>${fallback} ${plur(fallback, "recette sort", "recettes sortent")} des styles choisis.</strong> Il n'y avait pas assez de recettes dans ces styles.</span></div>`);
  if (gastro) alerts.push(`<div class="alert tone-info"><span><strong>Gamme gastronomique :</strong> recettes choisies pour leur qualité, sans contrainte de budget. Prévoyez du temps : ce sont des plats de week-end ou d'occasion.</span></div>`);
  if (cfg.diets.includes("halal")) alerts.push(`<div class="alert tone-info"><span><strong>Halal :</strong> les recettes sont sans porc, sans alcool et sans crustacés. Choisissez de la viande certifiée halal en magasin.</span></div>`);
  const box = $("#alerts"), html = alerts.join("");
  if (box.innerHTML !== html) box.innerHTML = html;
  $$("[data-daymeta]").forEach(el => {
    const d = +el.dataset.daymeta, n = plan.slots.filter(s => s.day === d).length;
    el.textContent = `${n} repas · ${eur(dayCost(d))}`;
  });
  const items = buildShopping(plan, P).filter(g => g.aisle !== "Placard").reduce((s, g) => s + g.items.length, 0);
  const badge = $("#shop-badge");
  if (badge.textContent !== String(items)) { badge.textContent = items; anim(badge, [{ transform: "scale(.6)" }, { transform: "none" }], { duration: 500, easing: E_SPRING }); }
}

/* apparition au défilement et menu des jours */
let revealIO = null, dayIO = null, jumpLock = 0;
function closeObservers() { if (revealIO) revealIO.disconnect(); if (dayIO) dayIO.disconnect(); revealIO = dayIO = null; }
function reveal(els, firstDelay = 0) {
  if (revealIO) revealIO.disconnect();
  if (motionOff() || !("IntersectionObserver" in window)) return;
  let batchDelay = firstDelay;
  els.forEach(el => el.classList.add("pre-reveal"));
  revealIO = new IntersectionObserver(entries => {
    const vis = entries.filter(e => e.isIntersecting).map(e => e.target).sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
    vis.forEach((el, i) => {
      revealIO.unobserve(el);
      el.classList.remove("pre-reveal");
      anim(el, [{ opacity: 0, transform: "translateY(28px) scale(.97)" }, { opacity: 1, transform: "none" }], { duration: 760, delay: batchDelay + i * 55, easing: E_OUT, fill: "backwards" });
    });
    if (vis.length) batchDelay = 0;
  }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 });
  els.forEach(el => revealIO.observe(el));
}
function setupDayNav() {
  if (dayIO) dayIO.disconnect();
  dayIO = null;
  const track = $("#daynav");
  if (!track) return;
  const btns = $$("button", track), pill = $(".daynav-pill", track);
  track._set = (d, instant) => {
    const b = btns.find(x => +x.dataset.jump === d);
    if (!b || (b.classList.contains("is-active") && !instant)) return;
    btns.forEach(x => { x.classList.toggle("is-active", x === b); if (x === b) x.setAttribute("aria-current", "true"); else x.removeAttribute("aria-current"); });
    movePill(pill, b, instant);
    centerInTrack(track, b);
  };
  track._set(+btns[0].dataset.jump, true);
  if (!("IntersectionObserver" in window)) return;
  dayIO = new IntersectionObserver(entries => {
    if (Date.now() < jumpLock) return;
    entries.forEach(e => { if (e.isIntersecting) track._set(+e.target.id.slice(4)); });
  }, { rootMargin: "-32% 0px -60% 0px" });
  $$(".day").forEach(s => dayIO.observe(s));
}
function jumpToDay(d) {
  const track = $("#daynav"), sec = document.getElementById("day-" + d);
  if (!sec) return;
  jumpLock = Date.now() + 900;
  if (track) track._set(d);
  sec.scrollIntoView({ behavior: motionOff() ? "auto" : "smooth", block: "start" });
}

/* remplacement animé d'un créneau (et de ses restes) */
function swapSlotCards(indices, focusIdx, msg) {
  let pending = indices.length;
  indices.forEach(idx => {
    const li = $(`.meal[data-idx="${idx}"]`);
    if (!li) { pending--; return; }
    const tmp = document.createElement("ul");
    tmp.innerHTML = slotHTML(state.plan.slots[idx], idx);
    const fresh = tmp.firstElementChild;
    const swapIn = () => {
      const h0 = li.offsetHeight;
      li.replaceWith(fresh);
      const h1 = fresh.offsetHeight;
      if (h0 !== h1) anim(fresh, [{ height: h0 + "px" }, { height: h1 + "px" }], { duration: 480, easing: E_OUT });
      anim(fresh.querySelector(".meal-body"), [{ opacity: 0, transform: "translateY(20px)" }, { opacity: 1, transform: "none" }], { duration: 600, easing: E_OUT });
      anim(fresh.querySelector(".meal-art"), [{ transform: "scale(.55) rotate(-25deg)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 760, easing: E_SPRING });
      if (idx === focusIdx) { const f = fresh.querySelector("[data-replace]") || fresh.querySelector(".meal-open"); if (f) f.focus({ preventScroll: true }); }
      if (--pending === 0) { refreshPlanMeta(); persist(); if (msg) toast(msg); }
    };
    anim(li.querySelector(".meal-body"), [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-16px)" }], { duration: 200, easing: E_IN, fill: "forwards" });
    anim(li.querySelector(".meal-art"), [{ transform: "none" }, { transform: "scale(.7) rotate(20deg)", opacity: 0 }], { duration: 200, easing: E_IN, fill: "forwards" }).finished.then(swapIn, swapIn);
  });
  if (!indices.length) { refreshPlanMeta(); persist(); }
}
function replaceSlot(idx, btn) {
  const li = $(`.meal[data-idx="${idx}"]`);
  const res = pickReplacement(state.plan, idx, state.cfg, { history: state.history, favorites: state.favorites });
  if (!res.id) {
    toast(res.reason === "budget" ? "Aucune alternative dans votre budget : utilisez « Choisir »" : "Aucune autre recette compatible avec vos filtres");
    anim(li, [{ transform: "translateX(0)" }, { transform: "translateX(-7px)" }, { transform: "translateX(6px)" }, { transform: "translateX(-3px)" }, { transform: "none" }], { duration: 440, easing: "ease-out" });
    return;
  }
  anim(btn && btn.querySelector("svg"), [{ transform: "rotate(0)" }, { transform: "rotate(180deg)" }], { duration: 220, easing: E_IN });
  assignSlot(state.plan, idx, res.id);
  const f = state.plan.slots[idx].feeds;
  swapSlotCards(f !== undefined ? [idx, f] : [idx], idx, "Remplacé par « " + recipeById(res.id).name + " »");
}
function regenerate(btn) {
  if (state.busy) return;
  state.busy = true;
  anim(btn.querySelector("svg"), [{ transform: "rotate(0)" }, { transform: "rotate(360deg)" }], { duration: 800, easing: E_OUT });
  const prev = { cost: $("#s-cost").dataset.v, kcal: $("#s-kcal").dataset.v, prot: $("#s-prot").dataset.v, bar: $("#s-bar").style.width };
  state.plan = buildPlan(state.cfg, { history: state.history, favorites: state.favorites });
  state.checked = new Set();
  const vis = $$(".meal").filter(m => { const r = m.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; });
  vis.forEach((m, i) => anim(m, [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-10px) scale(.97)" }], { duration: 220, delay: i * 28, easing: E_IN, fill: "forwards" }));
  setTimeout(() => {
    const y = window.scrollY;
    renderPlan({ prev });
    window.scrollTo(0, y);
    $("#btn-regen").focus({ preventScroll: true });
    toast("Nouveau planning généré");
    state.busy = false;
    persist();
  }, motionOff() ? 0 : 230 + vis.length * 28);
}
function editChoices() {
  const plan = $("#plan");
  const go = () => { state.view = "wizard"; state.step = 0; window.scrollTo({ top: 0 }); const pane = showWizard(); document.body.classList.add("in-wizard"); $("h1", pane).focus({ preventScroll: true }); persist(); };
  if (!plan || motionOff()) return go();
  anim(plan, [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(14px)" }], { duration: 240, easing: E_IN, fill: "forwards" }).finished.then(go, go);
}

