/* =====================================================================
   PORTADA · Selector de planes
   Cada plan tiene su tema de colores, su nombre gigante y su parapente.
   Rueda del mouse / flechas / teclado / deslizar cambian de plan.
   ===================================================================== */
(function () {
  "use strict";
  var stage = document.getElementById("stage");
  if (!stage) return;

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var desk = matchMedia("(min-width: 821px) and (min-aspect-ratio: 1/1)");
  var fine = matchMedia("(hover: hover) and (pointer: fine)");
  var A = function () { return window.HuiApp; };
  var L = function () { return (A() && A().lang()) || "es"; };

  /* ---------- iconos (24×24, trazo) ---------- */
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

  /* ---------- planes: tema, nombre gigante, rasgos, parapente ---------- */
  var THEMES = {
    vuelo:    { bgA: "#86BFC9", bgB: "#E6F3F4", bgDeep: "#4E98A6", glow: "#F6FCFC", ink: "#0E3B40", sub: "#2F6268", esp: "#0F4C4C", gold: "#F7C948", burnt: "#E07A1F", tip: "#F2A33A", pale: "#EEF8F8", sh: "#0E3B40", disc: "#EEF6F7", keyInk: "#0F4C4C", hexS: "#0F4C4C" },
    aventura: { bgA: "#23402E", bgB: "#44744F", bgDeep: "#142A1D", glow: "#6A9A62", ink: "#F3F5E9", sub: "#C3D3B8", esp: "#17331F", gold: "#C9E45C", burnt: "#C9E45C", tip: "#C9E45C", pale: "#E6F4B8", sh: "#000000", disc: "#EEF3E7", keyInk: "#17331F", hexS: "#C9E45C" },
    cumple:   { bgA: "#EC8961", bgB: "#FBCDAA", bgDeep: "#CD5C34", glow: "#FFE2C8", ink: "#2A1A14", sub: "#5A3426", esp: "#3A1D0E", gold: "#F6A35C", burnt: "#C2461A", tip: "#FF8A3C", pale: "#FCE4D4", sh: "#78280E", disc: "#F4E9E2", keyInk: "#2A1A14", hexS: "#3A1D0E" },
    pedida:   { bgA: "#E99CB1", bgB: "#FBDDE6", bgDeep: "#CC6F8A", glow: "#FFF0F4", ink: "#4A1626", sub: "#7A3A4E", esp: "#4A1626", gold: "#F7A9BE", burnt: "#D0607A", tip: "#E57D98", pale: "#FDEAF0", sh: "#6E2238", disc: "#FBEFF3", keyInk: "#4A1626", hexS: "#4A1626" }
  };
  var PLANS = [
    { id: "vuelo", img: "assets/img/parapente-3-640.webp", dot: true,
      giant: { es: ["Vuelo", "Parapente"], en: ["Sky", "Flight"] },
      feat: [
        { i: "piloto", es: ["Piloto certificado", "Seguridad"], en: ["Certified pilot", "Safety"] },
        { i: "camara", es: ["Fotos y video GoPro", "Recuerdos"], en: ["GoPro photos & video", "Memories"] },
        { i: "poliza", es: ["Póliza de asistencia", "Médica"], en: ["Medical assistance", "Coverage"] }
      ] },
    { id: "aventura", img: "assets/img/parapente-640.webp", flip: true,
      giant: { es: ["Plan", "Aventura"], en: ["Full", "Adventure"] },
      feat: [
        { i: "mirador", es: ["Mirador Mano del Gigante", "Ingreso"], en: ["Mano del Gigante viewpoint", "Entrance"] },
        { i: "arcoiris", es: ["Deslizador arcoíris", "Entrada"], en: ["Rainbow slide", "Ticket"] },
        { i: "cuerdas", es: ["Parque de cuerdas", "Entrada"], en: ["Ropes park", "Ticket"] }
      ] },
    { id: "cumple", img: "assets/img/parapente-640.webp",
      giant: { es: ["Feliz", "Cumple"], en: ["Happy", "Birthday"] },
      feat: [
        { i: "letrero", es: ["Letrero gigante", "Feliz cumpleaños"], en: ["Giant sign", "Happy birthday"] },
        { i: "pastel", es: ["Pastel de cumpleaños", "Para celebrar"], en: ["Birthday cake", "To celebrate"] },
        { i: "video", es: ["Video 360° del vuelo", "Recuerdos"], en: ["360° flight video", "Memories"] }
      ] },
    { id: "pedida", img: "assets/img/parapente-2-640.webp",
      giant: { es: ["Di", "que sí"], en: ["Say", "yes"] },
      feat: [
        { i: "letrero", es: ["Letrero gigante", "Tu pregunta"], en: ["Giant sign", "Your question"] },
        { i: "flores", es: ["Ramo de flores", "Sorpresa"], en: ["Bouquet of flowers", "Surprise"] },
        { i: "camara", es: ["Fotos y video 360°", "Recuerdos"], en: ["360° photos & video", "Memories"] }
      ] }
  ];
  var UI = {
    es: { per: "COP por persona", parapente: "Parapente", persona: "persona", personas: "personas", sel: "Elegido",
          agregado: "Agregado: {p}. Ya van {n} en tu reserva.", wa: "¡Hola Huilandia Parapente! Quiero información del plan: {p} ({v} COP por persona).",
          prev: "Plan anterior", next: "Plan siguiente", ver: "Ver plan" },
    en: { per: "COP per person", parapente: "Paragliding", persona: "person", personas: "people", sel: "Selected",
          agregado: "Added: {p}. {n} in your booking so far.", wa: "Hi Huilandia Parapente! I'd like information about the plan: {p} (COP {v} per person).",
          prev: "Previous plan", next: "Next plan", ver: "See plan" }
  };
  var ui = function (k) { return (UI[L()] || UI.es)[k]; };
  var P = function (i) { return A() ? A().pkg(PLANS[i].id) : null; };
  var money = function (n) { return A() ? A().money(n) : "$" + n; };

  var idx = 0, busy = false, queued = null, token = 0, introDone = false;
  var U = function () { return parseFloat(getComputedStyle(stage).getPropertyValue("--u")) || (Math.min(innerWidth / 1440, innerHeight / 900)); };
  function unit() { var t = document.createElement("div"); t.style.width = "calc(100 * var(--u))"; t.style.position = "absolute"; stage.appendChild(t); var w = t.offsetWidth / 100; t.remove(); return w || 1; }

  /* ---------- construir ---------- */
  var float = $("#stFloat"), track = $("#stTrack"), pill = $("#stPill"), giant = $("#stGiant");
  var layers = PLANS.map(function (pl, i) {
    var d = document.createElement("div"); d.className = "st-layer" + (pl.flip ? " flip" : "") + (i === idx ? " on" : "");
    var im = document.createElement("img"); im.src = pl.img; im.alt = ""; im.decoding = "async"; if (i === 0) im.fetchPriority = "high";
    d.appendChild(im); float.appendChild(d); return d;
  });
  var thumbs = PLANS.map(function (pl, i) {
    var b = document.createElement("button"); b.type = "button"; b.className = "st-th" + (i === idx ? " on" : ""); b.setAttribute("role", "tab");
    var p = A() && A().pkg(pl.id);
    var disc = document.createElement("span"); disc.className = "disc";
    var im = document.createElement("img"); im.src = p ? p.fotos[0] : pl.img; im.alt = ""; im.loading = "lazy"; disc.appendChild(im);
    b.appendChild(disc);
    if (pl.dot) { var dot = document.createElement("span"); dot.className = "dot"; b.appendChild(dot); }
    var nm = document.createElement("span"); nm.className = "nm"; b.appendChild(nm);
    b.addEventListener("click", function () { stopAuto(); go(i); });
    track.appendChild(b); return b;
  });

  function labelThumbs() {
    thumbs.forEach(function (b, i) {
      var p = P(i); var short = { es: ["Vuelo", "Aventura", "Cumpleaños", "Pedida"], en: ["Flight", "Adventure", "Birthday", "Proposal"] }[L() === "en" ? "en" : "es"][i];
      b.querySelector(".nm").textContent = short;
      b.setAttribute("aria-label", ui("ver") + ": " + (p ? p[L()].nombre : short));
      b.setAttribute("aria-selected", String(i === idx));
    });
    var lb = pill.querySelector(".lb"); if (lb) { lb.removeAttribute("data-i18n"); lb.textContent = thumbs[idx].querySelector(".nm").textContent; }
    $("#stPrev").setAttribute("aria-label", ui("prev")); $("#stNext").setAttribute("aria-label", ui("next"));
  }

  /* ---------- tema ---------- */
  function setTheme(i) {
    var th = THEMES[PLANS[i].id], root = document.documentElement;
    Object.keys(th).forEach(function (k) { root.style.setProperty("--t-" + k, th[k]); });
    var m = document.querySelector('meta[name="theme-color"]'); if (m && onStage) m.setAttribute("content", th.bgA);
  }

  /* ---------- nombre gigante ---------- */
  var refEm = 0;
  function measureEm(words) {
    var c = giant.cloneNode(false); c.removeAttribute("id");
    c.style.cssText = "position:absolute;visibility:hidden;left:-9999px;top:0;transform:none;font-size:100px;--gk:1";
    c.innerHTML = '<span class="w">' + words[0] + '</span><span class="gap"></span><span class="w">' + words[1] + "</span>";
    stage.appendChild(c); var w = c.getBoundingClientRect().width / 100; c.remove(); return w;
  }
  function setGk(words) {
    if (!refEm) refEm = measureEm(["Feliz", "Cumple"]);
    var cur = measureEm(words);
    var maxEm = (desk.matches ? 900 / 160 : 390 / 74);
    var gk = Math.min(1, refEm / cur, maxEm / cur);
    giant.style.setProperty("--gk", gk.toFixed(4));
  }
  function buildGiant(i) {
    var words = PLANS[i].giant[L()] || PLANS[i].giant.es;
    giant.textContent = "";
    words.forEach(function (w, k) {
      if (k) { var g = document.createElement("span"); g.className = "gap"; giant.appendChild(g); }
      var m = document.createElement("span"); m.className = "w";
      Array.prototype.forEach.call(w, function (ch) {
        var s = document.createElement("span"); s.className = "ch"; s.textContent = ch === " " ? "\u00a0" : ch; m.appendChild(s);
      });
      giant.appendChild(m);
    });
    setGk(words);
    return $$(".ch", giant);
  }

  /* ---------- textos ---------- */
  function fillTexts(i) {
    var p = P(i), pl = PLANS[i], l = L(); if (!p) return;
    $("#stPrice").textContent = money(p.precio);
    $("#stPer").textContent = ui("per");
    $("#stTag").textContent = p[l].tag;
    $("#stNum").textContent = ("0" + (i + 1)).slice(-2);
    $("#stName").textContent = p[l].nombre;
    $("#stSub").textContent = ui("parapente") + " · " + p[l].tag;
    $("#stDesc").textContent = p[l].corto;
    $("#stBPrice").textContent = money(p.precio);
    pl.feat.forEach(function (f, k) {
      $("#stI" + k).innerHTML = ICO[f.i];
      $("#stF" + k).textContent = f[l][0];
      $("#stS" + k).textContent = f[l][1];
    });
    document.title = p[l].nombre + " — Huilandia Parapente";
  }
  var SLIDE = ["#stPrice", "#stTag", "#stNum", "#stName", "#stSub", "#stDesc"];
  var ROWS = function () { return $$(".st-row > div, .st-row .ico", stage); };
  function swapTexts(i) {
    if (reduce) { fillTexts(i); return; }
    var els = SLIDE.map(function (s) { return $(s); });
    var outs = els.map(function (e) { return e.animate([{ transform: "translateY(0)", opacity: 1 }, { transform: "translateY(-100%)", opacity: 0 }], { duration: 260, easing: "ease-in", fill: "forwards" }); });
    var rows = ROWS();
    rows.forEach(function (e, k) { e.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-6px)" }], { duration: 220, easing: "ease-in", fill: "forwards", delay: k * 20 }); });
    outs[0].finished.then(function () {
      fillTexts(i);
      els.forEach(function (e, k) { outs[k].cancel(); e.animate([{ transform: "translateY(100%)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 420, easing: "cubic-bezier(.22,1,.36,1)", delay: k * 25, fill: "backwards" }); });
      rows.forEach(function (e, k) { e.getAnimations().forEach(function (a) { a.cancel(); }); e.animate([{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }], { duration: 460, easing: "cubic-bezier(.22,1,.36,1)", delay: 60 + k * 30, fill: "backwards" }); });
    }).catch(function () {});
  }

  /* ---------- selector ---------- */
  function placeSelector(i, instant) {
    var b = thumbs[i], u = unit();
    var center = b.offsetLeft + b.offsetWidth / 2;
    var rail = track.parentNode, view = rail.clientWidth - 36 * u;
    var off = Math.max(0, Math.min(center - view / 2, track.scrollWidth - view));
    track.style.transform = "translateX(" + (-off) + "px)";
    var x = center - pill.offsetWidth / 2;
    if (instant || reduce || !pill.animate) { pill.style.transform = "translateX(" + x + "px)"; }
    else {
      var from = getComputedStyle(pill).transform;
      pill.style.transform = "translateX(" + x + "px)";
      pill.animate([{ transform: from === "none" ? "translateX(0)" : from }, { transform: "translateX(" + x + "px)" }], { duration: 750, easing: "cubic-bezier(.22,1,.36,1)" });
    }
    thumbs.forEach(function (t, k) { t.classList.toggle("on", k === i); t.setAttribute("aria-selected", String(k === i)); });
    $("#stPrev").disabled = i === 0; $("#stNext").disabled = i === PLANS.length - 1;
  }

  /* ---------- cambiar de plan ---------- */
  function go(i, force) {
    i = Math.max(0, Math.min(PLANS.length - 1, i));
    if (i === idx && !force) return;
    if (busy) { queued = i; return; }
    var dir = i > idx ? 1 : -1, old = layers[idx], nw = layers[i], prev = idx;
    idx = i;
    setTheme(i);
    placeSelector(i);
    labelThumbs();
    swapTexts(i);
    swapGiant(i);
    if (reduce || !old.animate) {
      old.classList.remove("on"); nw.classList.add("on");
      return;
    }
    busy = true;
    var sh = $("#stShadow"); sh.animate([{ opacity: 1 }, { opacity: .35 }, { opacity: 1 }], { duration: 1100, easing: "ease-in-out" });
    var outA = old.animate([{ transform: "none", opacity: 1 }, { transform: "translateX(" + (-dir * 34) + "%) rotate(" + (-dir * 7) + "deg)", opacity: 0 }],
      { duration: 380, easing: "cubic-bezier(.45,0,.55,1)", fill: "forwards" });
    outA.finished.then(function () { old.classList.remove("on"); outA.cancel(); }).catch(function () {});
    nw.classList.add("on");
    var inA = nw.animate([{ transform: "translateX(" + (dir * 34) + "%) rotate(" + (dir * 7) + "deg)", opacity: 0 }, { transform: "none", opacity: 1 }],
      { duration: 820, delay: 380, easing: "cubic-bezier(.22,1,.36,1)", fill: "backwards" });
    inA.finished.then(done, done);
    function done() {
      busy = false;
      if (prev !== idx && layers[prev] !== nw) layers[prev].classList.remove("on");
      if (queued !== null) { var q = queued; queued = null; go(q); }
    }
  }
  function swapGiant(i) {
    var my = ++token;
    if (reduce) { buildGiant(i); return; }
    var olds = $$(".ch", giant);
    if (!olds.length) { raise(buildGiant(i)); return; }
    var last;
    olds.forEach(function (c, k) {
      last = c.animate([{ transform: getComputedStyle(c).transform === "none" ? "translateY(0)" : getComputedStyle(c).transform }, { transform: "translateY(105%)" }],
        { duration: 320, delay: k * 16, easing: "cubic-bezier(.5,0,.75,0)", fill: "forwards" });
    });
    last.finished.then(function () { if (my !== token) return; raise(buildGiant(i)); }).catch(function () {});
  }
  function raise(chs, base) {
    chs.forEach(function (c, k) {
      c.animate([{ transform: "translateY(105%)" }, { transform: "translateY(0)" }], { duration: base ? 1000 : 820, delay: (base || 0) + k * (base ? 45 : 34), easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" });
    });
  }
  function step(d) { go(idx + d); }

  /* ---------- autoplay ---------- */
  var auto = null, autoStopped = false, onStage = true;
  function startAuto() { if (reduce || autoStopped || auto) return; auto = setInterval(function () { if (onStage && !document.hidden) go((idx + 1) % PLANS.length); }, 4200); }
  function stopAuto() { autoStopped = true; if (auto) { clearInterval(auto); auto = null; } }

  /* ---------- entradas ---------- */
  $("#stPrev").addEventListener("click", function () { stopAuto(); step(-1); });
  $("#stNext").addEventListener("click", function () { stopAuto(); step(1); });
  document.addEventListener("keydown", function (e) {
    if (!onStage || e.target.closest && e.target.closest("input,textarea,select,[contenteditable]") || document.body.classList.contains("modal-open") || document.body.classList.contains("booking-open")) return;
    if (e.key === "ArrowRight") { stopAuto(); step(1); }
    else if (e.key === "ArrowLeft") { stopAuto(); step(-1); }
    else if ((e.key === "b" || e.key === "B") && !e.metaKey && !e.ctrlKey) { stopAuto(); addToBooking(); }
  });
  var tx = 0, ty = 0;
  stage.addEventListener("touchstart", function (e) { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
  stage.addEventListener("touchend", function (e) {
    var dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) && !e.target.closest(".st-rail")) { stopAuto(); step(dx < 0 ? 1 : -1); }
  }, { passive: true });

  /* Rueda / trackpad: un plan por gesto, sólo con la portada arriba del todo (escritorio).
     En el último plan (o subiendo en el primero) la página vuelve a desplazarse normal. */
  var hist = [], lastT = 0, lastDir = 0, armed = true, lastStep = 0, qDir = 0, qTimer = null;
  function requestStep(d) {
    var now = performance.now();
    if (now - lastStep >= 1200) { lastStep = now; step(d); return; }
    qDir = d;
    if (!qTimer) qTimer = setTimeout(function () { qTimer = null; if (qDir) { lastStep = performance.now(); step(qDir); qDir = 0; } }, 1200 - (now - lastStep));
  }
  window.addEventListener("wheel", function (e) {
    if (!desk.matches || window.scrollY > 4 || document.body.classList.contains("modal-open") || document.body.classList.contains("booking-open")) return;
    var k = e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? innerHeight : 1;
    var dy = e.deltaY * k, dx = e.deltaX * k, v = Math.abs(dy) >= Math.abs(dx) ? dy : dx;
    if (!v) return;
    var dir = v > 0 ? 1 : -1;
    if ((dir > 0 && idx >= PLANS.length - 1 && !busy && !qTimer) || (dir < 0 && idx <= 0 && !busy && !qTimer)) return; // deja desplazar la página
    e.preventDefault();
    stopAuto();
    var now = performance.now(), a = Math.abs(v);
    if (now - lastT > 180 || dir !== lastDir) { hist = []; armed = true; }
    lastT = now; lastDir = dir;
    var prevA = hist.length ? hist[hist.length - 1] : 0;
    if (hist.length && a < prevA * 0.97) armed = true;
    var avg = hist.length ? hist.slice(-4).reduce(function (s, x) { return s + x; }, 0) / Math.min(4, hist.length) : 0;
    if (armed && (!hist.length || a > avg * 1.35 + 2)) { requestStep(dir); armed = false; }
    else if (hist.length >= 2 && a >= avg * 0.98 && a >= 8 && now - lastStep >= 1200) { requestStep(dir); }
    hist.push(a); if (hist.length > 8) hist.shift();
  }, { passive: false });

  /* ---------- acciones ---------- */
  $("#stX").addEventListener("click", function () { stopAuto(); if (A()) A().openModal(PLANS[idx].id); });
  $("#stY").addEventListener("click", function () {
    stopAuto(); var p = P(idx); if (!p || !A()) return;
    window.open(A().waLink(ui("wa").replace("{p}", p[L()].nombre).replace("{v}", money(p.precio))), "_blank", "noopener");
  });
  $("#stB").addEventListener("click", function () { stopAuto(); addToBooking(); });
  $("#stGo").addEventListener("click", function () { stopAuto(); });

  var count = 0, total = 0, shownTotal = 0;
  document.addEventListener("hui:people", function (e) { count = e.detail.n; total = e.detail.total; renderBar(); });
  function renderBar(animateTotal) {
    $("#stCount").textContent = count;
    $("#stCountLbl").textContent = count === 1 ? ui("persona") : ui("personas");
    var badge = $("#stBadge"); badge.textContent = count; badge.style.scale = count ? "1" : "0";
    $("#stFill").style.width = count ? Math.min(100, 22 + count * 13) + "%" : "0%";
    if (!animateTotal || reduce) { shownTotal = total; $("#stTotal").textContent = money(total); return; }
    var from = shownTotal, to = total, t0 = performance.now();
    (function tick(now) {
      var k = Math.min(1, (now - t0) / 900), e = 1 - Math.pow(1 - k, 3);
      shownTotal = Math.round(from + (to - from) * e); $("#stTotal").textContent = money(shownTotal);
      if (k < 1) requestAnimationFrame(tick);
    })(t0);
  }
  var toastT;
  function toast(msg) { var t = $("#stToast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove("show"); }, 3200); }

  function addToBooking() {
    var i = idx, p = P(i); if (!p || !A()) return;
    var key = $("#stB .st-key");
    var land = function () {
      A().addPlan(PLANS[i].id);
      renderBar(true);
      var b = $("#stBadge");
      if (!reduce) {
        b.animate([{ scale: 0 }, { scale: 1.35 }, { scale: 1 }], { duration: 480, easing: "ease-out" });
        key.animate([{ transform: "scale(1)" }, { transform: "scale(1.28,.8)" }, { transform: "scale(.9,1.1)" }, { transform: "scale(1)" }], { duration: 520, easing: "ease-out" });
      }
      toast(ui("agregado").replace("{p}", p[L()].nombre).replace("{n}", count + " " + (count === 1 ? ui("persona") : ui("personas"))));
    };
    if (reduce) { land(); return; }
    var src = layers[i].querySelector("img"), r = $("#stObj").getBoundingClientRect(), kr = key.getBoundingClientRect();
    var fl = document.createElement("div"); fl.className = "flyer";
    fl.style.cssText = "left:0;top:0;width:" + r.width + "px;height:" + r.height + "px";
    var im = src.cloneNode(); if (PLANS[i].flip) im.style.transform = "scaleX(-1)"; fl.appendChild(im); document.body.appendChild(fl);
    var sx = r.left, sy = r.top, ex = kr.left + kr.width / 2 - r.width / 2, ey = kr.top + kr.height / 2 - r.height / 2;
    var cx = (sx + ex) / 2 + (ex - sx) * 0.1, cy = Math.min(sy, ey) - 160, frames = [];
    for (var n = 0; n <= 16; n++) {
      var t = n / 16, x = (1 - t) * (1 - t) * sx + 2 * (1 - t) * t * cx + t * t * ex, y = (1 - t) * (1 - t) * sy + 2 * (1 - t) * t * cy + t * t * ey;
      frames.push({ transform: "translate(" + x + "px," + y + "px) scale(" + (1 - 0.9 * t) + ") rotate(" + (-18 * t) + "deg)", opacity: t > 0.92 ? 0 : 1 });
    }
    var an = fl.animate(frames, { duration: 950, easing: "cubic-bezier(.45,0,.35,1)", fill: "forwards" });
    an.finished.then(function () { fl.remove(); land(); }, function () { fl.remove(); land(); });
  }

  /* ---------- parallax y flotación (un solo bucle) ---------- */
  var pxEls = $$(".px", stage), mx = 0, my = 0, tmx = 0, tmy = 0, floatOn = false, t0 = performance.now(), rafOn = false;
  stage.addEventListener("pointermove", function (e) {
    if (!fine.matches) return;
    var r = stage.getBoundingClientRect();
    tmx = ((e.clientX - r.left) / r.width) * 2 - 1; tmy = ((e.clientY - r.top) / r.height) * 2 - 1;
  });
  stage.addEventListener("pointerleave", function () { tmx = 0; tmy = 0; });
  function loop(now) {
    if (!onStage) { rafOn = false; return; }
    mx += (tmx - mx) * 0.07; my += (tmy - my) * 0.07;
    var u = U(), on = desk.matches && fine.matches;
    pxEls.forEach(function (el) {
      var d = +el.dataset.d || 0;
      el.style.translate = on ? (-mx * d * u).toFixed(2) + "px " + (-my * d * 0.6 * u).toFixed(2) + "px" : "";
    });
    var bob = floatOn ? Math.sin((now - t0) / 1000 * 2 * Math.PI / 4.2) : 0;
    float.style.transform = "translate3d(" + (on ? mx * 8 * u : 0).toFixed(2) + "px," + (bob * -7 * u).toFixed(2) + "px,0) rotateY(" + (on ? mx * 9 : 0).toFixed(2) + "deg) rotateX(" + (on ? -my * 5 : 0).toFixed(2) + "deg)";
    $("#stShadow").style.scale = (1 + bob * 0.05).toFixed(3) + " 1";
    requestAnimationFrame(loop);
  }
  function runLoop() { if (!rafOn && !reduce) { rafOn = true; requestAnimationFrame(loop); } }

  /* ---------- cabecera y visibilidad ---------- */
  var top = document.getElementById("top");
  function onScroll() {
    var h = stage.offsetHeight - 80;
    var was = onStage; onStage = window.scrollY < h;
    if (top) top.classList.toggle("on-stage", onStage && window.scrollY < 40);
    document.body.classList.toggle("stage-view", onStage);
    if (onStage && !was) runLoop();
  }
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- idioma ---------- */
  document.addEventListener("hui:lang", function () {
    fillTexts(idx); labelThumbs(); renderBar();
    var my = ++token; buildGiant(idx);
  });
  var rT; window.addEventListener("resize", function () { clearTimeout(rT); rT = setTimeout(function () { refEm = 0; setGk(PLANS[idx].giant[L()] || PLANS[idx].giant.es); placeSelector(idx, true); }, 120); });

  /* ---------- intro ---------- */
  function intro() {
    if (intro.done) return; intro.done = true;
    var root = document.documentElement;
    root.classList.add("notr"); setTheme(idx); void root.offsetWidth;
    fillTexts(idx); labelThumbs(); renderBar();
    var chs = buildGiant(idx);
    placeSelector(idx, true);
    stage.classList.remove("pre");
    requestAnimationFrame(function () { root.classList.remove("notr"); });
    onScroll();
    if (reduce) { introDone = true; return; }
    var E = "cubic-bezier(.22,1,.36,1)", u = unit(), anims = [];
    var fade = function (el, delay, dy) {
      if (!el) return;
      anims.push(el.animate([{ opacity: 0, transform: (getComputedStyle(el).transform === "none" ? "" : getComputedStyle(el).transform + " ") + "translateY(" + (dy || 14) * u + "px)" }, { opacity: 1 }],
        { duration: 800, delay: delay, easing: E, fill: "backwards" }));
    };
    raise(chs, 120);
    anims.push($("#stObj").animate([
      { opacity: 0, transform: "translate(-50%,-50%) translateY(-14%) scale(.94) rotate(-4deg)" },
      { opacity: 1, offset: .35 },
      { transform: "translate(-50%,-50%) translateY(1.2%) scale(1.005) rotate(.4deg)", offset: .72 },
      { transform: "translate(-50%,-50%)" }
    ], { duration: 1500, delay: 380, easing: "cubic-bezier(.33,1,.68,1)", fill: "backwards" }));
    anims.push($("#stShadow").animate([{ opacity: 0, scale: ".5 .6" }, { opacity: 1, scale: "1 1" }], { duration: 1300, delay: 520, easing: E, fill: "backwards" }));
    fade($(".st-intro"), 650);
    fade($(".st-word"), 720);
    $$(".st-head, .st-row", stage).forEach(function (r, k) { fade(r, 800 + k * 90, 12); });
    fade($(".st-desc"), 1000);
    fade($(".st-ship"), 1080);
    $$(".st-act", stage).forEach(function (a, k) { fade(a, 1120 + k * 70, 10); });
    var pops = [$("#stPrev")].concat(thumbs, [$("#stNext")]);
    pops.forEach(function (b, k) {
      var tr = getComputedStyle(b).transform; tr = tr === "none" ? "" : tr;
      anims.push(b.animate([{ opacity: 0, transform: tr + " scale(.55)" }, { opacity: 1, transform: tr + " scale(1)" }], { duration: 700, delay: 760 + k * 55, easing: "cubic-bezier(.34,1.56,.64,1)", fill: "backwards" }));
    });
    anims.push(pill.animate([{ clipPath: "inset(60% 0 0 0 round 999px)" }, { clipPath: "inset(0 round 999px)" }], { duration: 700, delay: 980, easing: E, fill: "backwards" }));
    Promise.all(anims.map(function (a) { return a.finished.catch(function () {}); })).then(function () {
      introDone = true; floatOn = true; t0 = performance.now(); startAuto();
    });
    runLoop();
  }
  function ready() {
    var first = layers[idx].querySelector("img");
    var waits = [document.fonts ? document.fonts.load('900 100px "SG"').catch(function () {}) : null,
                 first.decode ? first.decode().catch(function () {}) : null];
    Promise.race([Promise.all(waits), new Promise(function (r) { setTimeout(r, 2500); })]).then(intro);
    setTimeout(intro, 4000);
  }
  /* espera a que main.js publique HuiApp (precios, idioma) */
  function boot() { if (window.HuiApp) ready(); else setTimeout(boot, 30); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
