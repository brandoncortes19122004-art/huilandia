/* =====================================================================
   HUILANDIA PARAPENTE · Panel administrativo de reservas
   Seguridad: el acceso lo controla Supabase Auth + las reglas RLS de la
   base de datos (supabase/schema.sql). Este archivo no contiene secretos.
   ===================================================================== */
(function () {
  "use strict";
  var CFG = window.HUILANDIA_CONFIG || {};
  var PK = {}; (window.HUILANDIA && window.HUILANDIA.paquetes || []).forEach(function (p) { PK[p.id] = p; });
  var JORNADA = { sin_preferencia: "Sin preferencia", manana: "Mañana", mediodia: "Mediodía", tarde: "Tarde" };
  var ESTADO = { pendiente: "Pendiente", aprobada: "Aprobada", rechazada: "Rechazada", cancelada: "Cancelada" };
  var sb = null, rows = [], current = null, me = null;

  function $(s) { return document.querySelector(s); }
  function $$(s) { return Array.prototype.slice.call(document.querySelectorAll(s)); }
  function show(id) { ["noConfig", "login", "app"].forEach(function (x) { $("#" + x).hidden = x !== id; }); }
  function money(n) { return "$" + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, "."); }
  function fDate(iso) { var p = iso.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]).toLocaleDateString("es-CO", { weekday: "short", day: "numeric", month: "short", year: "numeric" }); }
  function fDateTime(ts) { return new Date(ts).toLocaleString("es-CO", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }); }
  function pkgName(id) { return PK[id] ? PK[id].es.nombre : id; }
  function total(r) { var p = PK[r.paquete]; if (!p) return "—"; return money(p.porPersona ? p.precio * r.pasajeros : p.precio) + " COP"; }
  function pill(estado) { var s = document.createElement("span"); s.className = "pill " + estado; s.textContent = ESTADO[estado] || estado; return s; }
  function msg(el, text, kind) { el.textContent = text || ""; el.className = "msg" + (kind ? " " + kind : ""); }

  /* ---------- sesión ---------- */
  function checkAdmin(user) {
    return sb.from("administradores").select("user_id").eq("user_id", user.id).maybeSingle().then(function (r) {
      return !r.error && !!r.data;
    });
  }
  function enter(user) {
    return checkAdmin(user).then(function (ok) {
      if (!ok) {
        return sb.auth.signOut().then(function () {
          show("login"); msg($("#lMsg"), "Esta cuenta no tiene permisos de administrador.", "err");
        });
      }
      me = user; $("#whoEmail").textContent = user.email || "";
      show("app"); loadAll();
    });
  }
  function initLogin() {
    $("#loginForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var email = $("#lEmail").value.trim(), pass = $("#lPass").value;
      if (!email || !pass) { msg($("#lMsg"), "Escribe tu correo y contraseña.", "err"); return; }
      $("#lBtn").disabled = true; msg($("#lMsg"), "Verificando…");
      sb.auth.signInWithPassword({ email: email, password: pass }).then(function (r) {
        $("#lBtn").disabled = false;
        if (r.error || !r.data || !r.data.user) { msg($("#lMsg"), "Correo o contraseña incorrectos.", "err"); return; }
        $("#lPass").value = ""; msg($("#lMsg"), "");
        enter(r.data.user);
      });
    });
    $("#logout").addEventListener("click", function () { sb.auth.signOut().then(function () { me = null; show("login"); }); });
  }

  /* ---------- listado ---------- */
  function cleanSearch(v) { return v.replace(/[%,()*\\]/g, " ").trim(); }
  function loadCounts() {
    ["pendiente", "aprobada", "rechazada", "cancelada"].forEach(function (st) {
      sb.from("reservas").select("id", { count: "exact", head: true }).eq("estado", st).then(function (r) {
        var map = { pendiente: "#cPend", aprobada: "#cApr", rechazada: "#cRech", cancelada: "#cCanc" };
        $(map[st]).textContent = r.error ? "–" : (r.count || 0);
      });
    });
  }
  function loadRows() {
    var q = sb.from("reservas").select("*").order("fecha_deseada", { ascending: true }).order("creada_en", { ascending: false }).limit(500);
    var est = $("#fEstado").value, d1 = $("#fDesde").value, d2 = $("#fHasta").value, s = cleanSearch($("#fBuscar").value);
    if (est) q = q.eq("estado", est);
    if (d1) q = q.gte("fecha_deseada", d1);
    if (d2) q = q.lte("fecha_deseada", d2);
    if (s) q = q.or("nombre.ilike.*" + s + "*,telefono.ilike.*" + s + "*,email.ilike.*" + s + "*");
    $$(".stat").forEach(function (b) { b.classList.toggle("on", b.dataset.f === est); });
    return q.then(function (r) {
      if (r.error) { rows = []; render(); return; }
      rows = r.data || []; render();
      if (current) { var again = rows.filter(function (x) { return x.id === current.id; })[0]; if (again) openDetail(again); }
    });
  }
  function loadAll() { loadCounts(); return loadRows(); }
  function render() {
    var tb = $("#rows"); tb.textContent = "";
    $("#empty").hidden = rows.length > 0;
    rows.forEach(function (r) {
      var tr = document.createElement("tr"); tr.tabIndex = 0;
      if (current && current.id === r.id) tr.className = "sel";
      function td(main, sub) { var c = document.createElement("td"); c.textContent = main; if (sub) { var s = document.createElement("small"); s.textContent = sub; c.appendChild(s); } tr.appendChild(c); }
      td(fDate(r.fecha_deseada), JORNADA[r.jornada] || "");
      td(r.nombre, r.telefono);
      td(pkgName(r.paquete));
      td(String(r.pasajeros));
      var c = document.createElement("td"); c.appendChild(pill(r.estado)); tr.appendChild(c);
      td(fDateTime(r.creada_en));
      tr.addEventListener("click", function () { openDetail(r); });
      tr.addEventListener("keydown", function (e) { if (e.key === "Enter") openDetail(r); });
      tb.appendChild(tr);
    });
  }

  /* ---------- detalle ---------- */
  function openDetail(r) {
    current = r;
    $$("#rows tr").forEach(function (tr, i) { tr.classList.toggle("sel", rows[i] && rows[i].id === r.id); });
    var b = $("#dEstado"); b.textContent = ""; b.appendChild(pill(r.estado));
    $("#dNombre").textContent = r.nombre;
    $("#dPaquete").textContent = pkgName(r.paquete);
    $("#dFecha").textContent = fDate(r.fecha_deseada);
    $("#dJornada").textContent = JORNADA[r.jornada] || r.jornada;
    $("#dPax").textContent = String(r.pasajeros);
    $("#dTotal").textContent = total(r);
    var tel = $("#dTel"); tel.textContent = r.telefono; tel.href = "tel:" + r.telefono;
    var digits = r.telefono.replace(/\D/g, "");
    $("#dWa").href = "https://wa.me/" + digits + "?text=" + encodeURIComponent("Hola " + r.nombre.split(" ")[0] + ", te escribimos de Huilandia Parapente sobre tu solicitud de " + pkgName(r.paquete) + " para el " + fDate(r.fecha_deseada) + ".");
    var em = $("#dEmail"); em.textContent = r.email; em.href = "mailto:" + r.email;
    $("#dIdioma").textContent = r.idioma === "en" ? "Inglés" : "Español";
    $("#dCreada").textContent = fDateTime(r.creada_en);
    $("#dObs").textContent = r.observaciones || "—";
    $("#dNota").value = r.nota_admin || "";
    msg($("#dMsg"), "");
    $$(".actions .btn").forEach(function (btn) { btn.disabled = btn.dataset.estado === r.estado; });
    $("#detail").hidden = false;
    loadHistory(r.id);
  }
  function loadHistory(id) {
    var ol = $("#dHist"); ol.textContent = "";
    sb.from("reservas_historial").select("*").eq("reserva_id", id).order("cambiado_en", { ascending: false }).then(function (r) {
      if (r.error) return;
      (r.data || []).forEach(function (h) {
        var li = document.createElement("li");
        li.textContent = (h.estado_anterior ? (ESTADO[h.estado_anterior] + " → ") : "") + ESTADO[h.estado_nuevo];
        var s = document.createElement("small");
        s.textContent = fDateTime(h.cambiado_en) + (h.nota ? " · " + h.nota : "");
        li.appendChild(s); ol.appendChild(li);
      });
    });
  }
  function changeState(estado) {
    if (!current) return;
    var verbos = { aprobada: "APROBAR", rechazada: "RECHAZAR", cancelada: "CANCELAR", pendiente: "devolver a PENDIENTE" };
    if (!window.confirm("¿Seguro que quieres " + verbos[estado] + " la solicitud de " + current.nombre + "?")) return;
    var nota = $("#dNota").value.trim() || null;
    $$(".actions .btn").forEach(function (b) { b.disabled = true; });
    msg($("#dMsg"), "Guardando…");
    sb.from("reservas").update({ estado: estado, nota_admin: nota }).eq("id", current.id).select().then(function (r) {
      if (r.error || !r.data || !r.data.length) {
        msg($("#dMsg"), "No se pudo guardar. Revisa tu conexión o tus permisos.", "err");
        $$(".actions .btn").forEach(function (b) { b.disabled = b.dataset.estado === current.estado; });
        return;
      }
      msg($("#dMsg"), "Estado actualizado: " + ESTADO[estado] + ". Recuerda avisarle al cliente.", "ok");
      current = r.data[0];
      openDetail(current);
      msg($("#dMsg"), "Estado actualizado: " + ESTADO[estado] + ". Recuerda avisarle al cliente.", "ok");
      loadAll();
    });
  }

  /* ---------- arranque ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    if (!CFG.supabaseUrl || !CFG.supabaseAnonKey || !window.supabase) { show("noConfig"); return; }
    sb = window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseAnonKey);
    initLogin();
    ["#fEstado", "#fDesde", "#fHasta"].forEach(function (s) { $(s).addEventListener("change", loadRows); });
    var tmr; $("#fBuscar").addEventListener("input", function () { clearTimeout(tmr); tmr = setTimeout(loadRows, 300); });
    $("#reload").addEventListener("click", loadAll);
    $$(".stat").forEach(function (b) { b.addEventListener("click", function () { $("#fEstado").value = b.dataset.f; loadRows(); }); });
    $$(".actions .btn").forEach(function (b) { b.addEventListener("click", function () { changeState(b.dataset.estado); }); });
    $("#closeDetail").addEventListener("click", function () { $("#detail").hidden = true; current = null; render(); });
    sb.auth.onAuthStateChange(function (ev) { if (ev === "SIGNED_OUT") { me = null; show("login"); } });
    sb.auth.getSession().then(function (r) {
      var s = r.data && r.data.session;
      if (s && s.user) enter(s.user); else show("login");
    });
  });
})();
