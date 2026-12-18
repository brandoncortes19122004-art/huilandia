/* =====================================================================
   CONTENIDO DE LA PÁGINA (paquetes, preguntas frecuentes y traducciones)
   Para cambiar precios, textos o fotos de un paquete, edita este archivo.
   ===================================================================== */
window.HUILANDIA = {};

/* ---------- Fotos ----------
   Fotos originales disponibles en buena calidad (ancho máximo real en píxeles).
   Cada una existe en assets/img como <nombre>-640.webp, <nombre>-1000.webp y <nombre>-<máx>.webp.
   Los recortes de los volantes (p1, p2, cu-*, av-*) solo existen pequeños (≈600 px de una imagen de 720 px):
   se muestran a su tamaño real, nunca ampliados. */
HUILANDIA.fotosHQ = {
  "vuelo-valle": 1066, "vuelo-quimbo": 1066, "vuelo-nubes": 1066, "vuelo-ozone": 1066,
  "antes-del-vuelo": 1044, "vuelo-represa": 1932, "vuelo-bandera": 1932, "flor-blanca": 1080, "flor-morada": 1616, "mano-amigas": 1600, "mano-familia": 1600, "mano-grupo": 1600, "portada": 1600
};

/* ---------- Paquetes ---------- */
HUILANDIA.paquetes = [
  {
    id: "vuelo", precio: 265000, porPersona: true, max: 10, destacado: true,
    portada: "vuelo-represa", fotos: ["vuelo-represa", "vuelo-bandera", "vuelo-valle", "vuelo-nubes", "vuelo-quimbo"],
    es: {
      nombre: "Vuelo en parapente", tag: "El más elegido",
      corto: "La experiencia clásica: despega desde la montaña y vuela sobre el valle del Huila.",
      desc: "Despega desde la montaña de la Mano del Gigante y recorre el valle desde el aire, en parapente biplaza con piloto certificado. Tus fotos y videos del vuelo quedan grabados.",
      incluye: ["Vuelo en parapente biplaza", "Piloto certificado", "Fotos y videos con cámara GoPro", "Póliza de asistencia médica"]
    },
    en: {
      nombre: "Paragliding flight", tag: "Most popular",
      corto: "The classic: take off from the mountain and glide over the Huila valley.",
      desc: "Take off from the Mano del Gigante mountain and see the valley from above, flying tandem with a certified pilot. Your flight photos and videos are recorded.",
      incluye: ["Tandem paragliding flight", "Certified pilot", "GoPro photos and videos", "Medical assistance coverage"]
    }
  },
  {
    id: "aventura", precio: 340000, porPersona: true, max: 10,
    especial: {
      es: { badge: "Día completo", cta: "Quiero la aventura", hook: "Mirador, deslizador arcoíris, parque de cuerdas y vuelo en parapente: todo el día en la Mano del Gigante.",
            destacados: ["Mirador Mano del Gigante", "Deslizador arcoíris", "Parque de cuerdas", "Vuelo en parapente"] },
      en: { badge: "Full day", cta: "I want the adventure", hook: "Viewpoint, rainbow slide, ropes park and a paragliding flight: a full day at the Mano del Gigante.",
            destacados: ["Mano del Gigante viewpoint", "Rainbow slide", "Ropes park", "Paragliding flight"] }
    },
    portada: "mano-grupo", fotos: ["mano-grupo", "mano-amigas", "av-deslizador", "av-cuerdas"],
    es: {
      nombre: "Paquete Aventura", tag: "Día completo",
      corto: "Mirador, deslizador arcoíris, parque de cuerdas y vuelo en un solo plan.",
      desc: "El plan completo: entra al mirador Mano del Gigante, bájate por el deslizador arcoíris, cruza el parque de cuerdas y termina el día volando en parapente.",
      incluye: ["Ingreso al mirador Mano del Gigante", "Entrada al deslizador arcoíris", "Entrada al parque de cuerdas", "Vuelo en parapente", "Fotos y videos con cámara 360° en el vuelo", "Póliza de asistencia médica"]
    },
    en: {
      nombre: "Adventure Package", tag: "Full day",
      corto: "Viewpoint, rainbow slide, ropes park and flight in one plan.",
      desc: "The full plan: enter the Mano del Gigante viewpoint, ride the rainbow slide, cross the ropes park and end the day paragliding.",
      incluye: ["Entrance to Mano del Gigante viewpoint", "Rainbow slide ticket", "Ropes park ticket", "Paragliding flight", "360° camera photos and videos during the flight", "Medical assistance coverage"]
    }
  },
  {
    id: "cumple", precio: 340000, porPersona: true, max: 10,
    especial: {
      es: { badge: "Celebra volando", cta: "Celebrar mi cumpleaños", hook: "Un cumpleaños que nadie va a olvidar: vuelo, pastel y letrero gigante de feliz cumpleaños en la montaña.",
            destacados: ["Letrero gigante de \"Feliz cumpleaños\"", "Pastel de cumpleaños", "Invitación virtual", "Vuelo con video 360°"] },
      en: { badge: "Celebrate flying", cta: "Celebrate my birthday", hook: "A birthday no one will forget: a flight, a cake and a giant sign on the mountain.",
            destacados: ["Giant \"Happy birthday\" sign", "Birthday cake", "Virtual invitation", "Flight with 360° video"] }
    },
    portada: "antes-del-vuelo", fotos: ["antes-del-vuelo", "cu-letrero", "cu-vuelo", "cu-pastel"],
    es: {
      nombre: "Paquete Cumpleaños", tag: "Celebración",
      corto: "Vuelo, pastel y letrero gigante de feliz cumpleaños en la montaña.",
      desc: "Celebra en el aire: vuelo en parapente, letrero gigante de \"Feliz cumpleaños\" en la montaña, pastel e invitación virtual para tus invitados.",
      incluye: ["Ingreso al mirador Mano del Gigante", "Vuelo en parapente", "Fotos y videos con cámara 360° en el vuelo", "Letrero gigante de \"Feliz cumpleaños\"", "Tarjeta de invitación virtual", "Pastel de cumpleaños", "Póliza de asistencia médica"]
    },
    en: {
      nombre: "Birthday Package", tag: "Celebration",
      corto: "Flight, cake and a giant happy-birthday sign on the mountain.",
      desc: "Celebrate in the air: a paragliding flight, a giant \"Happy birthday\" sign on the mountain, a cake and a virtual invitation for your guests.",
      incluye: ["Entrance to Mano del Gigante viewpoint", "Paragliding flight", "360° camera photos and videos during the flight", "Giant \"Happy birthday\" sign", "Virtual invitation card", "Birthday cake", "Medical assistance coverage"]
    }
  },
  {
    id: "pedida", precio: 380000, porPersona: true, max: 10,
    especial: {
      portada: "portada", fotos: ["portada", "p1", "p2"],
      es: { badge: "Di que sí", cta: "Preparar la sorpresa", hook: "Hazle la pregunta frente a todo el valle del Huila: matrimonio o noviazgo, con letrero gigante, flores y todo grabado en 360°.",
            destacados: ["Letrero gigante con tu pregunta", "Ramo de flores", "Fotos y video 360°", "Ingreso al mirador"] },
      en: { badge: "Say yes", cta: "Plan the surprise", hook: "Pop the question in front of the whole Huila valley: marriage or dating, with a giant sign, flowers and everything filmed in 360°.",
            destacados: ["Giant sign with your question", "Bouquet of flowers", "360° photos and video", "Viewpoint entrance"] }
    },
    portada: "portada", fotos: ["portada", "p1", "p2"],
    es: {
      nombre: "Pedida de mano o de novia", tag: "Momento especial",
      corto: "Letrero gigante, ramo de flores y todo grabado en 360°.",
      desc: "Prepara la pregunta más importante en la montaña: letrero gigante \"¿Te quieres casar conmigo?\" o \"¿Quieres ser mi novia?\", ramo de flores y fotos y videos en 360°.",
      incluye: ["Letrero \"¿Te quieres casar conmigo?\" o \"¿Quieres ser mi novia?\"", "Ramo de flores", "Fotos y videos con cámara 360°", "Ingresos al mirador", "Traslados internos"]
    },
    en: {
      nombre: "Proposal: marriage or dating", tag: "Special moment",
      corto: "Giant sign, bouquet of flowers and everything filmed in 360°.",
      desc: "Ask the big question on the mountain: a giant \"Will you marry me?\" or \"Will you be my girlfriend?\" sign, a bouquet of flowers and 360° photos and videos.",
      incluye: ["\"Will you marry me?\" or \"Will you be my girlfriend?\" sign", "Bouquet of flowers", "360° camera photos and videos", "Viewpoint entrance", "Internal transfers"]
    }
  }
];

/* ---------- Preguntas frecuentes ----------
   La información de la póliza resume las Condiciones Generales
   Colasistencia Vuelo 2023 (docs/condiciones-colasistencia-vuelo-2023.pdf). */
HUILANDIA.faq = {
  es: [
    { grupo: "Antes de volar", items: [
      ["¿Necesito experiencia para volar?", "<p>No. Vuelas en parapente biplaza junto a un piloto certificado, que controla el vuelo de principio a fin. Antes de despegar te da las indicaciones necesarias; tú solo las sigues y disfrutas.</p>"],
      ["¿Qué incluye cada vuelo?", "<p>Todos los paquetes con vuelo incluyen el vuelo biplaza con piloto certificado, fotos y videos del vuelo (con GoPro o cámara 360°, según el paquete) y la póliza de asistencia médica Colasistencia. El detalle de cada paquete aparece al tocarlo en <a href=\"#vuelos\">Vuelos y precios</a>.</p>"],
      ["¿Qué debo llevar?", "<p>Ropa cómoda, zapatos cerrados (tenis), gafas de sol, bloqueador solar y una chaqueta ligera. Come algo liviano antes de volar y lleva tu <strong>documento de identidad</strong>: es necesario para la póliza y para cualquier atención médica.</p>"],
      ["¿Qué pasa si el clima no permite volar?", "<p>El parapente depende del viento y del clima. Por eso ninguna solicitud se confirma automáticamente: primero verificamos las condiciones para tu fecha. Si el día del vuelo no son seguras, no volamos y coordinamos contigo por WhatsApp una nueva opción.</p>"],
      ["¿Puedo volar si tengo una condición de salud o estoy embarazada?", "<p>Cuéntanos antes de reservar, en el campo de observaciones o por WhatsApp. Ten en cuenta lo que dicen las condiciones de la póliza:</p><ul><li>No cubre el diagnóstico, control ni atención relacionados con el embarazo.</li><li>Para enfermedades preexistentes solo cubre la consulta inicial de urgencias, hasta <strong>$250.000</strong>.</li></ul>"],
      ["¿Pueden volar grupos?", "<p>Sí. El formulario permite solicitar hasta 10 pasajeros por reserva. Para grupos más grandes, escríbenos por WhatsApp.</p>"]
    ]},
    { grupo: "Seguridad y póliza de asistencia médica", items: [
      ["¿Qué póliza tengo durante el vuelo?", "<p>Los paquetes con vuelo incluyen la asistencia <strong>Colasistencia Vuelo</strong>, que contempla accidentes en actividades de vuelo como el parapente. Según sus condiciones generales 2023, los valores por persona son:</p><table class=\"cov\"><tbody><tr><td>Asistencia médica por accidente</td><td>hasta $35.000.000</td></tr><tr><td>Asistencia médica por enfermedad</td><td>hasta $6.000.000</td></tr><tr><td>Medicamentos ambulatorios</td><td>hasta $250.000</td></tr><tr><td>Gastos odontológicos por accidente</td><td>hasta $2.000.000</td></tr><tr><td>Traslado médico por accidente</td><td>Incluido (dentro del tope de asistencia médica)</td></tr><tr><td>Renta diaria por hospitalización por accidente</td><td>$50.000 diarios, máximo 5 días</td></tr><tr><td>Enfermera en casa por accidente</td><td>hasta 5 días, $100.000 diarios</td></tr><tr><td>Compensación por muerte accidental</td><td>$70.000.000</td></tr><tr><td>Compensación por invalidez total y permanente o desmembración accidental</td><td>hasta $70.000.000</td></tr><tr><td>Servicio funerario especializado</td><td>Incluido</td></tr></tbody></table>"],
      ["¿La póliza es un seguro?", "<p>No. Según sus condiciones, Colasistencia es un <strong>servicio de asistencia</strong>: no constituye un seguro ni reemplaza tu EPS, ARL, medicina prepagada o póliza de salud. Cubre eventos súbitos e imprevistos durante la actividad, solo dentro del territorio colombiano, y cada servicio debe ser autorizado por su central de asistencias.</p>"],
      ["¿Desde cuándo y hasta cuándo tengo cobertura?", "<p>La cobertura empieza <strong>20 minutos después</strong> de que tu registro aparece en el sistema de Colasistencia y termina al finalizar la actividad. Por eso te pedimos llegar con tiempo y con tus datos completos.</p>"],
      ["¿Qué no cubre la póliza?", "<p>Entre las exclusiones de las condiciones generales están:</p><ul><li>Accidentes bajo efectos del alcohol o de sustancias no recetadas.</li><li>Lesiones causadas intencionalmente.</li><li>Accidentes ocurridos antes de iniciar la actividad.</li><li>Atención relacionada con el embarazo.</li><li>Tratamientos de enfermedades preexistentes (salvo la consulta inicial de urgencias).</li><li>Prótesis, lentes, muletas u otras ayudas externas.</li><li>Atención fuera de Colombia.</li></ul><p>La lista completa está en el <a href=\"docs/condiciones-colasistencia-vuelo-2023.pdf\" target=\"_blank\" rel=\"noopener\">documento de condiciones</a>.</p>"],
      ["¿Qué hago si ocurre un accidente?", "<p>Tú o un representante deben comunicarse de inmediato con la central de Colasistencia:</p><ul><li>Línea nacional: <a href=\"tel:018000510058\">018000 510058</a></li><li>Celular: <a href=\"tel:+573115229880\">311 522 9880</a></li></ul><p>En el centro médico debes presentar tu documento de identidad. La atención se presta a través de la red de Colasistencia.</p>"]
    ]},
    { grupo: "Reservas, precios y ubicación", items: [
      ["¿Cómo reservo?", "<p>Llena el formulario de <a href=\"#reservar\">Reserva</a> con el paquete, la fecha y los pasajeros. Tu solicitud queda <strong>pendiente</strong> mientras verificamos disponibilidad y clima; luego te contactamos por WhatsApp o teléfono para confirmarla.</p>"],
      ["¿Enviar la solicitud tiene algún costo?", "<p>No. Enviar la solicitud no genera ningún cobro. Los medios de pago te los indicamos al confirmar tu vuelo.</p>"],
      ["¿Cuánto cuesta?", "<ul><li>Vuelo en parapente: <strong>$265.000</strong> por persona.</li><li>Paquete Aventura: <strong>$340.000</strong> por persona.</li><li>Paquete Cumpleaños: <strong>$340.000</strong> por persona.</li><li>Pedida de mano o de novia: <strong>$380.000</strong> por persona.</li></ul><p>Precios en pesos colombianos (COP).</p>"],
      ["¿Dónde queda el punto de vuelo?", "<p>En la montaña de la Mano del Gigante, municipio de Gigante, Huila. En Google Maps busca el código <strong>CG84+RG Gigante, Huila</strong>, o usa el botón <a href=\"#ubicacion\">Cómo llegar</a>.</p>"]
    ]}
  ],
  en: [
    { grupo: "Before you fly", items: [
      ["Do I need experience?", "<p>No. You fly a tandem paraglider with a certified pilot who controls the flight from start to finish. Before take-off you get the instructions you need; just follow them and enjoy.</p>"],
      ["What does each flight include?", "<p>Every flight package includes the tandem flight with a certified pilot, photos and videos of the flight (GoPro or 360° camera, depending on the package) and Colasistencia medical assistance coverage. Tap any package in <a href=\"#vuelos\">Flights & prices</a> for details.</p>"],
      ["What should I bring?", "<p>Comfortable clothes, closed shoes (sneakers), sunglasses, sunscreen and a light jacket. Eat something light before flying and bring your <strong>ID or passport</strong>: it is required for the coverage and for any medical care.</p>"],
      ["What if the weather doesn't allow flying?", "<p>Paragliding depends on wind and weather. That's why no request is confirmed automatically: we first check conditions for your date. If they aren't safe on the day, we don't fly and we arrange another option with you on WhatsApp.</p>"],
      ["Can I fly with a health condition or while pregnant?", "<p>Tell us before booking, in the comments field or on WhatsApp. Note what the coverage terms say:</p><ul><li>It does not cover pregnancy-related diagnosis, check-ups or care.</li><li>For pre-existing conditions it only covers the initial emergency consultation, up to <strong>COP 250,000</strong>.</li></ul>"],
      ["Can groups fly?", "<p>Yes. The form allows up to 10 passengers per request. For larger groups, message us on WhatsApp.</p>"]
    ]},
    { grupo: "Safety and medical assistance coverage", items: [
      ["What coverage do I have during the flight?", "<p>Flight packages include <strong>Colasistencia Vuelo</strong> assistance, which covers accidents in flying activities such as paragliding. According to its 2023 general terms, amounts per person are (COP):</p><table class=\"cov\"><tbody><tr><td>Medical assistance for accidents</td><td>up to 35,000,000</td></tr><tr><td>Medical assistance for illness</td><td>up to 6,000,000</td></tr><tr><td>Outpatient medicines</td><td>up to 250,000</td></tr><tr><td>Dental expenses due to accident</td><td>up to 2,000,000</td></tr><tr><td>Medical transfer due to accident</td><td>Included (within the medical limit)</td></tr><tr><td>Daily hospital allowance due to accident</td><td>50,000 per day, max. 5 days</td></tr><tr><td>Home nurse after accident</td><td>up to 5 days, 100,000 per day</td></tr><tr><td>Accidental death compensation</td><td>70,000,000</td></tr><tr><td>Total permanent disability or accidental dismemberment</td><td>up to 70,000,000</td></tr><tr><td>Funeral service</td><td>Included</td></tr></tbody></table>"],
      ["Is it an insurance policy?", "<p>No. According to its terms, Colasistencia is an <strong>assistance service</strong>: it is not insurance and does not replace health insurance or social security. It covers sudden, unforeseen events during the activity, only within Colombia, and each service must be authorized by its assistance center.</p>"],
      ["When does coverage start and end?", "<p>Coverage starts <strong>20 minutes after</strong> your registration appears in Colasistencia's system and ends when the activity ends. That's why we ask you to arrive early with your details ready.</p>"],
      ["What is not covered?", "<p>Exclusions in the general terms include:</p><ul><li>Accidents under the influence of alcohol or non-prescribed substances.</li><li>Intentionally caused injuries.</li><li>Accidents before the activity starts.</li><li>Pregnancy-related care.</li><li>Treatment of pre-existing conditions (except the initial emergency consultation).</li><li>Prostheses, glasses, crutches or other external aids.</li><li>Care outside Colombia.</li></ul><p>The full list is in the <a href=\"docs/condiciones-colasistencia-vuelo-2023.pdf\" target=\"_blank\" rel=\"noopener\">terms document</a> (Spanish).</p>"],
      ["What should I do if there is an accident?", "<p>You or a representative must contact Colasistencia's assistance center immediately:</p><ul><li>National line: <a href=\"tel:018000510058\">018000 510058</a></li><li>Mobile: <a href=\"tel:+573115229880\">+57 311 522 9880</a></li></ul><p>Show your ID at the medical center. Care is provided through Colasistencia's network.</p>"]
    ]},
    { grupo: "Bookings, prices and location", items: [
      ["How do I book?", "<p>Fill in the <a href=\"#reservar\">Booking</a> form with your package, date and passengers. Your request stays <strong>pending</strong> while we check availability and weather; then we contact you on WhatsApp or by phone to confirm.</p>"],
      ["Does sending a request cost anything?", "<p>No. Sending a request is free of charge. We share payment methods when we confirm your flight.</p>"],
      ["How much does it cost?", "<ul><li>Paragliding flight: <strong>COP 265,000</strong> per person.</li><li>Adventure Package: <strong>COP 340,000</strong> per person.</li><li>Birthday Package: <strong>COP 340,000</strong> per person.</li><li>Proposal (marriage or dating): <strong>COP 380,000</strong> per person.</li></ul>"],
      ["Where is the take-off point?", "<p>On the Mano del Gigante mountain, Gigante, Huila, Colombia. Search Google Maps for <strong>CG84+RG Gigante, Huila</strong>, or use the <a href=\"#ubicacion\">Get directions</a> button.</p>"]
    ]}
  ]
};

/* ---------- Textos de la interfaz en inglés ----------
   (El español está escrito directamente en index.html) */
HUILANDIA.en = {
  "skip": "Skip to content",
  "nav.exp": "The experience", "nav.video": "Video", "nav.vuelos": "Flights & prices", "nav.faq": "FAQ", "nav.ubic": "Location", "nav.contacto": "Contact",
  "cta.reservar": "Book",
  "hero.kicker": "Gigante · Huila · Colombia",
  "hero.title": "You know the Giant's Hand.<span>Now discover it from the air.</span>",
  "hero.sub": "Tandem paragliding flights over the Huila valley, with a certified pilot, medical assistance coverage and photos and video of your flight.",
  "hero.cta1": "Book my flight", "hero.cta2": "See flights & prices",
  "hero.assure": "Requesting is free · We confirm on WhatsApp",
  "why.title": "Why fly with Huilandia Parapente",
  "why.1t": "Certified pilots", "why.1": "You fly tandem with a pilot who controls the glider from start to finish.",
  "why.2t": "Medical assistance included", "why.2": "Colasistencia Vuelo coverage: up to COP 35,000,000 in medical assistance for accidents.",
  "why.3t": "Your flight on video", "why.3": "GoPro or 360° camera photos and videos to relive and share it.",
  "why.4t": "A unique view of Huila", "why.4": "The valley, the reservoirs and the Giant's Hand from the air.",
  "band.title": "Your flight over Huila starts with a message.",
  "band.sub": "From COP 265,000 per person. Flights depend on the wind: book ahead to secure your date.",
  "st.planes": "Plans",
  "video.lead": "Mountain prep, take-off and flight over the Huila valley: the whole experience from start to finish.",
  "video.clip": "From the Mano del Gigante viewpoint.",
  "st.reservar": "Book this plan",
  "st.waLargo": "Ask on WhatsApp",
  "res.abrirT": "Ready to fly?",
  "res.abrirD": "Open the form, add each person with their plan and we finish on WhatsApp.",
  "bk.title": "Your flight at the Mano del Gigante",
  "bk.doneT": "Request received!",
  "bk.doneD": "Taking you to WhatsApp to finish your booking…",
  "st.elegido": "Selected",
  "st.ir": "Go to booking",
  "st.detalles": "See details",
  "st.wa": "WhatsApp",
  "st.agregar": "Add person",
  "planes.kicker": "Special plans",
  "planes.title": "More than a flight: a moment you won't forget.",
  "planes.lead": "Surprise your partner, celebrate your birthday in the air or live a full adventure day at the Mano del Gigante.",
  "band.wa": "Ask on WhatsApp", "cta.reservarVuelo": "Book my flight",
  "assure.1": "No payment to send the request", "assure.2": "We confirm on WhatsApp or by phone", "assure.3": "Date subject to weather conditions",
  "hero.from": "From", "hero.pp": "COP per person",
  "hero.f1": "Certified pilots", "hero.f2": "Medical assistance coverage", "hero.f3": "Photos & video included",
  "exp.kicker": "The experience",
  "exp.title": "Huila, seen <em>like few have seen it.</em>",
  "exp.p1": "You take off from the Mano del Gigante mountain in Gigante, Huila. A few steps and you're airborne, with the valley, the farmland and the reservoirs beneath you.",
  "exp.p2": "No experience needed: you fly a tandem paraglider with a certified pilot who controls the flight from start to finish. You simply enjoy it, and take home photos and video.",
  "exp.d1t": "Format", "exp.d1": "Tandem flight with pilot",
  "exp.d2t": "Includes", "exp.d2": "Photos, video and coverage",
  "exp.d3t": "Take-off", "exp.d3": "Mano del Gigante, Huila",
  "exp.cap": "Flying over the Huila valley.",
  "video.kicker": "The flight on video", "video.title": "This is what flying over the Giant's Hand feels like.", "video.play": "Watch the flight",
  "gal.kicker": "Gallery", "gal.title": "Real moments in Gigante, Huila.",
  "vuelos.kicker": "Flights & prices", "vuelos.title": "Choose how you want to fly.",
  "vuelos.lead": "All flights are tandem, with a certified pilot and medical assistance coverage. Prices in Colombian pesos.",
  "res.kicker": "Booking", "res.title": "Request your flight in a minute.",
  "res.s1t": "Send your request", "res.s1": "Pick the date and add each person with their plan.",
  "res.s2t": "We check", "res.s2": "We check availability and weather conditions for that date.",
  "res.s3t": "We confirm", "res.s3": "We contact you on WhatsApp or by phone to confirm or suggest another option.",
  "res.s4t": "You fly", "res.s4": "You arrive at the take-off point and your pilot gets you ready.",
  "res.note": "Your request stays pending until we confirm availability and weather. Sending it is free of charge.",
  "f.paquete": "Package", "f.nombre": "Your name (who books)", "f.paso1": "1 · Your details", "f.paso2": "2 · Who is flying?", "f.personasHint": "Add each person and choose their plan. You can mix plans: for example, the proposal for the couple and flights for friends.", "f.agregar": "Add person", "e.personas": "Write the name of each person (at least 2 letters).", "f.telefono": "Phone / WhatsApp", "f.email": "Email",
  "f.fecha": "Preferred date", "f.pasajeros": "Passengers", "f.jornada": "Preferred time", "f.obs": "Comments", "f.opt": "(optional)",
  "f.consent": "I authorize the processing of my data to manage my request, under the <a href=\"privacidad.html\" target=\"_blank\" rel=\"noopener\">data policy</a>.",
  "f.total": "Estimated total", "f.enviar": "Book and continue on WhatsApp",
  "e.nombre": "Please enter your full name.", "e.telefono": "Enter a valid number (7 to 15 digits).", "e.email": "Enter a valid email.",
  "e.fecha": "Choose a date from today up to one year ahead.", "e.consent": "You must accept to send the request.",
  "faq.kicker": "FAQ", "faq.title": "Everything you need to know before flying.",
  "faq.pdf": "Coverage information summarizes the <a href=\"docs/condiciones-colasistencia-vuelo-2023.pdf\" target=\"_blank\" rel=\"noopener\">Colasistencia Vuelo 2023 general terms</a> (PDF, Spanish). That document prevails in case of any difference.",
  "ubic.kicker": "Location", "ubic.title": "We take off from the Mano del Gigante mountain.",
  "ubic.code": "Location code (Google Maps)", "ubic.copy": "Copy code",
  "ubic.l1": "Mano del Gigante viewpoint, Gigante, Huila, Colombia.",
  "ubic.l2": "Flight times depend on the wind; we confirm yours when we approve your request.",
  "ubic.cta": "Get directions",
  "contact.kicker": "Contact", "contact.title": "Questions? Let's talk.",
  "contact.lead": "Message us on WhatsApp about packages, dates or groups.", "contact.wa": "Message on WhatsApp",
  "foot.about": "Tandem paragliding flights on the Mano del Gigante mountain, Gigante, Huila, Colombia.",
  "foot.explore": "Explore", "foot.contact": "Contact", "foot.loc": "Take-off point: CG84+RG, Gigante, Huila",
  "foot.legal": "Legal", "foot.priv": "Data processing policy", "foot.poliza": "Coverage terms (PDF)",
  "m.inc": "Includes", "m.book": "Request this package", "m.wa": "Ask on WhatsApp"
};

/* ---------- Mensajes generados por el código ---------- */
HUILANDIA.ui = {
  es: {
    porPersona: "por persona", valorPaquete: "valor del paquete", verDetalles: "Ver detalles", reservar: "Reservar", pareja2: "En pareja (2 personas)", masElegido: "Más elegido",
    jornadas: { sin_preferencia: "Sin preferencia", manana: "Mañana", mediodia: "Mediodía", tarde: "Tarde" },
    pareja: "2 (pareja)", nombrePersona: "Nombre de la persona {n}", planPersona: "Plan de la persona {n}", quitar: "Quitar persona", notaPersonas: "{n} persona(s) · cada una paga el precio de su plan", waPersonas: "Personas", notaPP: "{n} × {p}", notaFijo: "Precio del paquete",
    enviarWa: "Enviar por WhatsApp", enviando: "Enviando…",
    ok: "¡Solicitud recibida! Te estamos llevando al chat de WhatsApp para terminar tu reserva. Quedó PENDIENTE hasta confirmar disponibilidad y clima.",
    okWa: "Se abrió WhatsApp con tu solicitud lista para enviar. Te confirmaremos disponibilidad y clima por ese medio.",
    avisoWa: "Abrir WhatsApp",
    dup: "Ya tenemos una solicitud tuya para ese paquete y esa fecha. Te contactaremos pronto.",
    spam: "Recibimos varias solicitudes seguidas desde este número. Espera unos minutos o escríbenos por WhatsApp.",
    fecha: "La fecha no es válida: elige un día desde hoy y hasta un año.",
    error: "No pudimos guardar tu solicitud. Inténtalo de nuevo o escríbenos por WhatsApp.",
    revisa: "Revisa los campos marcados.",
    copiado: "Código copiado",
    waHola: "¡Hola Huilandia Parapente! Quiero solicitar una reserva:", waPaquete: "Paquete", waFecha: "Fecha", waJornada: "Jornada",
    waPasajeros: "Pasajeros", waNombre: "Nombre", waTel: "Teléfono", waEmail: "Correo", waObs: "Observaciones", waTotal: "Total estimado",
    waFin: "¿Me confirman disponibilidad? ¡Gracias!",
    waGeneral: "¡Hola Huilandia Parapente! Quiero información para volar en parapente en la Mano del Gigante.",
    waPkg: "¡Hola Huilandia Parapente! Quiero información sobre el paquete: ",
    abrirMenu: "Abrir menú", cerrarMenu: "Cerrar menú", cerrar: "Cerrar", foto: "Foto"
  },
  en: {
    porPersona: "per person", valorPaquete: "package price", verDetalles: "See details", reservar: "Book", pareja2: "For two", masElegido: "Most popular",
    jornadas: { sin_preferencia: "No preference", manana: "Morning", mediodia: "Midday", tarde: "Afternoon" },
    pareja: "2 (couple)", nombrePersona: "Name of person {n}", planPersona: "Plan for person {n}", quitar: "Remove person", notaPersonas: "{n} person(s) · each pays the price of their plan", waPersonas: "People", notaPP: "{n} × {p}", notaFijo: "Package price",
    enviarWa: "Send via WhatsApp", enviando: "Sending…",
    ok: "Request received! Taking you to our WhatsApp chat to finish your booking. It stays PENDING until we confirm availability and weather.",
    okWa: "WhatsApp opened with your request ready to send. We'll confirm availability and weather there.",
    avisoWa: "Also let us know on WhatsApp",
    dup: "We already have a request from you for that package and date. We'll contact you soon.",
    spam: "We received several requests in a row from this number. Please wait a few minutes or message us on WhatsApp.",
    fecha: "Invalid date: choose a day from today up to one year ahead.",
    error: "We couldn't save your request. Please try again or message us on WhatsApp.",
    revisa: "Please check the highlighted fields.",
    copiado: "Code copied",
    waHola: "Hi Huilandia Parapente! I'd like to request a booking:", waPaquete: "Package", waFecha: "Date", waJornada: "Time",
    waPasajeros: "Passengers", waNombre: "Name", waTel: "Phone", waEmail: "Email", waObs: "Comments", waTotal: "Estimated total",
    waFin: "Could you confirm availability? Thank you!",
    waGeneral: "Hi Huilandia Parapente! I'd like information about paragliding at Mano del Gigante.",
    waPkg: "Hi Huilandia Parapente! I'd like information about the package: ",
    abrirMenu: "Open menu", cerrarMenu: "Close menu", cerrar: "Close", foto: "Photo"
  }
};
