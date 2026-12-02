/* ==========================================================================
   CONTENIDO DE LA PRESENTACIÓN · NORMATIVIDAD (sin PIDA)
   Edita aquí textos, cifras y notas. Los componentes no contienen texto.
   Tipos de momento: 'P' principal · 'E' excepción · 'I' interno · 'Pl' en plataforma
   Lo que es PIDA vive en su propia presentación. La versión anterior completa
   (Normatividad + PIDA) está en la rama respaldo/normatividad-con-pida.

   ========================================================================== */

/** Fecha límite de validación. Mientras sea null se muestra «[FECHA]» resaltada en violeta. */
export const FECHA_VALIDACION: string | null = null; // p. ej. '5 de diciembre de 2026'

/** Marcador que se muestra resaltado en violeta dentro de un texto. */
export const PENDIENTE = '{pendiente}';

export type MomentType = 'P' | 'E' | 'I' | 'Pl';

/**
 * Vía por la que llega el momento (define el color de la etiqueta):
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

/* ---------- Slide 2 · Tu línea del tiempo ---------- */
const N = 'Normatividad';

export const stages: Record<string, Stage> = {
  vivencia: {
    id: 'vivencia', name: 'Vivencia de propuesta de valor', team: N, declaredCount: 6,
    moments: [
      { type: 'E', name: 'Bajas: una plantilla, variantes A–C', trigger: 'al aprobar una solicitud de baja', canal: 'Correo', via: 'correo' },
      { type: 'P', name: 'Tu insignia digital está lista', trigger: 'al emitirse (programas sin PIDA)', canal: 'Correo + WhatsApp', via: 'correo' },
      { type: 'E', name: 'Aviso de cambio de calificación', trigger: 'si cambia una calificación', canal: 'Cypher (solo portal, sin correo)', via: 'cypher' },
      { type: 'E', name: 'Cambio de calificación con programa cerrado', trigger: 'si cambia una calificación cuando el programa ya cerró', canal: 'Correo', via: 'correo' },
      { type: 'E', name: 'Solicitud de cambio de calificación fuera de plazo', trigger: 'si se pide un cambio cuando ya cerró el periodo de cambios', canal: 'Correo', via: 'correo' },
      { type: 'E', name: 'Constancias por autoservicio', trigger: 'cuando el aprendedor pide un documento', canal: 'Correo + Cypher', via: 'correoCypher' },
    ],
  },
};

export const canalesLeyenda: { via: Via | 'whatsapp'; nombre: string; texto: string }[] = [
  { via: 'cypher', nombre: 'Cypher', texto: 'el aviso vive en el portal y no sale correo.' },
  { via: 'correo', nombre: 'Correo', texto: 'se queda en correo porque es comunicación normativa, formal o lleva invitación de calendario.' },
  { via: 'correoCypher', nombre: 'Correo + Cypher', texto: 'sale el correo y además hay aviso en el portal.' },
  { via: 'respaldo', nombre: 'Correo de respaldo', texto: 'sale por Cypher y el correo solo se manda si se cumple una condición.' },
  { via: 'whatsapp', nombre: 'WhatsApp (opt-in)', texto: 'refuerzo opcional, solo si el aprendedor aceptó recibirlo.' },
];

export const timelineLegend = [
  { tipo: 'P' as MomentType, texto: 'Línea continua: principal, la reciben todos' },
  { tipo: 'E' as MomentType, texto: 'Línea punteada: excepción, solo si ocurre' },
  { tipo: 'I' as MomentType, texto: 'Gris: interno o en plataforma' },
];

const notasLinea =
  '≈5 min. No leas cada fila: señala el principal (línea sólida) y explica que lo punteado solo llega si ocurre algo. Es la vista que el equipo puede usar para validar sus fichas. Señala las etiquetas: lo que dice Cypher ya no llega por correo. El correo queda para lo normativo y lo formal.';

/** Cada slide de la línea del tiempo: columnas → etapas (en orden). */
export const timelineSlides = [
  { parte: '', columnas: [[stages.vivencia]], anchos: [1] },
].map((s) => ({
  ...s,
  etiqueta: '1 · TU LÍNEA DEL TIEMPO',
  titulo: 'Dónde viven tus correos',
}));

/* ---------- Slide 3 · Tu tramo del journey ---------- */
export const journey = {
  etiqueta: '2 · TU TRAMO DEL JOURNEY',
  titulo: 'Un solo journey, cuatro equipos',
  etapas: [
    { nombre: 'Descubrimiento', equipos: 'Marketing' },
    { nombre: 'Exploración', equipos: 'Comercial' },
    { nombre: 'Definición', equipos: 'Comercial' },
    { nombre: 'Vivencia de propuesta de valor', equipos: 'Vivencia · Normatividad', momentos: 6, etapasLinea: ['vivencia'] },
    { nombre: 'Certificación PIDA', equipos: 'Normatividad' },
    { nombre: 'Cierre y reconocimiento', equipos: 'Normatividad' },
    { nombre: 'Continuidad', equipos: 'Vivencia' },
  ] as { nombre: string; equipos: string; momentos?: number; etapasLinea?: string[] }[],
  sufijoMomentos: 'momentos',
  acuerdosTitulo: 'Lo que necesitamos de Normatividad',
  acuerdos: [
    { titulo: 'Validar las fichas', texto: 'Revisar en «VERSIÓN PULIDA» tus 6 momentos y marcar lo que no sea viable.' },
    { titulo: 'Confirmar dueños', texto: 'Un responsable por cada envío, sin correos huérfanos.' },
    { titulo: 'Priorizar', texto: 'Definir con qué cambios arrancamos y cuáles necesitan apoyo de plataforma.' },
    { titulo: 'Fecha de validación', texto: 'Respuesta del equipo a más tardar el {fecha}.' },
  ],
};

/* ---------- Orden de slides, nombres de navegación y notas ---------- */
export type SlideKind = 'portada' | 'timeline' | 'journey';

export const slides: { kind: SlideKind; nav: string; dark?: boolean; timelineIndex?: number; notas: string }[] = [
  {
    kind: 'portada', nav: 'Portada', dark: true,
    notas: 'Bienvenida. Objetivo de la sesión (30 min): ver juntos dónde viven los correos de Normatividad y en qué tramo del journey suceden. Venimos a validar, no a imponer.',
  },
  { kind: 'timeline', nav: 'Línea del tiempo', timelineIndex: 0, notas: notasLinea },
  {
    kind: 'journey', nav: 'Tu tramo del journey',
    notas: '≈10 min. Cerrar con los acuerdos: priorizar es lo más importante. Definir la fecha de validación.',
  },
];
