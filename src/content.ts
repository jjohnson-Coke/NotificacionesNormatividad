/* ==========================================================================
   CONTENIDO DE LA PRESENTACIÓN
   Edita aquí textos, cifras y notas. Los componentes no contienen texto.
   Tipos de momento: 'P' principal · 'E' excepción · 'I' interno · 'Pl' en plataforma
   ========================================================================== */

/** Fecha límite de validación. Mientras sea null se muestra «[FECHA]» resaltada en violeta. */
export const FECHA_VALIDACION: string | null = null; // p. ej. '5 de diciembre de 2026'

export type MomentType = 'P' | 'E' | 'I' | 'Pl';

/**
 * Vía por la que llega el momento (define el color de la etiqueta y los conteos de la slide 3):
 * 'cypher' solo portal · 'interno' no llega al aprendedor · 'respaldo' Cypher y correo solo si se cumple una condición
 * 'correo' se queda en correo · 'correoCypher' correo y además aviso en Cypher
 */
export type Via = 'cypher' | 'interno' | 'respaldo' | 'correo' | 'correoCypher';

export interface Moment {
  type: MomentType;
  name: string;
  trigger: string;
  /** Texto de la etiqueta de canal (pill). */
  canal: string;
  via: Via;
}

export interface Stage {
  id: string;
  name: string;
  team: string;
  /** Número que se muestra en el encabezado «Normatividad · N». El test lo compara con moments.length. */
  declaredCount: number;
  moments: Moment[];
}

export const marca = {
  footerIzquierda: 'TEC360 · Experiencia de Aprendedores',
  footerDerecha: 'VPAF · Aprendizaje para el Futuro',
};


/* ---------- Slide 1 · Portada ---------- */
export const portada = {
  etiqueta: 'SESIÓN DE ALINEACIÓN · NORMATIVIDAD',
  titulo: 'Estrategia de notificaciones',
  subtitulo: 'De lo que hoy recibe el aprendedor a lo que va a vivir: qué cambia para Normatividad.',
  pie: 'Journeys y Experiencia · VPAF · Noviembre 2026',
};

/* ---------- Slide 2 · Lo que vimos (As Is) ---------- */
export const asIs = {
  etiqueta: '1 · LO QUE VIMOS (AS IS)',
  titulo: 'Revisamos el 100 %: 131 correos',
  /** Cifras base (las usa el test de consistencia). */
  cifras: { total: 131, requierenAjuste: 86, aMano: 111, normatividad: 102, normAjuste: 85, normAMano: 99 },
  equipos: {
    titulo: 'Los 4 equipos',
    tarjetas: [
      { valor: 131, sufijo: '', texto: 'correos de Marketing, Comercial, Vivencia y Normatividad' },
      { valor: 66, sufijo: ' %', texto: 'requieren algún ajuste (86 correos)' },
      { valor: 85, sufijo: ' %', texto: 'se envían a mano (111 correos)' },
    ],
  },
  normatividad: {
    titulo: 'En Normatividad',
    porcentajeDelTotal: 78,
    tarjetas: [
      { valor: 102, sufijo: '', texto: 'correos: 78 % del total' },
      { valor: 85, sufijo: '', texto: 'requieren ajuste' },
      { valor: 99, sufijo: '', texto: 'se envían a mano' },
    ],
  },
  callout: {
    destacado: 'Ejemplo:',
    texto: 'la liga de Calendly viaja en 5 correos distintos y las preguntas frecuentes del PIDA, en 6.',
  },
};

/* ---------- Slide 3 · Antes → después (To Be) ---------- */
export const toBe = {
  etiqueta: '2 · ANTES → DESPUÉS (TO BE)',
  titulo: 'De 102 correos a 37 momentos claros',
  desde: 102,
  hacia: 37,
  leyendaDesde: 'correos hoy',
  leyendaHacia: 'momentos en el To Be',
  decisiones: [
    { verbo: 'Fusionar', valor: 12, texto: 'Kit del evaluador, convocatoria de arranque y un cierre PIDA único (resultado, firma, insignia y encuesta).' },
    { verbo: 'Automatizar', valor: 9, texto: 'Recordatorios de entrega, agendas de retroalimentación y coaching, e insignia digital.' },
    { verbo: 'Rediseñar', valor: 9, texto: '«Del certificado a la certificación», guía «Tu ruta PIDA» y bajas en una plantilla con variantes.' },
    { verbo: 'Sacar del correo', valor: 5, texto: 'Calendly, preguntas frecuentes, la guía «Tu ruta PIDA», los recordatorios de entrega, las agendas y los ajustes viven en Cypher. El cambio de calificación es un aviso en el portal.' },
    { verbo: 'Mixtos', valor: 2, texto: 'La reserva con confirmación automática de Calendly (se mantiene) y «Aún no agendas · No te conectaste» de coaching (se automatiza y se fusiona).' },
  ],
  callout: 'Un aprendedor PIDA al que todo le sale bien recibe solo 5 correos del equipo: Del certificado a la certificación, Convocatoria a la sesión de arranque, Tu calendario de implementación, Cierre PIDA único y Tu insignia digital. Todo lo demás le llega por Cypher.',
  repartoTitulo: 'Cómo se reparten los 37 momentos',
  reparto: [
    { tipo: 'P' as MomentType, valor: 13, texto: 'principales: todos los reciben' },
    { tipo: 'E' as MomentType, valor: 18, texto: 'excepciones: solo si ocurre' },
    { tipo: 'I' as MomentType, valor: 3, texto: 'internos del equipo' },
    { tipo: 'Pl' as MomentType, valor: 3, texto: 'viven en plataforma, no en correo' },
  ],
  canalesTitulo: 'Por dónde llegan los 37 momentos',
  canales: [
    { clave: 'sinCorreo', valor: 16, texto: 'sin correo: viven en Cypher o son internos.' },
    { clave: 'respaldo', valor: 3, texto: 'con correo solo de respaldo: dos de «Te falta una carta» (si no se corrige en 24 h) y «No te conectaste» (solo si la calificación es menor a 80 y se abre un nuevo plazo).' },
    { clave: 'correo', valor: 18, texto: 'por correo: normativos, formales o con invitación. 8 de ellos llevan también aviso en Cypher.', tambienCypher: 8 },
  ],
};

/* ---------- Slide 4 · Canales ---------- */
/** Combinación de canales. El test la calcula desde la etiqueta de cada momento. */
export type Combo = 'C' | 'Cy' | 'W' | 'hibrido' | 'interno' | 'Cy+W' | 'C+Cy' | 'C+Cy+W' | 'respaldo' | 'C+W';

export const canalesSlide = {
  etiqueta: '3 · CANALES',
  titulo: '¿Por dónde llegan los 37 momentos?',
  subtitulo: 'Cypher se vuelve el canal principal; el correo queda para lo normativo y lo formal.',
  reparto: [
    { combo: 'C' as Combo, valor: 5, titulo: 'Solo correo', texto: 'Comunicaciones normativas o formales. Son Bajas, Pausa del PIDA, Baja temporal PIDA, Reactivación sin respuesta y Del certificado a la certificación (con invitación).' },
    { combo: 'Cy' as Combo, valor: 6, titulo: 'Solo Cypher', texto: 'Viven en el portal y no sale correo. Son la liga de Calendly fija, las preguntas frecuentes del PIDA, la guía «Tu ruta PIDA», los 2 de «Ajustes a tu entrega» y el aviso de cambio de calificación.' },
    { combo: 'W' as Combo, valor: 0, titulo: 'Solo WhatsApp', texto: 'WhatsApp nunca va solo; siempre refuerza otro canal y solo llega si el aprendedor dio su consentimiento (opt-in).' },
    { combo: 'hibrido' as Combo, valor: 22, titulo: 'Híbridos', texto: 'Combinan 2 o más canales.', acento: true },
    { combo: 'interno' as Combo, valor: 4, titulo: 'Internos o automáticos', texto: 'Kit del evaluador, Registro del evaluador, Ticket a soporte y la confirmación automática de Calendly.' },
  ],
  hibridosTitulo: 'Cómo se combinan los 22 híbridos',
  hibridos: [
    { combo: 'Cy+W' as Combo, valor: 8, titulo: 'Cypher + WhatsApp', texto: 'recordatorios de entrega (propuesta, avance y final), agendas (retroalimentación, coaching, presentación final) y los 2 «Aún no agendas».' },
    { combo: 'C+Cy' as Combo, valor: 5, titulo: 'Correo + Cypher', texto: 'Constancias, Tercer intento, Tu calendario de implementación, Cierre PIDA único y Cierre no aprobatorio.' },
    { combo: 'C+Cy+W' as Combo, valor: 3, titulo: 'Correo + Cypher + WhatsApp', texto: 'las 2 prórrogas y la Última oportunidad por reglamento.' },
    { combo: 'respaldo' as Combo, valor: 3, titulo: 'Cypher + WhatsApp, y correo solo de respaldo', texto: '2 «Te falta una carta» (correo solo si no se corrige en 24 h) y «No te conectaste» (correo solo si la calificación es menor a 80).' },
    { combo: 'C+W' as Combo, valor: 3, titulo: 'Correo + WhatsApp', texto: 'Convocatoria a la sesión de arranque y las 2 «Tu insignia digital está lista».' },
  ],
  presenciaTitulo: 'Presencia de cada canal',
  presencia: [
    { canal: 'cypher', nombre: 'Cypher', valor: 25, nota: '' },
    { canal: 'whatsapp', nombre: 'WhatsApp', valor: 17, nota: 'siempre opcional, con opt-in' },
    { canal: 'correo', nombre: 'Correo', valor: 16, nota: 'siempre, más 3 solo de respaldo', respaldo: 3 },
  ] as { canal: string; nombre: string; valor: number; nota: string; respaldo?: number }[],
  deTotal: 37,
  callout: 'Un aprendedor PIDA al que todo le sale bien recibe solo 5 correos del equipo; todo lo demás le llega por Cypher.',
};

/* ---------- Slides 5–7 · Tu línea del tiempo ---------- */
const N = 'Normatividad';

export const stages: Record<string, Stage> = {
  vivencia: {
    id: 'vivencia', name: 'Vivencia de propuesta de valor', team: N, declaredCount: 4,
    moments: [
      { type: 'E', name: 'Bajas: una plantilla, variantes A–C', trigger: 'al aprobar una solicitud de baja', canal: 'Correo', via: 'correo' },
      { type: 'P', name: 'Tu insignia digital está lista', trigger: 'al emitirse (programas sin PIDA)', canal: 'Correo + WhatsApp', via: 'correo' },
      { type: 'E', name: 'Aviso de cambio de calificación', trigger: 'si cambia una calificación', canal: 'Cypher (solo portal, sin correo)', via: 'cypher' },
      { type: 'E', name: 'Constancias por autoservicio', trigger: 'cuando el aprendedor pide un documento', canal: 'Correo + Cypher', via: 'correoCypher' },
    ],
  },
  pidaArranque: {
    id: 'pidaArranque', name: 'PIDA · Arranque', team: N, declaredCount: 7,
    moments: [
      { type: 'P', name: 'Del certificado a la certificación', trigger: 'al acreditar la fase de entrenamiento', canal: 'Correo + invitación', via: 'correo' },
      { type: 'I', name: 'Kit del evaluador', trigger: 'al confirmar el grupo', canal: 'Correo interno', via: 'correo' },
      { type: 'Pl', name: 'Liga de Calendly fija', trigger: 'al confirmar el grupo', canal: 'Cypher', via: 'cypher' },
      { type: 'P', name: 'Convocatoria a la sesión de arranque', trigger: '7 días antes, + WhatsApp 24 h antes', canal: 'Correo + invitación · WhatsApp 24 h antes (opt-in)', via: 'correo' },
      { type: 'Pl', name: 'Preguntas frecuentes del PIDA', trigger: 'siempre visibles desde el arranque', canal: 'Cypher', via: 'cypher' },
      { type: 'P', name: 'Guía «Tu ruta PIDA»', trigger: '1 día después de la sesión de arranque', canal: 'Cypher (antes era correo)', via: 'cypher' },
      { type: 'E', name: 'Pausa del PIDA', trigger: 'a solicitud, antes de la primera entrega', canal: 'Correo', via: 'correo' },
    ],
  },
  pidaPropuesta: {
    id: 'pidaPropuesta', name: 'PIDA · Propuesta y plan de trabajo', team: N, declaredCount: 11,
    moments: [
      { type: 'P', name: 'Recordatorio de entrega de propuesta', trigger: '3 días hábiles antes', canal: 'Cypher · WhatsApp (opt-in)', via: 'cypher' },
      { type: 'E', name: 'Prórroga de entrega', trigger: '1 día después de la fecha límite', canal: 'Correo + Cypher + WhatsApp', via: 'correoCypher' },
      { type: 'E', name: 'Te falta una carta', trigger: 'si la entrega quedó incompleta', canal: 'Cypher · correo solo si no se corrige en 24 h', via: 'respaldo' },
      { type: 'P', name: 'Agenda tu sesión de retroalimentación', trigger: 'al registrarse la entrega', canal: 'Cypher · WhatsApp (opt-in)', via: 'cypher' },
      { type: 'Pl', name: 'Reserva en Calendly', trigger: 'al reservar', canal: 'Confirmación automática de Calendly', via: 'correo' },
      { type: 'E', name: 'Aún no agendas tu sesión', trigger: '3 días antes del cierre del periodo', canal: 'Cypher · WhatsApp (opt-in)', via: 'cypher' },
      { type: 'E', name: 'No te conectaste', trigger: 'el día de la sesión', canal: 'Cypher · correo solo si la calificación es menor a 80', via: 'respaldo' },
      { type: 'I', name: 'Registro del evaluador', trigger: 'al terminar la sesión', canal: 'Interno', via: 'interno' },
      { type: 'E', name: 'Ajustes a tu entrega', trigger: 'si la propuesta requiere ajustes', canal: 'Cypher (comentarios e intento extra en plataforma)', via: 'cypher' },
      { type: 'E', name: 'Tercer intento', trigger: 'si la 2.ª entrega sigue con menos de 80', canal: 'Correo + Cypher', via: 'correoCypher' },
      { type: 'P', name: 'Tu calendario de implementación', trigger: 'al aprobarse la propuesta', canal: 'Correo + invitación · fechas en el calendario de Cypher', via: 'correoCypher' },
    ],
  },
  pidaImplementacion: {
    id: 'pidaImplementacion', name: 'PIDA · Implementación y avance', team: N, declaredCount: 4,
    moments: [
      { type: 'P', name: 'Recordatorio de entrega de avance', trigger: '3 días hábiles antes', canal: 'Cypher · WhatsApp (opt-in)', via: 'cypher' },
      { type: 'E', name: 'Prórroga de entrega (avance)', trigger: '1 día después de la fecha límite', canal: 'Correo + Cypher + WhatsApp', via: 'correoCypher' },
      { type: 'P', name: 'Agenda tu sesión de coaching', trigger: 'al registrarse el avance', canal: 'Cypher · WhatsApp (opt-in)', via: 'cypher' },
      { type: 'E', name: 'Aún no agendas · No te conectaste', trigger: 'sin reserva o sin conexión a coaching', canal: 'Cypher · WhatsApp (opt-in)', via: 'cypher' },
    ],
  },
  pidaFinal: {
    id: 'pidaFinal', name: 'PIDA · Entrega final', team: N, declaredCount: 6,
    moments: [
      { type: 'P', name: 'Recordatorio de entrega final', trigger: '3 días hábiles antes', canal: 'Cypher · WhatsApp (opt-in)', via: 'cypher' },
      { type: 'P', name: 'Agenda tu presentación final', trigger: 'al iniciar la Etapa 4 o registrar la entrega', canal: 'Cypher · WhatsApp (opt-in)', via: 'cypher' },
      { type: 'E', name: 'Ajustes a tu entrega (final)', trigger: 'si la entrega requiere ajustes', canal: 'Cypher', via: 'cypher' },
      { type: 'E', name: 'Te falta una carta (validación)', trigger: 'si falta la carta de validación', canal: 'Cypher · correo solo si no se corrige en 24 h', via: 'respaldo' },
      { type: 'E', name: 'Última oportunidad por reglamento', trigger: 'al pedir prórroga o vencer la entrega', canal: 'Correo + Cypher + WhatsApp', via: 'correoCypher' },
      { type: 'I', name: 'Ticket a soporte', trigger: 'cuando se requiere un intento extra', canal: 'Interno', via: 'interno' },
    ],
  },
  cierre: {
    id: 'cierre', name: 'Cierre de la certificación', team: N, declaredCount: 4,
    moments: [
      { type: 'P', name: 'Cierre PIDA único', trigger: 'al publicarse la calificación aprobatoria: resultado, firma, insignia y encuesta', canal: 'Correo + Cypher', via: 'correoCypher' },
      { type: 'E', name: 'Cierre no aprobatorio con opciones', trigger: 'si la calificación final es menor a 80', canal: 'Correo + Cypher', via: 'correoCypher' },
      { type: 'E', name: 'Baja temporal PIDA', trigger: 'sin respuesta tras prórroga', canal: 'Correo', via: 'correo' },
      { type: 'E', name: 'Reactivación sin respuesta', trigger: 'sin entregas ni respuesta', canal: 'Correo', via: 'correo' },
    ],
  },
  reconocimiento: {
    id: 'reconocimiento', name: 'Reconocimiento', team: N, declaredCount: 1,
    moments: [
      { type: 'P', name: 'Tu insignia digital PIDA está lista', trigger: 'al emitirse la insignia PIDA', canal: 'Correo + WhatsApp', via: 'correo' },
    ],
  },
};

export const timelineLegend = [
  { tipo: 'P' as MomentType, texto: 'Línea continua: principal, la reciben todos' },
  { tipo: 'E' as MomentType, texto: 'Línea punteada: excepción, solo si ocurre' },
  { tipo: 'I' as MomentType, texto: 'Gris: interno o en plataforma' },
];

export const canalesLeyenda: { via: Via | 'whatsapp'; nombre: string; texto: string }[] = [
  { via: 'cypher', nombre: 'Cypher', texto: 'el aviso vive en el portal y no sale correo.' },
  { via: 'correo', nombre: 'Correo', texto: 'se queda en correo porque es comunicación normativa, formal o lleva invitación de calendario.' },
  { via: 'correoCypher', nombre: 'Correo + Cypher', texto: 'sale el correo y además hay aviso en el portal.' },
  { via: 'respaldo', nombre: 'Correo de respaldo', texto: 'sale por Cypher y el correo solo se manda si se cumple una condición.' },
  { via: 'whatsapp', nombre: 'WhatsApp (opt-in)', texto: 'refuerzo opcional, solo si el aprendedor aceptó recibirlo.' },
];

const notasLinea =
  '≈2 min por slide. No leas cada fila: señala los principales (línea sólida) y explica que lo punteado solo llega si ocurre algo, y lo gris vive en plataforma o es interno. Es la vista que el equipo puede usar para validar sus fichas. Señala las etiquetas: lo que dice Cypher ya no llega por correo. El correo queda para lo normativo y lo formal.';

/** Cada slide de la línea del tiempo: columnas → etapas (en orden). */
export const timelineSlides = [
  { parte: '1/3', columnas: [[stages.vivencia], [stages.pidaArranque]], anchos: [1, 1.15] },
  { parte: '2/3', columnas: [[stages.pidaPropuesta], [stages.pidaImplementacion]], anchos: [1.45, 1] },
  { parte: '3/3', columnas: [[stages.pidaFinal], [stages.cierre, stages.reconocimiento]], anchos: [1, 1] },
].map((s) => ({
  ...s,
  etiqueta: `4 · TU LÍNEA DEL TIEMPO (${s.parte})`,
  titulo: `Dónde viven tus correos (${s.parte})`,
}));

/* ---------- Slide 7 · Tu tramo del journey ---------- */
export const journey = {
  etiqueta: '5 · TU TRAMO DEL JOURNEY',
  titulo: 'Un solo journey, cuatro equipos',
  etapas: [
    { nombre: 'Descubrimiento', equipos: 'Marketing' },
    { nombre: 'Exploración', equipos: 'Comercial' },
    { nombre: 'Definición', equipos: 'Comercial' },
    { nombre: 'Vivencia de propuesta de valor', equipos: 'Vivencia · Normatividad', momentos: 4, etapasLinea: ['vivencia'] },
    { nombre: 'Certificación PIDA', equipos: 'Normatividad', momentos: 28, etapasLinea: ['pidaArranque', 'pidaPropuesta', 'pidaImplementacion', 'pidaFinal'] },
    { nombre: 'Cierre y reconocimiento', equipos: 'Normatividad', momentos: 5, etapasLinea: ['cierre', 'reconocimiento'] },
    { nombre: 'Continuidad', equipos: 'Vivencia' },
  ] as { nombre: string; equipos: string; momentos?: number; etapasLinea?: string[] }[],
  sufijoMomentos: 'momentos',
  acuerdosTitulo: 'Lo que necesitamos de Normatividad',
  acuerdos: [
    { titulo: 'Validar las fichas', texto: 'Revisar en «VERSIÓN PULIDA» tus 37 momentos y marcar lo que no sea viable.' },
    { titulo: 'Confirmar dueños', texto: 'Un responsable por cada envío, sin correos huérfanos.' },
    { titulo: 'Priorizar', texto: 'Arrancar con lo que no requiere desarrollo (plantillas fusionadas, preguntas frecuentes y liga de Calendly en Cypher). Después, lo que depende de Cypher: avisos automáticos por fecha de entrega y checklist de cartas que impida enviar una entrega incompleta.' },
    { titulo: 'Fecha de validación', texto: 'Respuesta del equipo a más tardar el {fecha}.' },
  ],
};

/* ---------- Orden de slides, nombres de navegación y notas ---------- */
export type SlideKind = 'portada' | 'asIs' | 'toBe' | 'canales' | 'timeline' | 'journey';

export const slides: { kind: SlideKind; nav: string; dark?: boolean; timelineIndex?: number; notas: string }[] = [
  {
    kind: 'portada', nav: 'Portada', dark: true,
    notas: 'Bienvenida. Objetivo de la sesión (30 min): ver juntos qué cambia para Normatividad entre lo que hoy recibe el aprendedor (As Is) y lo que va a vivir (To Be). Venimos a validar, no a imponer.',
  },
  {
    kind: 'asIs', nav: 'Lo que vimos',
    notas: '≈5 min. Revisamos el 100 % de las comunicaciones de los 4 equipos: 131 correos, y 102 son de Normatividad. Encuadre clave: esto habla de la carga que hoy tiene el equipo (99 envíos a mano), no de que se haga mal. El ejemplo de Calendly y las preguntas frecuentes muestra cómo la misma información se repite en varios correos.',
  },
  {
    kind: 'toBe', nav: 'Antes → después',
    notas: '≈12 min. Es el cambio más grande y el que más libera al equipo: 102 correos se vuelven 37 momentos, y solo 13 los recibe todo mundo. Las 2 piezas restantes son mixtas (Mantener/Sacar en la página de Calendly; Automatizar/Fusionar en coaching). Pregunta directa: ¿algo de esto no es viable? Nota: la insignia digital aparece en dos momentos (programas sin PIDA y Reconocimiento); confirmar si es intencional.',
  },
  {
    kind: 'canales', nav: 'Canales',
    notas: '≈3 min. Esta es la foto de canales. Lo clave: 6 momentos salen por completo del correo, 22 combinan canales y Cypher participa en 25 de los 37. WhatsApp nunca va solo. El correo se queda en 16 momentos, porque es lo normativo, lo formal o lleva invitación, y en 3 más solo como respaldo.',
  },
  { kind: 'timeline', nav: 'Línea del tiempo 1/3', timelineIndex: 0, notas: notasLinea },
  { kind: 'timeline', nav: 'Línea del tiempo 2/3', timelineIndex: 1, notas: notasLinea },
  { kind: 'timeline', nav: 'Línea del tiempo 3/3', timelineIndex: 2, notas: notasLinea },
  {
    kind: 'journey', nav: 'Tu tramo del journey',
    notas: '≈10 min. Normatividad sostiene la mayor parte del journey del PIDA. Cerrar con los acuerdos: con 9 automatizaciones y 16 momentos que pasan a Cypher, priorizar es lo más importante. Definir la fecha de validación.',
  },
];
