# Huilandia Parapente · Página web comercial

Página turística de vuelos en parapente en la Mano del Gigante (Gigante, Huila).
Todo funciona con herramientas gratuitas: HTML, CSS y JavaScript, GSAP + ScrollTrigger, GitHub y Supabase (plan gratuito).

---

## 1. Qué hay en el proyecto

| Archivo / carpeta | Para qué sirve |
| --- | --- |
| `index.html` | La página completa: portada, experiencia, video, galería, vuelos, reserva, preguntas, ubicación, contacto y pie de página. |
| `assets/css/styles.css` | Diseño de la página. |
| `assets/js/config.js` | **El único archivo que debes editar** para conectar la base de datos y el WhatsApp. |
| `assets/js/contenido.js` | Precios, textos de los paquetes, preguntas frecuentes y traducción al inglés. |
| `assets/js/main.js` | Animación del parapente, video, formulario, idioma y galería. |
| `assets/img/` | Fotos optimizadas en WebP, logo, parapente recortado e imagen para redes sociales. |
| `assets/fonts/`, `assets/vendor/` | Tipografías y librerías guardadas en el proyecto (GSAP, ScrollTrigger y Supabase). |
| `admin/` | Panel privado para administrar las solicitudes. |
| `supabase/schema.sql` | Base de datos con sus reglas de seguridad. Se pega una sola vez en Supabase. |
| `videos/` | Aquí va tu video `vuelo-huilandia.mp4` (lee `videos/LEEME.txt`). |
| `docs/` | PDF de condiciones de la póliza Colasistencia (enlazado desde las preguntas). |
| `privacidad.html` | Política de tratamiento de datos (Ley 1581 de 2012). |
| `robots.txt`, `sitemap.xml` | Para Google. |
| `vercel.json` | Encabezados de seguridad si publicas en Vercel. |
| `.github/workflows/mantener-activo.yml` | Tarea diaria gratuita que evita que Supabase pause tu base de datos. |

---

## 2. Lo que tú debes proporcionar

1. **El video del vuelo** → `videos/vuelo-huilandia.mp4` (menos de 25 MB). Mientras no exista, la sección de video se oculta sola.
2. **La dirección final de la página** (por ejemplo `https://huilandia-parapente.vercel.app` o tu dominio). Con ella reemplazas `https://TU-DOMINIO.com` (paso 5).
3. **Confirmar que la póliza Colasistencia Vuelo 2023 es la que tienen vigente.** Las preguntas frecuentes resumen ese PDF; si cambió, envía el documento nuevo.
4. Datos que la página no muestra porque no se han confirmado: duración del vuelo, horario de vuelos, peso máximo y edad mínima, medios de pago, número RNT. Cuando los tengas, se agregan.

---

## 3A. Reservas en Google Sheets (recomendado, gratis)

Es la forma más sencilla: cada reserva llega como una fila nueva a una hoja de Google, que también puedes descargar en Excel. Sigue `google-sheets/PASOS.md` y pega la URL resultante en `assets/js/config.js`, en el campo `sheetsUrl`.

Si configuras Google Sheets, no necesitas Supabase ni el panel `/admin`: la hoja hace de panel.

## 3B. Conectar la base de datos (Supabase, gratis) (alternativa)

1. Crea una cuenta en **supabase.com** y un proyecto nuevo (plan *Free*). Región sugerida: *South America (São Paulo)* o *East US*.
2. En el proyecto, ve a **SQL Editor → New query**, pega todo el contenido de `supabase/schema.sql` y presiona **Run**.
3. Ve a **Authentication → Sign In / Providers** y **desactiva "Allow new users to sign up"**. Así nadie puede crearse una cuenta en tu panel.
4. Ve a **Authentication → Users → Add user → Create new user**: escribe tu correo y una contraseña fuerte (marca *Auto Confirm User*).
5. Vuelve al **SQL Editor** y ejecuta, con tu correo:
   ```sql
   insert into public.administradores (user_id, email)
   select id, email from auth.users where email = 'TU_CORREO@ejemplo.com';
   ```
6. Ve a **Project Settings → API** y copia:
   - **Project URL** → en `assets/js/config.js`, campo `supabaseUrl`
   - **anon public** → campo `supabaseAnonKey`

   La clave *anon public* está hecha para ir en la página. **Nunca uses la clave `service_role`.**
7. (Recomendado) En GitHub: **Settings → Secrets and variables → Actions → New repository secret**. Crea `SUPABASE_URL` y `SUPABASE_ANON_KEY` con esos mismos valores. Esto activa la tarea diaria que mantiene la base de datos despierta.

Con esto, cada solicitud del formulario queda guardada como **pendiente**. Sin estos datos, el formulario sigue funcionando: envía la solicitud por WhatsApp.

### Cómo protege los datos la base
- El público **solo puede crear** solicitudes: no puede leerlas, cambiarlas ni borrarlas.
- Toda solicitud nueva queda **pendiente**, aunque alguien intente enviarla como aprobada.
- La base de datos valida en el servidor el nombre, el teléfono, el correo, la fecha (desde hoy y hasta un año), los pasajeros (1 a 10) y la longitud de los textos.
- **Evita duplicados:** mismo teléfono, misma fecha y mismo paquete. Frena el spam: máximo 3 solicitudes por teléfono cada 10 minutos.
- Solo los usuarios registrados en la tabla `administradores` pueden ver solicitudes y cambiar su estado o su nota. Nadie puede borrar solicitudes desde la web.
- Cada cambio de estado queda en el **historial**, con la fecha y el administrador que lo hizo.

---

## 4. Panel administrativo

Dirección: `TU-DIRECCIÓN/admin/`

- Entra con el correo y la contraseña del paso 3.4.
- Arriba ves los conteos de **pendientes, aprobadas, rechazadas y canceladas**.
- Puedes filtrar por estado y fechas, y buscar por nombre, teléfono o correo.
- Al tocar una solicitud ves los datos del cliente, un botón de WhatsApp con mensaje listo, las observaciones y el historial.
- Botones: **Aprobar**, **Rechazar**, **Cancelar reserva** y **Volver a pendiente**, con una nota interna opcional.
- El panel **no avisa al cliente automáticamente**: después de aprobar o rechazar, escríbele por WhatsApp desde el mismo panel.

---

## 5. Publicar la página

### Opción A: GitHub Pages (la que ya usas)
1. Sube **todo el contenido de esta carpeta** a la raíz de tu repositorio, reemplazando el `index.html` anterior.
2. En GitHub: **Settings → Pages → Deploy from a branch → main / (root) → Save**.
3. En 1 o 2 minutos la página queda en `https://USUARIO.github.io/REPOSITORIO/`.

### Opción B: Vercel Hobby (gratis, con encabezados de seguridad)
1. Entra a **vercel.com** con tu cuenta de GitHub → **Add New → Project** → elige el repositorio → **Deploy**.
2. Vercel usa `vercel.json` y publica en una dirección `https://NOMBRE.vercel.app`.

### Después de publicar
Reemplaza `https://TU-DOMINIO.com` por tu dirección real en: `index.html` (canonical, Open Graph y datos estructurados), `privacidad.html`, `robots.txt` y `sitemap.xml`. En VS Code: **Editar → Reemplazar en archivos**.

---

## 6. Aparecer en Google

1. Entra a **search.google.com/search-console** → **Agregar propiedad** → **Prefijo de URL** → pega tu dirección.
2. Verifica con la opción **Etiqueta HTML**: copia la línea `<meta name="google-site-verification" …>` y pégala en `index.html`, dentro de `<head>`. Vuelve a subir el archivo y presiona **Verificar**.
3. En **Sitemaps**, envía `sitemap.xml`.
4. Crea o actualiza el **Perfil de Empresa en Google** (Google Maps) con el enlace a la página: es lo que más ayuda a aparecer en búsquedas como "parapente Huila".

---

## 7. Cambios frecuentes

- **Precios o textos de paquetes:** `assets/js/contenido.js` → `HUILANDIA.paquetes`.
- **Preguntas frecuentes:** `assets/js/contenido.js` → `HUILANDIA.faq`.
- **Número de WhatsApp:** `assets/js/config.js`.
- **Fotos:** reemplaza los archivos de `assets/img/` con el mismo nombre (formato WebP).

## 8. Límites del plan gratuito de Supabase
- 500 MB de base de datos por proyecto: alcanza para cientos de miles de solicitudes.
- Si un proyecto gratuito tiene muy poca actividad durante una semana, se pausa. La tarea diaria del paso 3.7 lo evita. Si aun así se pausa, reactívalo desde el panel de Supabase; mientras tanto, el formulario ofrece WhatsApp como respaldo.

## Fotos (cómo mantenerlas nítidas)

- Cada foto real existe en 3 tamaños: `nombre-640.webp`, `nombre-1000.webp` y `nombre-<máximo>.webp` (máximo = ancho del original: 1066, 1044 o 1600 px). El navegador elige sola la adecuada según la pantalla.
- La lista de fotos disponibles está en `assets/js/contenido.js` → `HUILANDIA.fotosHQ`. En cada paquete, `portada` es la foto de su tarjeta y `fotos` las de su ficha.
- Los recortes de los volantes (`p1`, `p2`, `cu-*`, `av-*`) vienen de una imagen de 720 px: se muestran a su tamaño real y nunca se amplían. Para que esos planes tengan fotos grandes y nítidas, hay que enviar fotos originales (de 1600 px o más) de un cumpleaños, una pedida y el plan aventura.
- Para agregar una foto nueva: genera las 3 versiones WebP con calidad ~84, súbelas a `assets/img/` y añade su nombre y ancho máximo a `HUILANDIA.fotosHQ`.
