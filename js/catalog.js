/* ============================================================
   CATALOGUE
   ============================================================ */
function catalogFilter() {
  const c = state.catalog, q = norm(c.q);
  const cfg = state.cfg;
  return RECIPES.filter(r => {
    if (state.picker !== null) {
      const sl = state.plan.slots[state.picker];
      if (!isMain(r) || !eligible(r, { ...cfg, styles: cfg.styles.concat("gastronomique") })) return false;
      if (sl.feeds !== undefined && !r.leftover) return false;
    } else if (c.compatible && !eligible(r, { ...cfg, styles: cfg.styles.concat("gastronomique") })) return false;
    if (q && !norm(r.name + " " + r.ingredients.map(g => g.item).join(" ") + " " + (r.skills || []).join(" ") + " " + (r.country || "") + " " + (isMain(r) ? REGION_LABEL[r.region] : "")).includes(q)) return false;
    if (c.course.length && !c.course.includes(r.course)) return false;
    if (c.styles.length && !c.styles.some(s => matchesStyle(r, s))) return false;
    if (c.region.length && !(isMain(r) && c.region.includes(r.region))) return false;
    if (c.diff.length && !c.diff.includes(r.difficulty)) return false;
    if (c.time === "20" && totalTime(r) > 20) return false;
    if (c.time === "45" && totalTime(r) > 45) return false;
    if (c.fav && !state.favorites.has(r.id)) return false;
    if (c.season && outOfSeason(r).length) return false;
    if (c.batch && !r.batch) return false;
    return true;
  });
}
function catCard(r) {
  const h = state.history[r.id];
  const inPlan = state.picker !== null && state.plan.slots.some((s, k) => s.rid === r.id && k !== state.picker && k !== state.plan.slots[state.picker].feeds);
  return `<li class="rcard${inPlan ? " is-used" : ""}" style="--c:${STYLE_COLOR[r.category]}">
    <button type="button" class="rcard-open" data-recipe="${r.id}" aria-haspopup="dialog">
      <span class="meal-art" aria-hidden="true">${artFor(r)}</span>
      <span class="meal-body"><span class="meal-kicker"><span class="cat"><i></i>${esc(isMain(r) ? STYLE_LABEL[r.category] : COURSE_LABEL[r.course])}${r.country ? " · " + esc(r.country) : ""}</span>${h && h.n ? `<span class="cooked">${ICON.done.replace('width="20" height="20"', 'width="13" height="13"')} cuisiné${h.rating ? " · " + "★".repeat(h.rating) : ""}</span>` : ""}${inPlan ? `<span class="x2">déjà au planning</span>` : ""}</span>
        <span class="meal-name">${esc(r.name)}</span>
        <span class="meal-meta"><span class="pill">${ICON.clock}${fmtDur(totalTime(r))}</span><span class="pill">${eur(r.costPerPerson)} / pers.</span>${diffPill(r.difficulty)}</span></span>
    </button>${favBtn(r.id, " fav-float")}</li>`;
}
function renderCatalog({ intro = false } = {}) {
  const c = state.catalog, pk = state.picker;
  const sl = pk !== null && state.plan ? state.plan.slots[pk] : null;
  const chips = (list, key, val, label) => list.map(x => `<button type="button" class="chip chip-sm${c[key].includes(val(x)) ? " is-active" : ""}" data-cfilter="${key}" data-val="${val(x)}" aria-pressed="${c[key].includes(val(x))}">${label(x)}</button>`).join("");
  $("#view").innerHTML = `
    <div class="catalog" id="catalog">
      ${sl ? `<div class="picker-bar card"><span>${ICON.book}<span>Choisissez la recette pour <strong>${DAYS[sl.day]}, ${MEAL_LABEL[sl.meal].toLowerCase()}</strong>${sl.feeds !== undefined ? " (cuisinée en double pour les restes)" : ""}. Seules les recettes compatibles avec vos réglages sont affichées.</span></span><button type="button" class="btn btn-ghost btn-sm" data-action="cancel-pick">Annuler</button></div>` : ""}
      <header class="cat-hero"><div><p class="eyebrow">Catalogue</p><h1 tabindex="-1" id="cat-title">Toutes les <em>recettes</em></h1></div>
        <label class="search"><span class="sr-only">Rechercher une recette, un ingrédient ou une technique</span>${ICON.search}<input id="cat-q" type="search" placeholder="Rechercher : risotto, poulet, émulsion…" value="${esc(c.q)}" autocomplete="off"></label></header>
      <div class="filters card">
        ${pk === null ? `<div class="frow"><span class="flabel">Type</span><div class="fchips">${chips(COURSES, "course", x => x.id, x => x.label)}</div></div>` : ""}
        <div class="frow"><span class="flabel">Styles</span><div class="fchips">${chips(STYLES, "styles", s => s.id, s => s.label)}</div></div>
        <div class="frow"><span class="flabel">Cuisine</span><div class="fchips">${chips(REGION_LIST, "region", x => x.id, x => x.label)}</div></div>
        <div class="frow"><span class="flabel">Difficulté</span><div class="fchips">${chips([1, 2, 3], "diff", d => d, d => DIFF_LABEL[d])}
          <span class="fsep"></span>${[["all", "Tous les temps"], ["45", "45 min max"], ["20", "20 min max"]].map(([v, l]) => `<button type="button" class="chip chip-sm${c.time === v ? " is-active" : ""}" data-ctime="${v}" aria-pressed="${c.time === v}">${l}</button>`).join("")}</div></div>
        <div class="frow"><span class="flabel">Affiner</span><div class="fchips">
          <button type="button" class="chip chip-sm${c.fav ? " is-active" : ""}" data-ctoggle="fav" aria-pressed="${c.fav}">${ICON.heart} Favoris (${state.favorites.size})</button>
          <button type="button" class="chip chip-sm${c.season ? " is-active" : ""}" data-ctoggle="season" aria-pressed="${c.season}">De saison</button>
          <button type="button" class="chip chip-sm${c.batch ? " is-active" : ""}" data-ctoggle="batch" aria-pressed="${c.batch}">Batch cooking</button>
          ${pk === null ? `<button type="button" class="chip chip-sm${c.compatible ? " is-active" : ""}" data-ctoggle="compatible" aria-pressed="${c.compatible}">Compatible avec mes réglages</button>` : ""}
          <button type="button" class="chip chip-sm" data-action="reset-filters">Réinitialiser</button></div></div>
      </div>
      <p class="cat-count" id="cat-count" aria-live="polite"></p>
      <ul class="rgrid" id="rgrid"></ul>
    </div>`;
  fillCatalog(intro);
  if (intro) enter([$(".picker-bar"), $(".cat-hero"), $(".filters")], { y: 16, step: 70 });
}
function fillCatalog(animate) {
  const list = catalogFilter();
  $("#cat-count").textContent = `${list.length} ${plur(list.length, "recette", "recettes")}`;
  $("#rgrid").innerHTML = list.length ? list.map(catCard).join("") : `<li class="empty-cat">Aucune recette ne correspond. Retirez un filtre ou changez la recherche.</li>`;
  if (animate !== false) enter($$("#rgrid > li").slice(0, 12), { y: 14, step: 30, dur: 560 });
}

