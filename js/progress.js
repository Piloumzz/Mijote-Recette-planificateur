/* ============================================================
   PROGRESSION
   ============================================================ */
function renderProgress({ intro = false } = {}) {
  const lvl = levelFor(state.history);
  const cookedIds = Object.keys(state.history).filter(id => state.history[id].n > 0);
  const allSkills = [...new Set(RECIPES.flatMap(r => r.skills || []))];
  const acquired = [...new Set(cookedIds.flatMap(id => recipeById(id).skills || []))];
  const ratings = cookedIds.map(id => state.history[id].rating).filter(Boolean);
  const avg = ratings.length ? (ratings.reduce((a, b) => a + b, 0) / ratings.length) : 0;
  const pct = lvl.next ? Math.round(((lvl.cooked - lvl.min) / (lvl.next.min - lvl.min)) * 100) : 100;
  const tdiff = Math.min(3, lvl.diff + 1);
  const seed = Math.floor(Date.now() / 864e5);
  const challengePool = RECIPES.filter(r => isMain(r) && r.difficulty === tdiff && !cookedIds.includes(r.id) && r.category !== "gastronomique" && eligible(r, { ...state.cfg, styles: [] }));
  const challenge = challengePool.length ? challengePool[seed % challengePool.length] : null;
  const recent = cookedIds.sort((a, b) => state.history[b].last - state.history[a].last).slice(0, 12);
  const toLearn = allSkills.filter(s => !acquired.includes(s));
  $("#view").innerHTML = `
    <div class="progress-view" id="progress-view">
      <header class="cat-hero"><div><p class="eyebrow">Progression</p><h1 tabindex="-1" id="prog-title">Votre <em>parcours</em> en cuisine</h1></div></header>
      <section class="level-card card">
        <div class="level-badge" aria-hidden="true">${ICON.chef}</div>
        <div class="level-main"><p class="eyebrow">Niveau actuel</p><p class="level-name">${lvl.name}</p>
          <div class="meter"><span id="lvl-bar" style="width:0"></span></div>
          <p class="small muted">${lvl.next ? `${lvl.next.min - lvl.cooked} ${plur(lvl.next.min - lvl.cooked, "recette", "recettes")} avant <strong>${lvl.next.name}</strong>. Une recette compte une fois, même cuisinée plusieurs fois.` : "Niveau maximal atteint : vous maîtrisez l'essentiel du répertoire."}</p></div>
      </section>
      <section class="stats prog-stats">
        <div class="stat"><p class="eyebrow">Recettes cuisinées</p><p class="stat-num"><span id="pg-n" data-v="0"></span><small> / ${RECIPES.length}</small></p></div>
        <div class="stat"><p class="eyebrow">Techniques acquises</p><p class="stat-num"><span id="pg-s" data-v="0"></span><small> / ${allSkills.length}</small></p></div>
        <div class="stat"><p class="eyebrow">Note moyenne</p><p class="stat-num">${avg ? avg.toFixed(1).replace(".", ",") : "–"}<small> / 5</small></p></div>
      </section>
      ${challenge ? `<section class="challenge card" style="--c:${STYLE_COLOR[challenge.category]}"><div><p class="eyebrow">Défi suggéré · ${DIFF_LABEL[challenge.difficulty]}</p><p class="ch-name">${esc(challenge.name)}</p><p class="small muted">Vous apprendrez : ${esc((challenge.skills || []).join(", "))}.</p></div>
        <button type="button" class="btn btn-primary btn-sm" data-recipe="${challenge.id}">Voir la recette</button></section>` : ""}
      <section class="skills card"><h2>Techniques acquises</h2>
        ${acquired.length ? `<ul class="skill-list">${acquired.map(s => `<li class="on">${esc(s)}</li>`).join("")}</ul>` : `<p class="muted">Aucune pour l'instant. Ouvrez une recette et touchez « J'ai cuisiné ce plat » une fois terminée.</p>`}
        <h3 class="eyebrow">À découvrir</h3><ul class="skill-list">${toLearn.slice(0, 18).map(s => `<li>${esc(s)}</li>`).join("")}${toLearn.length > 18 ? `<li class="more">+ ${toLearn.length - 18}</li>` : ""}</ul></section>
      <section class="history card"><h2>Historique</h2>
        ${recent.length ? `<ul class="hist-list">${recent.map(id => { const r = recipeById(id), h = state.history[id]; return `<li><button type="button" data-recipe="${id}"><span class="meal-art small" aria-hidden="true" style="--c:${STYLE_COLOR[r.category]}">${artFor(r)}</span><span class="hist-txt"><span class="meal-name">${esc(r.name)}</span><span class="small muted">${new Date(h.last).toLocaleDateString("fr-FR", { day: "numeric", month: "long" })} · cuisiné ${h.n} ${plur(h.n, "fois", "fois")}</span></span><span class="stars-ro" aria-label="${h.rating ? h.rating + " sur 5" : "Pas de note"}">${h.rating ? "★".repeat(h.rating) + "☆".repeat(5 - h.rating) : ""}</span></button></li>`; }).join("")}</ul>` : `<p class="muted">Votre historique apparaîtra ici.</p>`}
        ${recent.length ? `<button type="button" class="btn btn-ghost btn-sm" data-action="reset-history">Effacer la progression</button>` : ""}</section>
      <section class="history card" aria-labelledby="data-h"><h2 id="data-h">Mes données</h2>
        <p class="small muted">Tout est stocké sur cet appareil, rien n'est envoyé sur Internet. Exportez une sauvegarde (réglages, planning, courses, favoris, historique et photos) pour ne rien perdre si le navigateur efface ses données, ou pour passer à un autre appareil.</p>
        <div class="data-actions"><button type="button" class="btn btn-primary btn-sm" data-action="export-data">Exporter mes données</button>
          <label class="btn btn-ghost btn-sm"><input type="file" accept="application/json,.json" class="sr-only" data-import>Importer une sauvegarde</label></div></section>
    </div>`;
  tween($("#pg-n"), lvl.cooked, fmtInt, 900);
  tween($("#pg-s"), acquired.length, fmtInt, 900);
  requestAnimationFrame(() => { const b = $("#lvl-bar"); void b.offsetWidth; b.style.width = pct + "%"; });
  if (intro) enter($$("#progress-view > *"), { y: 18, step: 70 });
}

