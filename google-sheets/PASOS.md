# Reservas en Google Sheets (gratis)

Cada solicitud del formulario llega como una **fila nueva** a una hoja de Google, con estado **Pendiente**. Tú cambias el estado desde una lista desplegable (Pendiente, Aprobada, Rechazada, Cancelada), que se colorea sola. Además te llega un **correo** por cada reserva nueva.

Cuando quieras el archivo en Excel: **Archivo → Descargar → Microsoft Excel (.xlsx)**.

---

## Pasos (unos 10 minutos, una sola vez)

1. **Crea la hoja.** Entra a **sheets.new** con tu cuenta de Google (Gmail) y ponle de nombre *Reservas Huilandia*.

2. **Abre Apps Script.** En la hoja, menú **Extensiones → Apps Script**. Se abre una pestaña con un archivo `Código.gs`.

3. **Pega el código.** Borra todo lo que trae ese archivo y pega completo el contenido de `google-sheets/Codigo.gs`. Guarda con el ícono del disquete.

4. **Prepara la hoja.** Arriba, en el selector de funciones, elige **prepararHoja** y presiona **▶ Ejecutar**.
   - Google te pide permisos: **Revisar permisos** → elige tu cuenta.
   - Si aparece "Google no ha verificado esta aplicación": **Configuración avanzada** → **Ir a … (no seguro)** → **Permitir**. Aparece porque el código lo pegaste tú y no está publicado en la tienda de Google. Los permisos son para escribir en tu hoja y enviarte el correo.
   - Vuelve a la hoja: ya tiene los títulos en verde azulado y la lista de estados.

5. **Publica la conexión.** En Apps Script: **Implementar → Nueva implementación** → en el engranaje elige **Aplicación web**.
   - **Ejecutar como:** *Yo*
   - **Quién tiene acceso:** *Cualquier usuario*
   - Presiona **Implementar** y copia la **URL de la aplicación web**. Termina en `/exec`.

   "Cualquier usuario" solo permite que la página **envíe** reservas. Nadie puede leer tu hoja con esa URL.

6. **Conéctala a la página.** Pega esa URL en `assets/js/config.js`, en el campo `sheetsUrl`, o envíasela a Claude para que la ponga.

Listo: haz una reserva de prueba en la página. Debe aparecer como fila nueva en la hoja y debe llegarte el correo.

---

## Uso diario
- **Estado (columna B):** cámbialo con la lista desplegable cuando confirmes, rechaces o canceles.
- **WhatsApp (columna I):** el enlace abre el chat con el cliente.
- **Nota interna (última columna):** escribe lo que necesites, por ejemplo el piloto asignado o el clima.
- **Filtros:** usa **Datos → Crear un filtro** para ver solo las pendientes o una fecha.

## Si cambias el código más adelante
**Implementar → Gestionar implementaciones** → lápiz → **Versión: Nueva versión** → **Implementar**. La URL sigue siendo la misma.

## Para no recibir correos
En el código, cambia `var AVISAR_POR_CORREO = true;` por `false`, guarda y crea una nueva versión (paso anterior).
