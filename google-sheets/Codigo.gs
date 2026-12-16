/**
 * =====================================================================
 *  HUILANDIA PARAPENTE · Reservas en Google Sheets
 *  Pega este código en: tu hoja de Google > Extensiones > Apps Script
 *  Los pasos completos están en google-sheets/PASOS.md
 * =====================================================================
 */

/* ---------- Ajustes ---------- */
// ID de tu hoja de Google (está en su dirección: docs.google.com/spreadsheets/d/ESTE_ID/edit).
// Déjalo vacío si pegaste este código desde la hoja (Extensiones > Apps Script).
var ID_HOJA = '';
var HOJA = 'Reservas';
var AVISAR_POR_CORREO = true;   // true = te llega un correo por cada reserva nueva
var ESTADOS = ['Pendiente', 'Aprobada', 'Rechazada', 'Cancelada'];

var PAQUETES = {
  vuelo:    { nombre: 'Vuelo en parapente', precio: 265000, porPersona: true,  max: 10 },
  aventura: { nombre: 'Paquete Aventura',   precio: 340000, porPersona: true,  max: 10 },
  cumple:   { nombre: 'Paquete Cumpleaños', precio: 340000, porPersona: true,  max: 10 },
  pedida:   { nombre: 'Pedida de mano o de novia', precio: 380000, porPersona: true,  max: 10 }
};

var COLUMNAS = ['Recibida', 'Estado', 'Fecha deseada', 'Paquete', 'Pasajeros', 'Total estimado (COP)',
                'Nombre', 'Teléfono', 'WhatsApp', 'Correo', 'Personas', 'Observaciones', 'Idioma', 'Nota interna'];
var HOJA_PASAJEROS = 'Pasajeros';
var COLUMNAS_PASAJEROS = ['Recibida', 'Fecha deseada', 'Pasajero', 'Plan', 'Precio (COP)', 'Reservó', 'Teléfono', 'Fila en Reservas'];
var MAX_PERSONAS = 15;

/* =====================================================================
   1) EJECUTA ESTA FUNCIÓN UNA VEZ (botón ▶ Ejecutar) para preparar la hoja
   ===================================================================== */
function prepararHoja() {
  var lb = libro();
  var hoja = lb.getSheetByName(HOJA) || lb.insertSheet(HOJA);
  hoja.getRange(1, 1, 1, COLUMNAS.length).setValues([COLUMNAS])
      .setFontWeight('bold').setBackground('#1B7B7B').setFontColor('#FFFFFF');
  hoja.setFrozenRows(1);
  hoja.setColumnWidths(1, COLUMNAS.length, 140);
  hoja.setColumnWidth(4, 260);
  hoja.setColumnWidth(11, 320);
  hoja.setColumnWidth(12, 260);
  hoja.setColumnWidth(14, 220);
  prepararPasajeros(lb);

  // Lista desplegable de estados en toda la columna B
  var regla = SpreadsheetApp.newDataValidation().requireValueInList(ESTADOS, true).setAllowInvalid(false).build();
  hoja.getRange(2, 2, hoja.getMaxRows() - 1, 1).setDataValidation(regla);

  // Colores automáticos por estado
  var rango = hoja.getRange(2, 2, hoja.getMaxRows() - 1, 1);
  var colores = { Pendiente: ['#FFF4E0', '#8A5200'], Aprobada: ['#E5F4EA', '#135C2B'],
                  Rechazada: ['#FBE9E7', '#8C1D18'], Cancelada: ['#ECEFED', '#4A5352'] };
  var reglas = ESTADOS.map(function (e) {
    return SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo(e)
      .setBackground(colores[e][0]).setFontColor(colores[e][1]).setRanges([rango]).build();
  });
  hoja.setConditionalFormatRules(reglas);
  try { lb.toast('Hoja de reservas lista.', 'Huilandia', 5); } catch (e) {}
}

/* Pestaña con una fila por cada persona que vuela */
function prepararPasajeros(lb) {
  var h = lb.getSheetByName(HOJA_PASAJEROS) || lb.insertSheet(HOJA_PASAJEROS);
  h.getRange(1, 1, 1, COLUMNAS_PASAJEROS.length).setValues([COLUMNAS_PASAJEROS])
   .setFontWeight('bold').setBackground('#1B7B7B').setFontColor('#FFFFFF');
  h.setFrozenRows(1);
  h.setColumnWidths(1, COLUMNAS_PASAJEROS.length, 150);
  h.setColumnWidth(3, 220); h.setColumnWidth(4, 220);
  return h;
}

/* =====================================================================
   2) Recibe las solicitudes del formulario de la página web
   ===================================================================== */
function doPost(e) {
  try {
    var d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (d.website) return salida({ ok: true });                       // trampa para robots

    var r = validar(d);
    if (r.error) return salida({ ok: false, error: r.error });

    var lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try {
      var hoja = libro().getSheetByName(HOJA);
      if (!hoja) { prepararHoja(); hoja = libro().getSheetByName(HOJA); }
      var filas = hoja.getLastRow() > 1 ? hoja.getRange(2, 1, hoja.getLastRow() - 1, 8).getValues() : [];

      // Evita duplicados: mismo teléfono + misma fecha + mismo paquete, aún pendiente o aprobada
      var dup = filas.some(function (f) {
        return String(f[7]) === r.telefono && fechaTexto(f[2]) === r.fecha &&
               f[3] === r.paqueteNombre && (f[1] === 'Pendiente' || f[1] === 'Aprobada');
      });
      if (dup) return salida({ ok: false, error: 'DUPLICADA' });

      // Freno anti-spam: máximo 3 solicitudes del mismo teléfono en 10 minutos
      var hace10 = new Date(Date.now() - 10 * 60 * 1000);
      var recientes = filas.filter(function (f) { return String(f[7]) === r.telefono && f[0] instanceof Date && f[0] > hace10; }).length;
      if (recientes >= 3) return salida({ ok: false, error: 'DEMASIADAS_SOLICITUDES' });

      if (hoja.getRange(1, 11).getValue() !== 'Personas') hoja.getRange(1, 11).setValue('Personas');
      hoja.appendRow([
        new Date(), 'Pendiente', r.fecha, r.paqueteNombre, r.pasajeros, r.total,
        r.nombre, r.telefono, 'https://wa.me/' + r.telefono.replace(/\D/g, ''), r.email,
        r.detalle, r.observaciones, r.idioma === 'en' ? 'Inglés' : 'Español', ''
      ]);
      var fila = hoja.getLastRow();
      hoja.getRange(fila, 3).setNumberFormat('@');           // la fecha queda como texto AAAA-MM-DD
      hoja.getRange(fila, 6).setNumberFormat('$#,##0');
      hoja.getRange(fila, 11).setWrap(true);

      // Registro de cada persona en la pestaña "Pasajeros"
      var hp = libro().getSheetByName(HOJA_PASAJEROS) || prepararPasajeros(libro());
      var ahora = new Date();
      var filasP = r.personas.map(function (x) {
        return [ahora, r.fecha, x.nombre, x.plan, x.precio, r.nombre, r.telefono, fila];
      });
      var ini = hp.getLastRow() + 1;
      hp.getRange(ini, 1, filasP.length, COLUMNAS_PASAJEROS.length).setValues(filasP);
      hp.getRange(ini, 2, filasP.length, 1).setNumberFormat('@');
      hp.getRange(ini, 5, filasP.length, 1).setNumberFormat('$#,##0');
    } finally {
      lock.releaseLock();
    }

    if (AVISAR_POR_CORREO) avisar(r);
    return salida({ ok: true });
  } catch (err) {
    return salida({ ok: false, error: 'ERROR' });
  }
}

function doGet() { return salida({ ok: true, servicio: 'Reservas Huilandia Parapente' }); }

/* ---------- Validación en el servidor ---------- */
function validar(d) {
  // Lista de personas: [{nombre, paquete}]. Compatible con el formato anterior (paquete + pasajeros).
  var lista = Array.isArray(d.personas) ? d.personas : null;
  if (!lista) {
    var p0 = PAQUETES[d.paquete]; if (!p0) return { error: 'PAQUETE' };
    var n0 = parseInt(d.pasajeros, 10); if (!(n0 >= 1 && n0 <= p0.max)) return { error: 'PASAJEROS' };
    lista = []; for (var k = 0; k < n0; k++) lista.push({ nombre: String(d.nombre || ''), paquete: d.paquete });
  }
  if (lista.length < 1 || lista.length > MAX_PERSONAS) return { error: 'PASAJEROS' };
  var personas = [];
  for (var i = 0; i < lista.length; i++) {
    var pp = PAQUETES[lista[i] && lista[i].paquete];
    if (!pp) return { error: 'PAQUETE' };
    var nm = String(lista[i].nombre || '').trim().replace(/\s+/g, ' ').slice(0, 80);
    if (nm.length < 2) return { error: 'NOMBRE' };
    personas.push({ nombre: nm, id: lista[i].paquete, plan: pp.nombre, precio: pp.precio });
  }

  var nombre = String(d.nombre || '').trim().replace(/\s+/g, ' ');
  if (nombre.length < 3 || nombre.length > 80) return { error: 'NOMBRE' };

  var tel = String(d.telefono || '').replace(/[^0-9+]/g, '');
  if (/^3\d{9}$/.test(tel)) tel = '+57' + tel;
  else if (/^57\d{10}$/.test(tel)) tel = '+' + tel;
  if (!/^\+?\d{7,15}$/.test(tel)) return { error: 'TELEFONO' };

  var email = String(d.email || '').trim().toLowerCase();
  if (email.length > 120 || !/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/.test(email)) return { error: 'EMAIL' };

  var fecha = String(d.fecha_deseada || '');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) return { error: 'FECHA_INVALIDA' };
  var hoy = Utilities.formatDate(new Date(), 'America/Bogota', 'yyyy-MM-dd');
  var limite = Utilities.formatDate(new Date(Date.now() + 365 * 86400000), 'America/Bogota', 'yyyy-MM-dd');
  if (fecha < hoy) return { error: 'FECHA_PASADA' };
  if (fecha > limite) return { error: 'FECHA_LEJANA' };

  // Resumen por plan: "Pedida de mano ×2 + Vuelo en parapente ×3" (orden fijo para detectar duplicados)
  var cuenta = {};
  personas.forEach(function (x) { cuenta[x.id] = (cuenta[x.id] || 0) + 1; });
  var resumen = Object.keys(PAQUETES).filter(function (id) { return cuenta[id]; })
    .map(function (id) { return PAQUETES[id].nombre + ' ×' + cuenta[id]; }).join(' + ');
  var total = personas.reduce(function (s, x) { return s + x.precio; }, 0);
  var detalle = personas.map(function (x, i) { return (i + 1) + '. ' + x.nombre + ' — ' + x.plan; }).join('\n');

  return {
    paqueteNombre: resumen, personas: personas, detalle: detalle,
    nombre: nombre, telefono: tel, email: email, fecha: fecha,
    pasajeros: personas.length, total: total,
    observaciones: String(d.observaciones || '').trim().slice(0, 500), idioma: d.idioma === 'en' ? 'en' : 'es'
  };
}

/* ---------- Correo de aviso al dueño de la hoja ---------- */
function avisar(r) {
  try {
    var para = Session.getEffectiveUser().getEmail();
    if (!para) return;
    var cuerpo = [
      'Nueva solicitud de reserva (PENDIENTE):', '',
      'Planes: ' + r.paqueteNombre,
      'Fecha deseada: ' + r.fecha,
      'Personas (' + r.pasajeros + '):', r.detalle,
      'Total estimado: $' + r.total.toLocaleString('es-CO') + ' COP',
      'Nombre: ' + r.nombre,
      'Teléfono: ' + r.telefono + '  →  https://wa.me/' + r.telefono.replace(/\D/g, ''),
      'Correo: ' + r.email,
      'Observaciones: ' + (r.observaciones || '—'), '',
      'Ábrela en tu hoja de reservas: ' + libro().getUrl()
    ].join('\n');
    MailApp.sendEmail(para, 'Nueva reserva: ' + r.paqueteNombre + ' · ' + r.fecha + ' · ' + r.nombre, cuerpo);
  } catch (err) { /* si el correo falla, la reserva igual queda guardada */ }
}

/* ---------- Utilidades ---------- */
function libro() { return ID_HOJA ? SpreadsheetApp.openById(ID_HOJA) : SpreadsheetApp.getActiveSpreadsheet(); }
function fechaTexto(v) {
  return v instanceof Date ? Utilities.formatDate(v, 'America/Bogota', 'yyyy-MM-dd') : String(v);
}
function salida(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
