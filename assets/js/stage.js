/* =====================================================================
   PORTADA · Planes
   Pestañas grandes arriba; al elegir un plan cambian los colores, la ficha
   y la foto. "Agregar persona" lleva el plan al formulario de reserva.
   ===================================================================== */
(function () {
  "use strict";
  var stage = document.getElementById("stage");
  if (!stage) return;

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var A = function () { return window.HuiApp; };
  var L = function () { return (A() && A().lang()) || "es"; };

  var ICO = {
    piloto: '<circle cx="12" cy="9" r="5"/><path d="M8.6 13.4L7 21l5-2.6L17 21l-1.6-7.6"/><path d="M10 9l1.5 1.5L14.5 7.5"/>',
    camara: '<rect x="3" y="7" width="18" height="13" rx="3"/><circle cx="12" cy="13.5" r="3.5"/><path d="M8.5 7l1.5-3h4l1.5 3"/>',
    poliza: '<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/><path d="M12 9v6M9 12h6"/>',
    mirador: '<path d="M2.5 19.5l6.5-11 4.2 6.5 2.8-4 5.5 8.5z"/><circle cx="17.5" cy="5.5" r="1.8"/>',
    arcoiris: '<path d="M3 19a9 9 0 0118 0"/><path d="M6.5 19a5.5 5.5 0 0111 0"/><path d="M10 19a2 2 0 014 0"/>',
    cuerdas: '<path d="M3 6h18M3 12h18M3 18h18"/><path d="M7 4v16M12 4v16M17 4v16"/>',
    letrero: '<rect x="3" y="4" width="18" height="10" rx="1.6"/><path d="M7 14v6.5M17 14v6.5M7.5 9h9"/>',
    pastel: '<path d="M4 20.5h16V13H4z"/><path d="M4 16.4c2 1.4 4 1.4 5.3 0 1.4 1.4 4 1.4 5.4 0 1.3 1.4 3.3 1.4 5.3 0"/><path d="M12 13V9.5"/><path d="M12 7c-1-.9-1-2.2 0-3.3 1 1.1 1 2.4 0 3.3z"/>',
    video: '<rect x="3" y="7" width="13" height="10" rx="2.2"/><path d="M16 11l5-3v8l-5-3z"/>',
    flores: '<path d="M12 12v9"/><circle cx="12" cy="7.5" r="2"/><path d="M12 5.5c0-2.4 3.5-2.4 3.5 0M12 5.5c0-2.4-3.5-2.4-3.5 0M14 7.5c2.4 0 2.4 3.5 0 3.5M10 7.5c-2.4 0-2.4 3.5 0 3.5"/><path d="M12 17c-2.2 0-4.2-1.2-5-3.2M12 17c2.2 0 4.2-1.2 5-3.2"/>'
  };
  var THEMES = {
    vuelo:    { bgA: "#86BFC9", bgB: "#E6F3F4", bgDeep: "#4E98A6", glow: "#F6FCFC", ink: "#0E3B40", sub: "#2F6268", esp: "#0F4C4C", gold: "#F7C948", burnt: "#E07A1F", tip: "#F2A33A", sh: "#0E3B40", keyInk: "#0F4C4C", hexS: "#0F4C4C" },
    aventura: { bgA: "#23402E", bgB: "#3E6A49", bgDeep: "#142A1D", glow: "#5E8E58", ink: "#F6F8EE", sub: "#CFDDC4", esp: "#17331F", gold: "#C9E45C", burnt: "#E07A1F", tip: "#C9E45C", sh: "#000000", keyInk: "#17331F", hexS: "#C9E45C" },
    cumple:   { bgA: "#EC8961", bgB: "#FBCDAA", bgDeep: "#CD5C34", glow: "#FFE2C8", ink: "#2A1A14", sub: "#5A3426", esp: "#3A1D0E", gold: "#F6A35C", burnt: "#C2461A", tip: "#FF8A3C", sh: "#78280E", keyInk: "#2A1A14", hexS: "#3A1D0E" },
    pedida:   { bgA: "#E99CB1", bgB: "#FBDDE6", bgDeep: "#CC6F8A", glow: "#FFF0F4", ink: "#4A1626", sub: "#7A3A4E", esp: "#4A1626", gold: "#F7A9BE", burnt: "#D0607A", tip: "#E57D98", sh: "#6E2238", keyInk: "#4A1626", hexS: "#4A1626" }
  };
  /* fotos en buena calidad (tus fotos originales) */
  var PLANS = [
    { id: "vuelo", photo: "assets/img/vuelo-valle-1000.webp", pos: "50% 40%", star: true,
      feat: [
        { i: "piloto", es: ["Piloto certificado", "Seguridad"], en: ["Certified pilot", "Safety"] },
        { i: "camara", es: ["Fotos y video GoPro", "Recuerdos"], en: ["GoPro photos & video", "Memories"] },
        { i: "poliza", es: ["Póliza de asistencia", "Médica"], en: ["Medical assistance", "Coverage"] } ] },
    { id: "aventura", photo: "assets/img/mano-grupo-1400.webp", pos: "62% 50%",
      feat: [
        { i: "mirador", es: ["Mirador Mano del Gigante", "Ingreso"], en: ["Mano del Gigante viewpoint", "Entrance"] },
        { i: "arcoiris", es: ["Deslizador arcoíris", "Entrada"], en: ["Rainbow slide", "Ticket"] },
        { i: "cuerdas", es: ["Parque de cuerdas", "Entrada"], en: ["Ropes park", "Ticket"] } ] },
    { id: "cumple", photo: "assets/img/antes-del-vuelo-1000.webp", pos: "50% 35%",
      feat: [
        { i: "letrero", es: ["Letrero gigante", "Feliz cumpleaños"], en: ["Giant sign", "Happy birthday"] },
        { i: "pastel", es: ["Pastel de cumpleaños", "Para celebrar"], en: ["Birthday cake", "To celebrate"] },
        { i: "video", es: ["Video 360° del vuelo", "Recuerdos"], en: ["360° flight video", "Memories"] } ] },
    { id: "pedida", photo: "assets/img/portada-1600.webp", pos: "38% 50%",
      feat: [
        { i: "letrero", es: ["Letrero gigante", "Tu pregunta"], en: ["Giant sign", "Your question"] },
        { i: "flores", es: ["Ramo de flores", "Sorpresa"], en: ["Bouquet of flowers", "Surprise"] },
        { i: "camara", es: ["Fotos y video 360°", "Recuerdos"], en: ["360° photos & video", "Memories"] } ] }
  ];
  var SHORT = { es: ["Vuelo", "Aventura", "Cumpleaños", "Pedida / novia"], en: ["Flight", "Adventure", "Birthday", "Proposal"] };
  var UI = {
    es: { per: "COP por persona", persona: "persona", personas: "personas", star: "Más elegido", por: "por persona",
          agregado: "Agregado: {p}. Llevas {n} en tu reserva.", resumen: "Tu reserva: {n} · {t}",
          wa: "¡Hola Huilandia Parapente! Quiero información del plan: {p} ({v} COP por persona).", prev: "Plan anterior", next: "Plan siguiente" },
    en: { per: "COP per person", persona: "person", personas: "people", star: "Most popular", por: "per person",
          agregado: "Added: {p}. {n} in your booking.", resumen: "Your booking: {n} · {t}",
          wa: "Hi Huilandia Parapente! I'd like information about the plan: {p} (COP {v} per person).", prev: "Previous plan", next: "Next plan" }
  };
  var ui = function (k) { return (UI[L()] || UI.es)[k]; };
  var P = function (i) { return A() ? A().pkg(PLANS[i].id) : null; };
  var money = function (n) { return A() ? A().money(n) : "$" + n; };
  var idx = 0;

  /* ---------- construir pestañas, fotos y puntos ---------- */
  var tabsBox = $("#stTabs"), card = $("#stCard"), dots = $("#stDots");
  var tabs = PLANS.map(function (pl, i) {
    var b = document.createElement("button"); b.type = "button"; b.className = "st-tab"; b.setAttribute("role", "tab"); b.id = "stTab" + i;
    b.setAttribute("aria-controls", "stPlan");
    var im = document.createElement("img"); im.src = pl.photo; im.alt = ""; im.width = 64; im.height = 64; im.decoding = "async";
    im.style.objectPosition = pl.pos;
    var tx = document.createElement("span");
    tx.innerHTML = '<span class="tn"></span><span class="tp"><b></b> <span class="pp"></span></span>';
    b.appendChild(im); b.appendChild(tx);
    if (pl.star) { var s = document.createElement("span"); s.className = "star"; b.appendChild(s); }
    b.addEventListener("click", function () { go(i); });
    b.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); var n = (i + (e.key === "ArrowRight" ? 1 : -1) + PLANS.length) % PLANS.length; go(n); tabs[n].focus(); }
    });
    tabsBox.appendChild(b); return b;
  });
  var photos = PLANS.map(function (pl, i) {
    var d = document.createElement("div"); d.className = "st-ph" + (i === idx ? " on" : "");
    var im = document.createElement("img"); im.src = pl.photo; im.alt = ""; im.decoding = "async"; im.style.objectPosition = pl.pos;
    if (i) im.loading = "lazy"; else im.fetchPriority = "high";
    d.appendChild(im); card.appendChild(d); return d;
  });
  var dotEls = PLANS.map(function () { var i = document.createElement("i"); dots.appendChild(i); return i; });

  function labelTabs() {
    var l = L() === "en" ? "en" : "es";
    tabs.forEach(function (b, i) {
      var p = P(i);
      $(".tn", b).textContent = SHORT[l][i];
      $(".tp b", b).textContent = p ? money(p.precio) : "";
      $(".pp", b).textContent = ui("por");
      var st = $(".star", b); if (st) st.textContent = ui("star");
      b.setAttribute("aria-selected", String(i === idx));
      b.tabIndex = i === idx ? 0 : -1;
    });
    $("#stPlan").setAttribute("aria-labelledby", "stTab" + idx);
    $("#stPrev").setAttribute("aria-label", ui("prev")); $("#stNext").setAttribute("aria-label", ui("next"));
    $("#stPrev").disabled = idx === 0; $("#stNext").disabled = idx === PLANS.length - 1;
    dotEls.forEach(function (d, k) { d.classList.toggle("on", k === idx); });
  }

  function setTheme(i) {
    var th = THEMES[PLANS[i].id], root = document.documentElement;
    Object.keys(th).forEach(function (k) { root.style.setProperty("--t-" + k, th[k]); });
  }

  function fillTexts(i) {
    var p = P(i), pl = PLANS[i], l = L(); if (!p) return;
    $("#stNum").textContent = ("0" + (i + 1)).slice(-2);
    $("#stName").textContent = p[l].nombre;
    $("#stTag").textContent = p[l].tag;
    $("#stPrice").textContent = money(p.precio);
    $("#stPer").textContent = ui("per");
    $("#stDesc").textContent = p[l].corto;
    pl.feat.forEach(function (f, k) { $("#stI" + k).innerHTML = ICO[f.i]; $("#stF" + k).textContent = f[l][0]; $("#stS" + k).textContent = f[l][1]; });
    photos[i].querySelector("img").alt = p[l].nombre;
  }

  /* ---------- cambiar de plan ---------- */
  function go(i) {
    i = Math.max(0, Math.min(PLANS.length - 1, i));
    if (i === idx) return;
    var dir = i > idx ? 1 : -1, old = photos[idx], nw = photos[i];
    idx = i;
    setTheme(i); labelTabs();
    var plan = $("#stPlan");
    if (reduce || !plan.animate) { fillTexts(i); old.classList.remove("on"); nw.classList.add("on"); return; }
    plan.getAnimations().forEach(function (a) { a.cancel(); });
    plan.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-10px)" }], { duration: 200, easing: "ease-in", fill: "forwards" })
      .finished.then(function () {
        fillTexts(idx);
        plan.getAnimations().forEach(function (a) { a.cancel(); });
        plan.animate([{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }], { duration: 480, easing: "cubic-bezier(.22,1,.36,1)" });
      }).catch(function () {});
    photos.forEach(function (p) { p.getAnimations().forEach(function (a) { a.cancel(); }); p.style.zIndex = 0; if (p !== old && p !== nw) p.classList.remove("on"); });
    nw.classList.add("on"); nw.style.zIndex = 1;
    nw.animate([{ clipPath: dir > 0 ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }], { duration: 700, easing: "cubic-bezier(.65,0,.35,1)" });
    nw.querySelector("img").animate([{ transform: "scale(1.12)" }, { transform: "scale(1)" }], { duration: 1100, easing: "cubic-bezier(.22,1,.36,1)" });
    setTimeout(function () { if (photos[idx] !== old) old.classList.remove("on"); }, 720);
  }

  $("#stPrev").addEventListener("click", function () { go(idx - 1); });
  $("#stNext").addEventListener("click", function () { go(idx + 1); });
  var tx = 0, ty = 0;
  card.addEventListener("touchstart", function (e) { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
  card.addEventListener("touchend", function (e) {
    var dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) go(idx + (dx < 0 ? 1 : -1));
  }, { passive: true });

  /* ---------- botones ---------- */
  $("#stBook").addEventListener("click", function () { if (A()) A().choosePlan(PLANS[idx].id); });
  $("#stX").addEventListener("click", function () { if (A()) A().openModal(PLANS[idx].id); });
  $("#stY").addEventListener("click", function () {
    var p = P(idx); if (!p || !A()) return;
    window.open(A().waLink(ui("wa").replace("{p}", p[L()].nombre).replace("{v}", money(p.precio))), "_blank", "noopener");
  });
  $("#stB").addEventListener("click", addToBooking);

  var count = 0, total = 0;
  document.addEventListener("hui:people", function (e) { count = e.detail.n; total = e.detail.total; renderSum(); });
  function renderSum() {
    var b = $("#stBadge"); b.textContent = count; b.style.scale = count ? "1" : "0";
    $("#stSum").hidden = !count;
    $("#stSumTx").textContent = ui("resumen").replace("{n}", count + " " + (count === 1 ? ui("persona") : ui("personas"))).replace("{t}", money(total));
  }
  var toastT;
  function toast(msg) { var t = $("#stToast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove("show"); }, 3200); }

  function addToBooking() {
    var i = idx, p = P(i); if (!p || !A()) return;
    var btn = $("#stB");
    var land = function () {
      A().addPlan(PLANS[i].id);
      if (!reduce) btn.animate([{ transform: "scale(1)" }, { transform: "scale(1.06,.94)" }, { transform: "scale(.98,1.03)" }, { transform: "scale(1)" }], { duration: 480, easing: "ease-out" });
      toast(ui("agregado").replace("{p}", p[L()].nombre).replace("{n}", count + " " + (count === 1 ? ui("persona") : ui("personas"))));
    };
    if (reduce) { land(); return; }
    var src = $(".st-glider"), r = src.getBoundingClientRect(), kr = btn.getBoundingClientRect();
    var fl = document.createElement("div"); fl.className = "flyer"; fl.style.cssText = "left:0;top:0;width:" + r.width + "px;height:" + r.height + "px";
    var im = src.cloneNode(); im.removeAttribute("class"); fl.appendChild(im); document.body.appendChild(fl);
    var sx = r.left, sy = r.top, ex = kr.left + kr.width / 2 - r.width / 2, ey = kr.top + kr.height / 2 - r.height / 2;
    var cx = (sx + ex) / 2, cy = Math.min(sy, ey) - 120, frames = [];
    for (var n = 0; n <= 16; n++) {
      var t = n / 16, x = (1 - t) * (1 - t) * sx + 2 * (1 - t) * t * cx + t * t * ex, y = (1 - t) * (1 - t) * sy + 2 * (1 - t) * t * cy + t * t * ey;
      frames.push({ transform: "translate(" + x + "px," + y + "px) scale(" + (1 - 0.8 * t) + ") rotate(" + (-12 * t) + "deg)", opacity: t > 0.9 ? 0 : 1 });
    }
    fl.animate(frames, { duration: 900, easing: "cubic-bezier(.45,0,.35,1)", fill: "forwards" }).finished.then(function () { fl.remove(); land(); }, function () { fl.remove(); land(); });
  }

  /* ---------- cabecera sobre la portada ---------- */
  var top = document.getElementById("top");
  function onScroll() {
    if (top) top.classList.toggle("on-stage", window.scrollY < 40);
    document.body.classList.toggle("stage-view", window.scrollY < stage.offsetHeight - 80);
  }
  window.addEventListener("scroll", onScroll, { passive: true });

  document.addEventListener("hui:lang", function () { fillTexts(idx); labelTabs(); renderSum(); });

  function init() {
    var root = document.documentElement;
    root.classList.add("notr"); setTheme(idx); void root.offsetWidth;
    fillTexts(idx); labelTabs(); renderSum(); onScroll();
    requestAnimationFrame(function () { root.classList.remove("notr"); });
    if (reduce || !stage.animate) return;
    var E = "cubic-bezier(.22,1,.36,1)";
    tabs.forEach(function (b, k) { b.animate([{ opacity: 0, transform: "translateY(16px)" }, { opacity: 1, transform: "none" }], { duration: 650, delay: 80 + k * 70, easing: E, fill: "backwards" }); });
    [".st-kick", ".st-h1", "#stPlan", ".st-ctas", ".st-links"].forEach(function (s, k) {
      var el = $(s); if (el) el.animate([{ opacity: 0, transform: "translateY(18px)" }, { opacity: 1, transform: "none" }], { duration: 750, delay: 260 + k * 90, easing: E, fill: "backwards" });
    });
    card.animate([{ opacity: 0, transform: "scale(.94) translateY(20px)" }, { opacity: 1, transform: "none" }], { duration: 900, delay: 300, easing: E, fill: "backwards" });
    $(".st-glider").animate([{ opacity: 0, translate: "-120px 60px" }, { opacity: 1, translate: "0 0" }], { duration: 1300, delay: 600, easing: E, fill: "backwards" });
  }
  function boot() { if (window.HuiApp) init(); else setTimeout(boot, 30); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
