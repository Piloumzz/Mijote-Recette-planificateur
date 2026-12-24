/* ============================================================
   MODE CUISINE
   ============================================================ */
const cook = { rid: null, portions: 2, step: 0, steps: [], timers: [], wake: null, tick: null, audio: null };
async function requestWake() {
  try { if ("wakeLock" in navigator) { cook.wake = await navigator.wakeLock.request("screen"); } } catch (e) { cook.wake = null; }
}
document.addEventListener("visibilitychange", () => { if (cook.rid && document.visibilityState === "visible") requestWake(); });
function openCook(rid, portions) {
  if (modal) closeModal(true);
  const r = recipeById(rid);
  cook.rid = rid; cook.portions = portions; cook.step = 0;
  cook.steps = [{ title: "Mise en place", text: "Sortez et préparez tous les ingrédients avant d'allumer le feu : c'est la règle d'or des cuisines professionnelles.", ing: true }]
    .concat(r.instructions.map(s => { const [t, d] = splitStep(scaleStep(s, portions)); return { title: t || "Étape", text: d }; }))
    .concat([{ title: "Bon appétit", text: (r.tips || []).find(t => !state.cfg.exclude.some(x => textExcluded(t, x))) || "Prenez le temps de goûter et d'ajuster l'assaisonnement.", end: true }]);
  const root = $("#cook-root");
  root.innerHTML = `<div class="cook" role="dialog" aria-modal="true" aria-labelledby="cook-title" style="--c:${STYLE_COLOR[r.category]}">
    <header class="cook-top">
      <button type="button" class="x-btn" data-cook-close aria-label="Quitter le mode cuisine">${CLOSE}</button>
      <div class="cook-name"><p class="eyebrow">Mode cuisine · ${portions} ${plur(portions, "portion", "portions")}</p><p id="cook-title">${esc(r.name)}</p></div>
      <span class="cook-wake small muted" id="cook-wake"></span>
    </header>
    <div class="cook-progress"><span id="cook-bar"></span></div>
    <div class="cook-stage" id="cook-stage"></div>
    <div class="cook-timers" id="cook-timers" aria-live="polite"></div>
    <footer class="cook-nav">
      <button type="button" class="btn btn-ghost" data-cook-prev>${ICON.left}<span>Précédent</span></button>
      <span class="cook-count" id="cook-count"></span>
      <button type="button" class="btn btn-primary" data-cook-next><span class="lbl">Suivant</span>${ICON.right}</button>
    </footer>
  </div>`;
  document.body.style.overflow = "hidden";
  $("main").inert = true; $("#topbar").inert = true;
  const el = $(".cook", root);
  anim(el, [{ opacity: 0, transform: "scale(.98)" }, { opacity: 1, transform: "none" }], { duration: 420, easing: E_OUT });
  requestWake().then(() => { const w = $("#cook-wake"); if (w) w.textContent = cook.wake ? "Écran maintenu allumé" : ""; });
  drawCookStep(0);
  bindCookSwipe($("#cook-stage"));
  $("[data-cook-next]", root).focus({ preventScroll: true });
}
function closeCook() {
  const root = $("#cook-root"), el = $(".cook", root);
  const done = () => {
    root.innerHTML = "";
    document.body.style.overflow = "";
    $("main").inert = false; $("#topbar").inert = false;
    if (cook.wake) { cook.wake.release().catch(() => {}); cook.wake = null; }
    cook.rid = null;
    if (!cook.timers.some(t => t.running)) { clearInterval(cook.tick); cook.tick = null; }
  };
  if (!el || motionOff()) return done();
  anim(el, [{ opacity: 1 }, { opacity: 0, transform: "scale(.98)" }], { duration: 220, easing: E_IN, fill: "forwards" }).finished.then(done, done);
}
function drawCookStep(dir) {
  const r = recipeById(cook.rid), s = cook.steps[cook.step], n = cook.steps.length;
  const timers = s.ing || s.end ? [] : detectTimers(s.text);
  let body;
  if (s.ing) body = `<ul class="cook-ing">${r.ingredients.map(g => { const l = recipeIngredientLine(g, cook.portions); return `<li><label class="check"><input type="checkbox" class="vh"><span class="tick" aria-hidden="true">${TICK}</span><span class="qty">${esc(l.qty)}</span><span class="txt">${esc(l.name)}</span></label></li>`; }).join("")}</ul>`;
  else if (s.end) body = `<div class="cook-end"><p class="cook-text">${esc(s.text)}</p><p class="eyebrow">Notez ce plat</p>${starsHTML(r.id)}<button type="button" class="btn btn-final" data-cooked="${r.id}" data-from-cook="1">${ICON.done}<span class="lbl">J'ai cuisiné ce plat</span></button></div>`;
  else body = `<p class="cook-text">${esc(s.text)}</p>${timers.length ? `<div class="cook-tbtns">${timers.map(t => `<button type="button" class="btn btn-ghost" data-timer="${t.seconds}" data-tlabel="${esc(s.title)} · ${esc(t.label)}">${ICON.timer}<span>Minuteur ${esc(t.label)}</span></button>`).join("")}</div>` : ""}`;
  const html = `<p class="cook-step-n">${s.ing ? "Avant de commencer" : s.end ? "Terminé" : `Étape ${cook.step} sur ${n - 2}`}</p><h2 class="cook-step-title">${esc(s.title)}</h2>${body}`;
  const stage = $("#cook-stage");
  const pane = document.createElement("div");
  pane.className = "cook-pane";
  pane.innerHTML = html;
  const old = stage.firstElementChild;
  if (old && dir && !motionOff()) {
    old.style.position = "absolute"; old.style.inset = "0";
    anim(old, [{ opacity: 1, transform: "none" }, { opacity: 0, transform: `translateX(${-dir * 60}px)` }], { duration: 240, easing: E_IN, fill: "forwards" }).finished.then(() => old.remove(), () => old.remove());
    stage.appendChild(pane);
    anim(pane, [{ opacity: 0, transform: `translateX(${dir * 90}px)` }, { opacity: 1, transform: "none" }], { duration: 620, delay: 60, easing: E_OUT, fill: "backwards" });
  } else stage.replaceChildren(pane);
  $("#cook-bar").style.width = (cook.step / (n - 1)) * 100 + "%";
  $("#cook-count").textContent = `${cook.step + 1} / ${n}`;
  $("[data-cook-prev]").disabled = cook.step === 0;
  const next = $("[data-cook-next]");
  next.hidden = cook.step === n - 1;
  setLabel(next, cook.step === 0 ? "Commencer" : cook.step === n - 2 ? "Terminer" : "Suivant");
}
function cookGo(d) {
  const k = cook.step + d;
  if (k < 0 || k >= cook.steps.length) return;
  cook.step = k;
  drawCookStep(d);
}
function bindCookSwipe(el) {
  let x0 = null, y0 = null;
  el.addEventListener("pointerdown", e => { if (e.pointerType === "mouse") return; x0 = e.clientX; y0 = e.clientY; });
  el.addEventListener("pointerup", e => {
    if (x0 === null) return;
    const dx = e.clientX - x0, dy = e.clientY - y0;
    x0 = null;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) cookGo(dx < 0 ? 1 : -1);
  });
}
function beep() {
  try {
    cook.audio = cook.audio || new (window.AudioContext || window.webkitAudioContext)();
    const ctx = cook.audio;
    [0, 0.35, 0.7].forEach(t => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.value = 880; o.connect(g); g.connect(ctx.destination);
      g.gain.setValueAtTime(0.0001, ctx.currentTime + t);
      g.gain.exponentialRampToValueAtTime(0.3, ctx.currentTime + t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + t + 0.28);
      o.start(ctx.currentTime + t); o.stop(ctx.currentTime + t + 0.3);
    });
  } catch (e) { /* audio indisponible */ }
  if (navigator.vibrate) navigator.vibrate([300, 150, 300]);
}
const fmtClock = s => `${Math.floor(s / 60)}:${String(Math.max(0, Math.floor(s % 60))).padStart(2, "0")}`;
function addTimer(seconds, label) {
  try { cook.audio = cook.audio || new (window.AudioContext || window.webkitAudioContext)(); cook.audio.resume(); } catch (e) { /* ignore */ }
  cook.timers.push({ id: Date.now() + Math.random(), label, total: seconds, end: Date.now() + seconds * 1000, left: seconds, running: true, done: false });
  if (!cook.tick) cook.tick = setInterval(tickTimers, 250);
  drawTimers();
  toast(`Minuteur lancé : ${label}`);
}
function tickTimers() {
  let any = false;
  cook.timers.forEach(t => {
    if (!t.running) return;
    t.left = (t.end - Date.now()) / 1000;
    if (t.left <= 0) { t.running = false; t.done = true; t.left = 0; beep(); toast(`Minuteur terminé : ${t.label}`, 6000); }
    else any = true;
  });
  drawTimers();
  if (!any && !cook.timers.some(t => t.running)) { clearInterval(cook.tick); cook.tick = null; }
}
function drawTimers() {
  const box = $("#cook-timers");
  if (!box) return;
  box.innerHTML = cook.timers.map(t => `<div class="ctimer${t.done ? " is-done" : ""}${!t.running && !t.done ? " is-paused" : ""}" style="--p:${(1 - t.left / t.total) * 100}%">
    <span class="ct-label">${esc(t.label)}</span><span class="ct-time">${t.done ? "Terminé" : fmtClock(Math.ceil(t.left))}</span>
    ${t.done ? "" : `<button type="button" class="ct-btn" data-tpause="${t.id}" aria-label="${t.running ? "Pause" : "Reprendre"}">${t.running ? ICON.pause : ICON.play}</button>`}
    <button type="button" class="ct-btn" data-tstop="${t.id}" aria-label="Supprimer le minuteur">${ICON.stop}</button></div>`).join("");
}

