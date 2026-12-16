/* =====================================================================
   CONFIGURACIÓN DE HUILANDIA PARAPENTE
   Es el único archivo que necesitas editar para conectar la base de datos.
   ===================================================================== */
window.HUILANDIA_CONFIG = {
  /* Número de WhatsApp de la empresa, con código de país y sin "+" */
  whatsapp: "573232254130",

  /* GOOGLE SHEETS (gratis, recomendado): pega aquí la URL de tu Apps Script
     (termina en /exec). Los pasos están en google-sheets/PASOS.md.
     Cada reserva queda como una fila nueva con estado "Pendiente". */
  sheetsUrl: "https://script.google.com/macros/s/AKfycbwNavfStTUg3yqIX-ILf3YBBTd7NF1bTCZVeZMVEKeMXtPD5Tyflb4XFs9VLkImN_xIaw/exec",

  /* SUPABASE (opcional, alternativa con panel /admin): pega aquí los datos de tu proyecto.
     Supabase > Project Settings > API:
       - Project URL                -> supabaseUrl
       - Project API keys "anon public" -> supabaseAnonKey
     La clave "anon public" está hecha para ir en la página: la seguridad la
     dan las reglas de la base de datos (supabase/schema.sql).
     NUNCA pegues aquí la clave "service_role".

     Mientras estos dos campos estén vacíos, el formulario NO guarda nada:
     envía la solicitud por WhatsApp, como antes. */
  supabaseUrl: "",
  supabaseAnonKey: "",

  /* Archivo de video del vuelo (súbelo a la carpeta /videos).
     Si el archivo no existe, la sección de video se oculta sola. */
  video: "videos/vuelo-huilandia.mp4"
};
