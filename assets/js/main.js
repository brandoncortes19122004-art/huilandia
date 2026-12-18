/* =====================================================================
   HUILANDIA PARAPENTE · Lógica de la página
   ===================================================================== */
(function () {
  "use strict";

  var CFG = window.HUILANDIA_CONFIG || {};
  var DATA = window.HUILANDIA || {};
  var WA = CFG.whatsapp || "573232254130";
  var lang = "es";
  var sb = null;              // cliente de Supabase (solo si está configurado)
  var sending = false;

  /* ---------- utilidades ---------- */
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function t(k) { return DATA.ui[lang][k]; }
  function money(n) { return "$" + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, "."); }
  function waLink(text) { return "https://wa.me/" + WA + "?text=" + encodeURIComponent(text); }
  function pad(n) { return String(n).padStart(2, "0"); }
  function localISO(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function today() { return localISO(new Date()); }
  function plusDays(n) { var d = new Date(); d.setDate(d.getDate() + n); return localISO(d); }
  function prettyDate(iso) {
    var p = iso.split("-"), d = new Date(+p[0], +p[1] - 1, +p[2]);
    var s = d.toLocaleDateString(lang === "es" ? "es-CO" : "en-US", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    return s.charAt(0).toUpperCase() + s.slice(1);
  }
  function pkg(id) { return DATA.paquetes.filter(function (p) { return p.id === id; })[0]; }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

  /* ---------- idioma ---------- */
  function captureSpanish() {
    $$("[data-i18n]").forEach(function (n) { n.dataset.es = n.textContent; });
    $$("[data-i18n-html]").forEach(function (n) { n.dataset.es = n.innerHTML; });
  }
  function applyLang(l) {
    lang = l === "en" ? "en" : "es";
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach(function (n) {
      var k = n.getAttribute("data-i18n");
      n.textContent = lang === "en" && DATA.en[k] != null ? DATA.en[k] : n.dataset.es;
    });
    $$("[data-i18n-html]").forEach(function (n) {
      var k = n.getAttribute("data-i18n-html");
      n.innerHTML = lang === "en" && DATA.en[k] != null ? DATA.en[k] : n.dataset.es;
    });
    $$(".lang button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === lang)); });
    $$(".js-wa").forEach(function (a) { a.href = waLink(t("waGeneral")); });
    renderOffers(); renderSpecials(); renderFaq(); fillSelects(); updateTotal(); updateSendLabel();
    if (currentPkg) fillModal(currentPkg, true);
    try { localStorage.setItem("hp_lang", lang); } catch (e) {}
    document.dispatchEvent(new CustomEvent("hui:lang", { detail: lang }));
  }

  /* ---------- fotos: siempre la versión adecuada, nunca ampliada ---------- */
  function photo(name) {
    var max = (DATA.fotosHQ || {})[name];
    if (!max) return { src: "assets/img/" + name + "-600.webp", srcset: "", small: true };
    return { src: "assets/img/" + name + "-1000.webp", small: false,
      srcset: "assets/img/" + name + "-640.webp 640w, assets/img/" + name + "-1000.webp 1000w, assets/img/" + name + "-" + max + ".webp " + max + "w" };
  }
  function setPhoto(img, name, sizes) {
    var f = photo(name); img.src = f.src;
    if (f.srcset) { img.srcset = f.srcset; img.sizes = sizes || "100vw"; } else { img.removeAttribute("srcset"); img.removeAttribute("sizes"); }
    img.classList.toggle("is-small", f.small);
    return f;
  }
  window.HuiPhoto = { photo: photo, set: setPhoto };

  /* ---------- vuelos y precios: tarjetas comparables ---------- */
  function renderOffers() {
    var box = $("#offers"); if (!box) return;
    box.textContent = "";
    DATA.paquetes.forEach(function (p, i) {
      var L = p[lang];
      var art = el("article", "pk pk-" + p.id + (p.destacado ? " is-featured" : ""));
      var media = el("button", "pk-media"); media.type = "button"; media.setAttribute("aria-label", t("verDetalles") + ": " + L.nombre);
      var img = el("img"); setPhoto(img, p.portada, "(max-width: 640px) 92vw, (max-width: 1100px) 46vw, 300px");
      img.alt = L.nombre; img.loading = "lazy"; img.decoding = "async"; img.width = 640; img.height = 480;
      media.appendChild(img);
      if (p.destacado) media.appendChild(el("span", "pk-flag", t("masElegido")));
      media.addEventListener("click", function () { openModal(p.id); });
      var body = el("div", "pk-body");
      body.appendChild(el("p", "pk-tag", pad(i + 1) + " · " + L.tag));
      body.appendChild(el("h3", "pk-name", L.nombre));
      var price = el("p", "pk-price");
      price.appendChild(el("strong", "", money(p.precio)));
      price.appendChild(el("span", "", "COP · " + (p.porPersona ? t("porPersona") : t("valorPaquete"))));
      body.appendChild(price);
      if (p.porPersona) body.appendChild(el("p", "pk-pair", t("pareja2") + ": " + money(p.precio * 2)));
      body.appendChild(el("p", "pk-short", L.corto));
      var ul = el("ul", "pk-inc");
      L.incluye.forEach(function (x) { ul.appendChild(el("li", "", x)); });
      body.appendChild(ul);
      var acts = el("div", "pk-acts");
      var b2 = el("button", "btn btn-primary"); b2.type = "button"; b2.textContent = t("reservar");
      b2.addEventListener("click", function () { choosePackage(p.id); });
      var b1 = el("button", "btn btn-line"); b1.type = "button"; b1.textContent = t("verDetalles");
      b1.addEventListener("click", function () { openModal(p.id); });
      acts.appendChild(b2); acts.appendChild(b1);
      body.appendChild(acts);
      art.appendChild(media); art.appendChild(body);
      box.appendChild(art);
    });
  }

  /* ---------- planes especiales (pedida, cumpleaños, aventura) ---------- */
  function renderSpecials() {
    var box = $("#specials"); if (!box) return;
    box.textContent = "";
    ["pedida", "cumple", "aventura"].forEach(function (id) {
      var p = pkg(id); if (!p || !p.especial) return;
      var L = p[lang], E = p.especial[lang];
      var card = el("article", "sp sp-" + id);
      var media = el("div", "sp-media");
      (p.especial.fotos || p.fotos.slice(0, 2)).forEach(function (src, k) {
        var img = el("img"); img.src = src; img.alt = k ? "" : L.nombre; img.loading = "lazy"; img.decoding = "async"; img.width = 300; img.height = 400;
        media.appendChild(img);
      });
      media.addEventListener("click", function () { openModal(id); });
      card.appendChild(media);
      card.appendChild(el("span", "sp-badge", E.badge));
      var body = el("div", "sp-body");
      body.appendChild(el("p", "sp-kick", L.tag));
      body.appendChild(el("h3", "sp-title", L.nombre));
      body.appendChild(el("p", "sp-hook", E.hook));
      var ul = el("ul", "sp-inc");
      E.destacados.forEach(function (x) { ul.appendChild(el("li", "", x)); });
      body.appendChild(ul);
      var foot = el("div", "sp-foot");
      var pr = el("p", "sp-price");
      pr.appendChild(el("strong", "", money(p.precio)));
      pr.appendChild(el("span", "", "COP · " + (p.porPersona ? t("porPersona") : t("valorPaquete"))));
      foot.appendChild(pr);
      var go = el("button", "btn btn-primary sp-go"); go.type = "button"; go.textContent = E.cta;
      go.addEventListener("click", function () { choosePackage(id); });
      var more = el("button", "sp-more"); more.type = "button"; more.textContent = t("verDetalles");
      more.addEventListener("click", function () { openModal(id); });
      foot.appendChild(go); foot.appendChild(more);
      body.appendChild(foot);
      card.appendChild(body);
      box.appendChild(card);
    });
  }

  /* ---------- preguntas frecuentes ---------- */
  function renderFaq() {
    var box = $("#faqList"); if (!box) return;
    box.textContent = "";
    DATA.faq[lang].forEach(function (g) {
      var group = el("div", "faq-group");
      group.appendChild(el("h3", "faq-group-title", g.grupo));
      g.items.forEach(function (q) {
        var d = el("details");
        var s = el("summary", "", q[0]);
        var a = el("div", "faq-a"); a.innerHTML = q[1]; /* contenido fijo escrito en contenido.js */
        d.appendChild(s); d.appendChild(a); group.appendChild(d);
      });
      box.appendChild(group);
    });
  }

  /* ---------- modal de paquete ---------- */
  var currentPkg = null, lastFocus = null;
  function fillModal(p, keep) {
    var L = p[lang];
    $("#mTag").textContent = L.tag;
    $("#mTitle").textContent = L.nombre;
    $("#mDesc").textContent = L.desc;
    $("#mPrice").textContent = money(p.precio) + " COP";
    $("#mUnit").textContent = p.porPersona ? t("porPersona") : t("valorPaquete");
    var inc = $("#mInc"); inc.textContent = "";
    L.incluye.forEach(function (x) { inc.appendChild(el("li", "", x)); });
    $("#mWa").href = waLink(t("waPkg") + L.nombre);
    if (!keep) {
      setMain(p.fotos[0], L.nombre);
      var th = $("#mThumbs"); th.textContent = "";
      p.fotos.forEach(function (src, i) {
        var b = el("button"); b.type = "button"; b.setAttribute("aria-label", t("foto") + " " + (i + 1));
        if (i === 0) b.className = "on";
        var im = el("img"); im.src = photo(src).small ? photo(src).src : "assets/img/" + src + "-640.webp"; im.alt = ""; b.appendChild(im);
        b.addEventListener("click", function () {
          $$("#mThumbs button").forEach(function (x) { x.className = ""; }); b.className = "on"; setMain(src, L.nombre);
        });
        th.appendChild(b);
      });
    }
  }
  function setMain(name, alt) { var im = $("#mImg"); setPhoto(im, name, "(max-width: 760px) 100vw, 560px"); im.alt = alt; }
  function openModal(id) {
    var p = pkg(id); if (!p) return;
    lastFocus = document.activeElement; currentPkg = p;
    fillModal(p, false);
    var m = $("#modal"); m.hidden = false;
    document.body.classList.add("no-scroll", "modal-open");
    requestAnimationFrame(function () { m.classList.add("open"); $(".x", m).focus(); });
  }
  function closeModal() {
    var m = $("#modal"); if (m.hidden) return;
    m.classList.remove("open"); m.hidden = true; currentPkg = null;
    document.body.classList.remove("no-scroll", "modal-open");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  /* ---------- formulario de reserva ---------- */
  var F = {};
  var MAXP = 15;
  var SHORT = { es: { vuelo: "Vuelo", aventura: "Aventura", cumple: "Cumpleaños", pedida: "Pedida / novia" }, en: { vuelo: "Flight", aventura: "Adventure", cumple: "Birthday", pedida: "Proposal" } };
  function pkgLabel(p) { return ((SHORT[lang] || SHORT.es)[p.id] || p[lang].nombre) + " · " + money(p.precio); }
  function rows() { return $$("#peopleList .person"); }
  function people() {
    return rows().map(function (r) {
      return { nombre: $(".p-name", r).value.trim().replace(/\s+/g, " "), paquete: $(".p-pkg", r).value };
    });
  }
  function fillRowSelect(sel, v) {
    sel.textContent = "";
    DATA.paquetes.forEach(function (p) { var o = el("option", "", pkgLabel(p)); o.value = p.id; sel.appendChild(o); });
    sel.value = v || "vuelo";
  }
  function fillSelects() { rows().forEach(function (r) { var s = $(".p-pkg", r); fillRowSelect(s, s.value); }); renumberPeople(); }
  function addPerson(pkgId, nombre, silent) {
    var list = $("#peopleList"); if (!list || rows().length >= MAXP) return null;
    var li = el("li", "person");
    var n = el("span", "p-n");
    var name = el("input", "p-name"); name.type = "text"; name.maxLength = 80; name.autocomplete = "off";
    if (nombre) name.value = nombre;
    var sel = el("select", "p-pkg"); fillRowSelect(sel, pkgId || (rows().length ? $(".p-pkg", rows()[rows().length - 1]).value : "vuelo"));
    var price = el("span", "p-price");
    var rm = el("button", "p-rm"); rm.type = "button"; rm.innerHTML = "&times;";
    rm.addEventListener("click", function () { if (rows().length > 1) { li.remove(); updateTotal(); } });
    name.addEventListener("input", function () { name.dataset.manual = "1"; setErr("personas", false); });
    sel.addEventListener("change", updateTotal);
    li.appendChild(n); li.appendChild(name); li.appendChild(sel); li.appendChild(price); li.appendChild(rm);
    list.appendChild(li);
    updateTotal();
    if (!silent) name.focus({ preventScroll: true });
    return li;
  }
  function renumberPeople() {
    var rs = rows();
    rs.forEach(function (r, i) {
      $(".p-n", r).textContent = i + 1;
      var nm = $(".p-name", r);
      nm.placeholder = t("nombrePersona").replace("{n}", i + 1);
      nm.setAttribute("aria-label", t("nombrePersona").replace("{n}", i + 1));
      $(".p-pkg", r).setAttribute("aria-label", t("planPersona").replace("{n}", i + 1));
      var rm = $(".p-rm", r); rm.setAttribute("aria-label", t("quitar") + " " + (i + 1)); rm.disabled = rs.length <= 1;
      var p = pkg($(".p-pkg", r).value); $(".p-price", r).textContent = p ? money(p.precio) : "";
    });
    var add = $("#addPerson"); if (add) add.disabled = rs.length >= MAXP;
  }
  function pax() { return rows().length; }
  function resetPeople(pkgId) { $("#peopleList").textContent = ""; addPerson(pkgId || "vuelo", "", true); syncFirstName(); }
  function syncFirstName() {
    var r = rows()[0]; if (!r || !F.nombre) return;
    var nm = $(".p-name", r);
    if (!nm.dataset.manual) nm.value = F.nombre.value.trim();
  }
  function totalOf(list) { return list.reduce(function (s, x) { var p = pkg(x.paquete); return s + (p ? p.precio : 0); }, 0); }
  function groups(list) {
    var g = {}, order = [];
    list.forEach(function (x) { if (!g[x.paquete]) { g[x.paquete] = 0; order.push(x.paquete); } g[x.paquete]++; });
    return order.map(function (id) { return { p: pkg(id), n: g[id] }; });
  }
  function updateTotal() {
    if (!$("#peopleList")) return;
    renumberPeople();
    var list = people(), box = $("#totalLines"); box.textContent = "";
    groups(list).forEach(function (g) {
      var li = el("li");
      li.appendChild(el("span", "", g.p[lang].nombre + " × " + g.n));
      li.appendChild(el("b", "", money(g.p.precio * g.n)));
      box.appendChild(li);
    });
    $("#total").textContent = money(totalOf(list)) + " COP";
    $("#totalNote").textContent = t("notaPersonas").replace("{n}", list.length);
    var touched = list.length > 1 || list.some(function (x) { return x.nombre; }) || peopleTouched;
    document.dispatchEvent(new CustomEvent("hui:people", { detail: { n: touched ? list.length : 0, total: touched ? totalOf(list) : 0 } }));
  }
  var peopleTouched = false;
  /* Agrega una persona con el plan elegido (desde la portada), sin mover la página */
  function addPlan(id) {
    var rs = rows();
    if (!peopleTouched && rs.length === 1 && !$(".p-name", rs[0]).value.trim()) { $(".p-pkg", rs[0]).value = id; }
    else addPerson(id, "", true);
    peopleTouched = true;
    updateTotal();
  }
  function updateSendLabel() {
    var lbl = $("#sendLabel"); if (!lbl) return;
    if (!sb && !CFG.sheetsUrl) lbl.textContent = t("enviarWa");
  }
  function choosePackage(id) {
    closeModal();
    var rs = rows(), empty = rs.filter(function (r) { return !$(".p-name", r).value.trim(); });
    var fresh = rs.length === 1 && !$(".p-name", rs[0]).dataset.manual;
    if (fresh) {
      $(".p-pkg", rs[0]).value = id;
      if (id === "pedida") addPerson("pedida", "", true);
    } else if (empty.length) {
      $(".p-pkg", empty[0]).value = id;
    } else {
      addPerson(id, "", true);
      if (id === "pedida") addPerson("pedida", "", true);
    }
    updateTotal();
    openBooking();
  }

  /* ---------- panel de reserva (se abre deslizándose, con el parapente volando) ---------- */
  var bkLast = null;
  function openBooking() {
    var bk = $("#booking"); if (!bk || !bk.hidden) return;
    bkLast = document.activeElement;
    closeModal();
    document.body.classList.remove("menu-open");
    $("#bkDone").hidden = true; $(".bk-body", bk).hidden = false;
    bk.hidden = false; document.body.classList.add("booking-open");
    $(".bk-x", bk).setAttribute("aria-label", lang === "en" ? "Close" : "Cerrar");
    var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches, panel = $(".bk-panel", bk), back = $(".bk-back", bk), gl = $("#bkGlider");
    var focusFirst = function () { (F.nombre.value ? $(".p-name", rows()[rows().length - 1]) : F.nombre).focus({ preventScroll: true }); };
    if (reduce || !panel.animate) { gl.style.display = "none"; focusFirst(); return; }
    back.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 450, easing: "ease-out" });
    panel.animate([{ transform: "translateX(104%)" }, { transform: "translateX(-1.5%)", offset: .78 }, { transform: "translateX(0)" }],
      { duration: 760, delay: 260, easing: "cubic-bezier(.22,1,.36,1)", fill: "backwards" });
    $$(".bk-head, .form > *", panel).slice(0, 8).forEach(function (el, k) {
      el.animate([{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }], { duration: 520, delay: 640 + k * 55, easing: "cubic-bezier(.22,1,.36,1)", fill: "backwards" });
    });
    // el parapente vuela sólo sobre la zona oscurecida (nunca sobre el panel ni sus textos)
    var W = window.innerWidth, H = window.innerHeight, pw = panel.offsetWidth, free = W - pw;
    var gw = Math.min(170, free * 0.3);
    if (free >= 300 && gw >= 90) {
      gl.style.display = "block"; gl.style.width = gw + "px";
      var a = gl.animate([
        { transform: "translate(" + (-gw) + "px," + (H * 0.62) + "px) rotate(-12deg) scale(.8)", opacity: 0 },
        { transform: "translate(" + (free * 0.25) + "px," + (H * 0.34) + "px) rotate(-5deg) scale(1)", opacity: 1, offset: .4 },
        { transform: "translate(" + (free - gw - 24) + "px," + (H * 0.16) + "px) rotate(4deg) scale(.92)", opacity: 1, offset: .82 },
        { transform: "translate(" + (free - gw - 30) + "px," + (H * 0.12) + "px) rotate(6deg) scale(.85)", opacity: 0 }
      ], { duration: 1500, easing: "cubic-bezier(.45,0,.35,1)" });
      a.finished.then(function () { gl.style.display = "none"; }, function () { gl.style.display = "none"; });
    } else { gl.style.display = "none"; }
    setTimeout(focusFirst, 800);
  }
  function closeBooking() {
    var bk = $("#booking"); if (!bk || bk.hidden) return;
    var panel = $(".bk-panel", bk), done = function () { bk.hidden = true; document.body.classList.remove("booking-open"); if (bkLast && bkLast.focus) bkLast.focus({ preventScroll: true }); };
    if (!panel.animate || matchMedia("(prefers-reduced-motion: reduce)").matches) { done(); return; }
    $(".bk-back", bk).animate([{ opacity: 1 }, { opacity: 0 }], { duration: 380, easing: "ease-in", fill: "forwards" });
    panel.animate([{ transform: "none" }, { transform: "translateX(104%)" }], { duration: 420, easing: "cubic-bezier(.5,0,.75,0)", fill: "forwards" })
      .finished.then(function () { panel.getAnimations().forEach(function (x) { x.cancel(); }); $(".bk-back", bk).getAnimations().forEach(function (x) { x.cancel(); }); done(); });
  }
  /* animación de éxito antes de pasar a WhatsApp */
  function celebrate() {
    var bk = $("#booking"); if (!bk || bk.hidden) return;
    $(".bk-body", bk).hidden = true; var d = $("#bkDone"); d.hidden = false;
    if (d.animate) d.animate([{ opacity: 0, transform: "scale(.96)" }, { opacity: 1, transform: "none" }], { duration: 420, easing: "cubic-bezier(.22,1,.36,1)" });
  }
  function setErr(id, bad) { var w = $("#w-" + id); if (w) w.classList.toggle("bad", bad); return !bad; }
  function cleanPhone(v) { return v.replace(/[^0-9+]/g, ""); }
  function validate() {
    var ok = true;
    syncFirstName();
    var nombre = F.nombre.value.trim().replace(/\s+/g, " ");
    ok = setErr("nombre", nombre.length < 3 || nombre.length > 80) && ok;
    ok = setErr("telefono", !/^\+?[0-9]{7,15}$/.test(cleanPhone(F.telefono.value))) && ok;
    ok = setErr("email", !/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(F.email.value.trim()) || F.email.value.length > 120) && ok;
    var f = F.fecha.value;
    ok = setErr("fecha", !/^\d{4}-\d{2}-\d{2}$/.test(f) || f < today() || f > plusDays(365)) && ok;
    var list = people(), badP = !list.length || list.length > MAXP;
    rows().forEach(function (r, i) {
      var bad = list[i].nombre.length < 2 || !pkg(list[i].paquete);
      r.classList.toggle("bad", bad); if (bad) badP = true;
    });
    ok = setErr("personas", badP) && ok;
    ok = setErr("consent", !F.consent.checked) && ok;
    return ok;
  }
  function payload() {
    var list = people();
    return {
      paquete: list[0].paquete,
      personas: list,
      nombre: F.nombre.value.trim().replace(/\s+/g, " "),
      telefono: cleanPhone(F.telefono.value),
      email: F.email.value.trim().toLowerCase(),
      fecha_deseada: F.fecha.value,
      pasajeros: list.length,
      total: totalOf(list),
      jornada: "sin_preferencia",
      observaciones: F.obs.value.trim() || null,
      idioma: lang
    };
  }
  function waMessage(d) {
    var lines = [t("waHola"), "",
      "• " + t("waFecha") + ": " + prettyDate(d.fecha_deseada),
      "• " + t("waPersonas") + " (" + d.personas.length + "):"];
    d.personas.forEach(function (x, i) { var p = pkg(x.paquete); lines.push("   " + (i + 1) + ". " + x.nombre + " — " + p[lang].nombre + " (" + money(p.precio) + ")"); });
    lines.push("• " + t("waNombre") + ": " + d.nombre,
      "• " + t("waTel") + ": " + d.telefono,
      "• " + t("waEmail") + ": " + d.email);
    if (d.observaciones) lines.push("• " + t("waObs") + ": " + d.observaciones);
    lines.push("• " + t("waTotal") + ": " + money(totalOf(d.personas)) + " COP", "", t("waFin"));
    return lines.join("\n");
  }
  function showMsg(kind, text, waText) {
    var m = $("#formMsg"); m.className = "form-msg " + kind; m.textContent = text;
    if (waText) {
      var a = el("a", "btn btn-line btn-sm", t("avisoWa")); a.href = waLink(waText); a.target = "_blank"; a.rel = "noopener";
      m.appendChild(document.createElement("br")); m.appendChild(a);
    }
  }
  /* Tras guardar la reserva, lleva al cliente al chat de WhatsApp con el mensaje listo */
  function goWhatsApp(text) { setTimeout(function () { window.location.href = waLink(text); }, 1400); }
  function openWhatsApp(text) {
    var url = waLink(text), w = window.open(url, "_blank");
    if (w) { try { w.opener = null; } catch (e) {} } else { window.location.href = url; }
  }
  function submit(e) {
    e.preventDefault();
    if (sending) return;
    if (F.web.value) return;                         /* trampa para robots */
    if (!validate()) { showMsg("is-error", t("revisa")); var b = $(".field.bad input, .field.bad select"); if (b) b.focus(); return; }
    var d = payload();
    var key = [d.personas.map(function (x) { return x.paquete; }).sort().join(","), d.telefono, d.fecha_deseada].join("|");
    var last = {}; try { last = JSON.parse(sessionStorage.getItem("hp_last") || "{}"); } catch (x) {}
    if (last.key === key && Date.now() - last.at < 10 * 60 * 1000) { showMsg("is-info", t("dup"), waMessage(d)); return; }

    if (CFG.sheetsUrl) { return sendToSheets(d, key); }  /* Google Sheets */
    if (!sb) {                                        /* sin base de datos: WhatsApp */
      showMsg("is-ok", t("okWa"));
      window.location.href = waLink(waMessage(d));
      return;
    }
    sending = true;
    var btn = $("#sendBtn"), lbl = $("#sendLabel"); btn.disabled = true; lbl.textContent = t("enviando");
    sb.from("reservas").insert(sbRow(d)).then(function (res) {
      sending = false; btn.disabled = false; lbl.textContent = DATA.en && lang === "en" ? DATA.en["f.enviar"] : lbl.dataset.es;
      if (!res.error) {
        try { sessionStorage.setItem("hp_last", JSON.stringify({ key: key, at: Date.now() })); } catch (x) {}
        var wm2 = waMessage(d);
        showMsg("is-ok", t("ok"), wm2);
        F.form.reset(); resetPeople(d.paquete);
        celebrate(); goWhatsApp(wm2);
        return;
      }
      var err = res.error, msg = (err.message || "") + " " + (err.details || "");
      if (err.code === "23505") showMsg("is-info", t("dup"), waMessage(d));
      else if (/DEMASIADAS_SOLICITUDES/.test(msg)) showMsg("is-error", t("spam"), waMessage(d));
      else if (/FECHA_/.test(msg)) { setErr("fecha", true); showMsg("is-error", t("fecha")); }
      else showMsg("is-error", t("error"), waMessage(d));
    }).catch(function () {
      sending = false; btn.disabled = false; lbl.textContent = lbl.dataset.es;
      showMsg("is-error", t("error"), waMessage(d));
    });
  }
  function sbRow(d) {
    var det = d.personas.map(function (x, i) { return (i + 1) + ". " + x.nombre + " — " + pkg(x.paquete)[lang].nombre; }).join("; ");
    return { paquete: d.paquete, nombre: d.nombre, telefono: d.telefono, email: d.email, fecha_deseada: d.fecha_deseada,
      pasajeros: Math.min(d.pasajeros, 10), jornada: d.jornada, idioma: d.idioma,
      observaciones: ((d.observaciones ? d.observaciones + " | " : "") + t("waPersonas") + ": " + det).slice(0, 500) };
  }
  /* ---------- envío a Google Sheets ---------- */
  function sendToSheets(d, key) {
    sending = true;
    var btn = $("#sendBtn"), lbl = $("#sendLabel"), orig = lbl.textContent;
    btn.disabled = true; lbl.textContent = t("enviando");
    var body = JSON.stringify(Object.assign({}, d, { website: F.web.value }));
    function done() { sending = false; btn.disabled = false; lbl.textContent = orig; }
    fetch(CFG.sheetsUrl, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: body, redirect: "follow" })
      .then(function (r) { return r.json(); })
      .then(function (res) {
        done();
        if (res && res.ok) {
          try { sessionStorage.setItem("hp_last", JSON.stringify({ key: key, at: Date.now() })); } catch (x) {}
          var wm = waMessage(d);
          showMsg("is-ok", t("ok"), wm);
          F.form.reset(); resetPeople(d.paquete);
          celebrate(); goWhatsApp(wm);
          return;
        }
        var e = (res && res.error) || "";
        if (e === "DUPLICADA") showMsg("is-info", t("dup"), waMessage(d));
        else if (e === "DEMASIADAS_SOLICITUDES") showMsg("is-error", t("spam"), waMessage(d));
        else if (/^FECHA/.test(e)) { setErr("fecha", true); showMsg("is-error", t("fecha")); }
        else { showMsg("is-error", t("error"), waMessage(d)); goWhatsApp(waMessage(d)); }
      })
      .catch(function () { done(); showMsg("is-error", t("error"), waMessage(d)); goWhatsApp(waMessage(d)); });
  }

  function initForm() {
    F.form = $("#bookForm"); if (!F.form) return;
    F.nombre = $("#f-nombre"); F.telefono = $("#f-telefono"); F.email = $("#f-email");
    F.fecha = $("#f-fecha"); F.obs = $("#f-obs");
    F.consent = $("#f-consent"); F.web = $("#f-web");
    F.fecha.min = today(); F.fecha.max = plusDays(365);
    resetPeople("vuelo");
    $("#addPerson").addEventListener("click", function () { addPerson(); });
    F.nombre.addEventListener("input", function () { syncFirstName(); updateTotal(); });
    ["nombre", "telefono", "email", "fecha"].forEach(function (k) { F[k].addEventListener("input", function () { setErr(k, false); }); });
    F.consent.addEventListener("change", function () { setErr("consent", false); });
    F.form.addEventListener("submit", submit);
  }

  /* ---------- Supabase (opcional) ---------- */
  function initSupabase() {
    if (!CFG.supabaseUrl || !CFG.supabaseAnonKey) { updateSendLabel(); return; }
    var s = document.createElement("script");
    s.src = "assets/vendor/supabase.min.js";
    s.onload = function () {
      try {
        sb = window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseAnonKey, { auth: { persistSession: false } });
        var lbl = $("#sendLabel"); lbl.textContent = lang === "en" ? DATA.en["f.enviar"] : lbl.dataset.es;
      } catch (e) { sb = null; updateSendLabel(); }
    };
    s.onerror = function () { sb = null; updateSendLabel(); };
    document.head.appendChild(s);
  }

  /* ---------- video ---------- */
  function initVideo() {
    var sec = $("#video"), src = CFG.video;
    function hide() { if (sec) sec.remove(); $$(".js-video-link").forEach(function (a) { a.remove(); }); renumber(); refreshTriggers(); }
    if (!sec || !src) return hide();
    fetch(src, { method: "HEAD" }).then(function (r) {
      var type = r.headers.get("content-type") || "";
      if (!r.ok || (type && type.indexOf("video") === -1 && type.indexOf("octet-stream") === -1)) hide();
    }).catch(hide);
    $("#playBtn").addEventListener("click", function () {
      var box = $("#player");
      var v = document.createElement("video");
      v.controls = true; v.playsInline = true; v.preload = "metadata";
      v.setAttribute("playsinline", ""); v.poster = $(".player-poster", box).currentSrc || $(".player-poster", box).src;
      var so = document.createElement("source"); so.src = src; so.type = "video/mp4"; v.appendChild(so);
      v.addEventListener("error", hide, true);
      box.textContent = ""; box.appendChild(v); box.classList.add("is-playing");
      var pr = v.play(); if (pr && pr.catch) pr.catch(function () {});
      var clip = $("#clipMirador"); if (clip) clip.pause();
    });
    /* clip corto del mirador: se reproduce en silencio sólo cuando se ve (y nunca con movimiento reducido) */
    var clip = $("#clipMirador");
    if (clip && !matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
      new IntersectionObserver(function (en) {
        en.forEach(function (e) {
          if (e.isIntersecting && !$("#player").classList.contains("is-playing")) { var p = clip.play(); if (p && p.catch) p.catch(function () {}); }
          else clip.pause();
        });
      }, { threshold: 0.4 }).observe(clip);
    }
  }

  function renumber() {
    $$("main .kicker > span:first-child:not(:only-child)").forEach(function (n, i) { n.textContent = pad(i + 1); });
  }

  /* ---------- galería ---------- */
  function initGallery() {
    var lb = $("#lightbox"), img = $("#lbImg");
    $$("#gallery .g").forEach(function (b) {
      var im0 = $("img", b); if (im0) b.setAttribute("aria-label", (lang === "en" ? "Enlarge photo: " : "Ampliar foto: ") + im0.alt);
      b.addEventListener("click", function () {
        var im = $("img", b); img.src = b.dataset.full; img.alt = im.alt;
        lb.hidden = false; document.body.classList.add("no-scroll"); $(".x", lb).focus();
      });
    });
    function close() { lb.hidden = true; img.src = ""; document.body.classList.remove("no-scroll"); }
    lb.addEventListener("click", function (e) { if (e.target !== img) close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !lb.hidden) close(); });
  }

  /* ---------- menú móvil, encabezado y extras ---------- */
  function initChrome() {
    var burger = $("#burger"), menu = $("#menu"), top = $("#top");
    burger.addEventListener("click", function () {
      var open = !document.body.classList.contains("menu-open");
      document.body.classList.toggle("menu-open", open);
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? t("cerrarMenu") : t("abrirMenu"));
    });
    $$("a", menu).forEach(function (a) { a.addEventListener("click", function () { document.body.classList.remove("menu-open"); burger.setAttribute("aria-expanded", "false"); }); });
    var onScroll = function () { top.classList.toggle("is-solid", window.scrollY > 40); };
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });

    /* la barra móvil se oculta mientras el formulario está en pantalla */
    var bar = $("#mbar"), form = $("#reservar");
    if ("IntersectionObserver" in window && bar && form) {
      new IntersectionObserver(function (en) { bar.classList.toggle("is-hidden", en[0].isIntersecting); document.body.classList.toggle("form-visible", en[0].isIntersecting); }, { threshold: 0.05 }).observe(form);
    }
    $("#copyCode").addEventListener("click", function () {
      var b = this, txt = "CG84+RG Gigante, Huila", orig = b.textContent;
      function ok() { b.textContent = t("copiado"); setTimeout(function () { b.textContent = orig; }, 1600); }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok, function () {});
    });
    $$(".lang button").forEach(function (b) { b.addEventListener("click", function () { applyLang(b.dataset.lang); }); });
    $$("[data-close]").forEach(function (b) { b.addEventListener("click", closeModal); });
    $("#mBook").addEventListener("click", function () { if (currentPkg) choosePackage(currentPkg.id); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { closeModal(); document.body.classList.remove("menu-open"); }
      if (e.key === "Tab" && !$("#modal").hidden) {
        var f = $$("#modal button, #modal a[href]").filter(function (x) { return x.offsetParent !== null; });
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    });
    $("#year").textContent = new Date().getFullYear();
    /* todo enlace o botón de "Reservar" abre el panel */
    document.addEventListener("click", function (e) {
      var a = e.target.closest('a[href="#reservar"], .js-book');
      if (!a) return;
      e.preventDefault(); document.body.classList.remove("menu-open"); openBooking();
    });
    $$("[data-bk-close]").forEach(function (b) { b.addEventListener("click", closeBooking); });
    document.addEventListener("keydown", function (e) {
      var bk = $("#booking"); if (!bk || bk.hidden) return;
      if (e.key === "Escape") closeBooking();
      if (e.key === "Tab") {
        var f = $$("button, a[href], input, select, textarea", $(".bk-panel", bk)).filter(function (x) { return x.offsetParent !== null && !x.disabled; });
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    });
  }

  /* ---------- animaciones (GSAP + ScrollTrigger) ---------- */
  function refreshTriggers() { if (window.ScrollTrigger) window.ScrollTrigger.refresh(); }
  function initMotion() {
    var glider = $("#glider");
    if (!window.gsap || !window.ScrollTrigger) { if (glider) glider.remove(); return; }
    var gsap = window.gsap; gsap.registerPlugin(window.ScrollTrigger);
    var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* Aparición suave de bloques */
    if (!reduce) {
      $$(".reveal").forEach(function (n) {
        gsap.from(n, { y: 28, autoAlpha: 0, duration: 0.9, ease: "power2.out", scrollTrigger: { trigger: n, start: "top 90%", once: true } });
      });
    }

    /* Parapente: vuela SOLO por el margen lateral libre de la página (zona segura),
       nunca por encima de títulos, párrafos ni botones. Si la pantalla no deja un
       margen suficiente (laptops pequeñas, tabletas, celulares) no se muestra. */
    if (!glider) return;
    var sample = $("main .wrap");
    function gutter() { var r = sample ? sample.getBoundingClientRect() : { left: 0 }; return Math.floor(r.left); }
    function layout() {
      var g = gutter(), w = Math.min(120, g - 56);
      var ok = w >= 64 && !reduce;
      glider.classList.toggle("is-on", ok);
      if (ok) glider.style.width = w + "px";
      return ok;
    }
    var on = layout();
    window.addEventListener("resize", function () { on = layout(); ScrollTrigger.refresh(); });
    var st = window.ScrollTrigger.create({
      trigger: "#experiencia", start: "top 80%", endTrigger: "#contacto", end: "top 20%", scrub: 1.4,
      onUpdate: function (self) {
        if (!on) return;
        var p = self.progress, H = window.innerHeight, W = window.innerWidth, g = gutter(), w = glider.offsetWidth;
        var x = W - g + (g - w) / 2 + Math.sin(p * Math.PI * 6) * Math.max(0, (g - w) / 2 - 28);
        var y = H * (0.16 + 0.5 * p) + Math.sin(p * Math.PI * 10) * 14;
        gsap.set(glider, { x: x, y: y, rotation: Math.sin(p * Math.PI * 6) * 5, autoAlpha: p > 0.001 && p < 0.999 ? 1 : 0 });
      },
      onLeave: function () { gsap.set(glider, { autoAlpha: 0 }); },
      onLeaveBack: function () { gsap.set(glider, { autoAlpha: 0 }); }
    });
    void st;
  }

  /* API para la portada (stage.js) */
  window.HuiApp = {
    t: function (k) { return t(k); }, lang: function () { return lang; }, money: function (n) { return money(n); },
    pkg: function (id) { return pkg(id); }, openModal: function (id) { openModal(id); }, addPlan: addPlan,
    waLink: function (txt) { return waLink(txt); }, openBooking: function () { openBooking(); }, choosePlan: function (id) { choosePackage(id); }
  };

  /* ---------- arranque ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    captureSpanish();
    initForm();
    initChrome();
    initGallery();
    var saved = "es"; try { saved = localStorage.getItem("hp_lang") || "es"; } catch (e) {}
    applyLang(saved);
    initSupabase();
    initVideo();
    initMotion();
  });
})();
