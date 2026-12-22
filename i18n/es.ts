import type { Copy } from "./copy";

/** Spanish (es-ES). */
export const es: Copy = {
  language: "Idioma",
  appearance: "Apariencia",
  system: "Sistema",
  light: "Claro",
  dark: "Oscuro",
  how: "Cómo funciona",
  openTips: "Abrir consejos",
  closeTips: "Cerrar consejos",
  quickTip: "Consejo rápido",
  quickTipBody:
    "Pulsa cerca del centro de la cuerda y afina desde la más gruesa hasta la más fina.",
  home: "Inicio de StringSense",

  badge: "Gratis · Sin registro · Funciona en tu navegador",
  headlineA: "Afina cada cuerda",
  headlineB: "con",
  confidence: "confianza.",
  intro:
    "Un afinador visual y tranquilo para principiantes. Funciona con el micrófono del ordenador o iPhone.",

  guitarType: "Tipo de guitarra",
  classical: "Clásica / acústica",
  electric: "Eléctrica",
  tuning: "Afinación",
  tuningNames: {
    Standard: "Estándar",
    "Drop D": "Drop D",
    "Half step down": "Medio tono abajo",
  },

  listening: "Escuchando",
  waiting: "Esperando una cuerda",
  micOff: "Micrófono apagado",
  playOpen: "Toca una cuerda al aire",
  noPitch: "No se detecta tono",
  fromTarget: "cents del objetivo",
  tooLow: "Muy grave",
  inTune: "Afinada",
  tooHigh: "Muy aguda",

  startDirection: "Pulsa el botón para empezar",
  pluckDirection: "Pulsa una cuerda al aire",
  tunedDirection: "Perfecto: esta cuerda está afinada",
  tightenDirection: "Tensa un poco la cuerda",
  loosenDirection: "Afloja un poco la cuerda",
  startDetail: "Escucharemos a través de tu micrófono.",
  pluckDetail: "Déjala sonar con claridad y silencia las demás.",
  tunedDetail: "Continúa con la siguiente cuerda.",
  closeDetail: "Ya casi está. Haz un ajuste mínimo.",
  adjustDetail: "Gira la clavija despacio y vuelve a pulsar.",

  micStart: "Usar mi micrófono",
  micStop: "Dejar de escuchar",
  micDenied:
    "El micrófono está bloqueado. Permítelo en los ajustes del navegador e inténtalo de nuevo.",
  micFailed:
    "No se pudo acceder al micrófono. Prueba Safari en iPhone o Chrome en un ordenador.",
  electricTip:
    "Consejo para eléctrica: afina en un lugar silencioso o acerca el teléfono al amplificador.",
  hearNote: "Escuchar esta nota",
  chooseString: "Selecciona una cuerda para escuchar su nota",

  yourStrings: "Tus cuerdas",
  autoDetecting: "Detección automática",
  useAuto: "Usar detección automática",
  thickest: "Más gruesa",
  thinnest: "Más fina",
  string: "Cuerda",
  ordinals: ["1.ª", "2.ª", "3.ª", "4.ª", "5.ª", "6.ª"],

  guideEyebrow: "Tu primera afinación",
  guideA: "Tres pasos sencillos.",
  guideB: "Eso es todo.",
  step1Title: "Permite el micrófono",
  step1Text:
    "El sonido se queda en tu dispositivo. No se graba ni se sube nada.",
  step2Title: "Pulsa una cuerda al aire",
  step2Text:
    "No presiones ningún traste. Deja sonar una cuerda y silencia las demás.",
  step3Title: "Sigue la indicación",
  step3Text:
    "Tensa si está grave, afloja si está aguda y para cuando el medidor se ponga verde.",

  faqEyebrow: "Respuestas sobre afinación",
  faqTitle: "Todo lo necesario para una primera afinación limpia.",
  faqIntro:
    "Respuestas breves y prácticas para guitarras acústicas, clásicas y eléctricas.",
  faqs: [
    {
      question: "¿Cómo puedo afinar una guitarra online?",
      answer:
        "Elige tu guitarra y afinación, permite el acceso al micrófono y toca una cuerda al aire cada vez. Tensa cuando el medidor indique que la nota está grave, afloja cuando esté aguda y para cuando el centro se ponga verde.",
    },
    {
      question: "¿Cuáles son las notas de la afinación estándar?",
      answer:
        "Desde la sexta cuerda, la más gruesa, hasta la primera, la más fina, la afinación estándar es Mi2, La2, Re3, Sol3, Si3, Mi4.",
    },
    {
      question: "¿Funciona con guitarras eléctricas, acústicas y clásicas?",
      answer:
        "Sí. El micrófono escucha directamente una guitarra acústica o clásica. Para una eléctrica, afina en un lugar silencioso o coloca el micrófono cerca del amplificador.",
    },
    {
      question: "¿Se graba o se sube el audio del micrófono?",
      answer:
        "No. StringSense analiza la altura del sonido en el navegador y en tu dispositivo. La aplicación no graba ni sube el audio de la guitarra.",
    },
  ],

  feedbackLabel: "Sugerencias y errores",
  feedbackClose: "Cerrar formulario",
  feedbackEyebrow: "Ayuda a mejorar StringSense",
  feedbackTitle: "¿Qué deberíamos mejorar?",
  feedbackIntro:
    "Comparte una idea o informa de un problema. El informe se convertirá en una incidencia pública de GitHub para la lista de mejoras.",
  feedbackType: "Tipo de informe",
  feedbackSuggestion: "Sugerencia",
  feedbackBug: "Informar de un error",
  feedbackSubject: "Título breve",
  feedbackSubjectPlaceholder: "Ejemplo: Añadir afinación Open G",
  feedbackDetails: "¿Qué te gustaría contarnos?",
  feedbackDetailsPlaceholder:
    "Describe la idea, el error o el resultado esperado.",
  feedbackContext: "Pasos o contexto adicional",
  feedbackContextPlaceholder:
    "Para errores, explica qué hiciste antes de que apareciera el problema.",
  feedbackPublic:
    "Informe público: no incluyas contraseñas, correos, grabaciones ni otros datos privados. Se incluirán el idioma, tipo de guitarra, afinación, página y datos del navegador para facilitar la revisión.",
  feedbackSubmit: "Revisar en GitHub",
  feedbackViewInbox: "Ver el buzón público",

  footer: "Hecho para nuevos guitarristas, cuerda a cuerda.",
  back: "Volver al afinador ↑",
};
