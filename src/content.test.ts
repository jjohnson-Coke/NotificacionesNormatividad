import { describe, expect, it } from 'vitest';
import { journey, slides, stages, timelineSlides, type MomentType } from './content';

const allStages = timelineSlides.flatMap((s) => s.columnas.flat());
const allMoments = allStages.flatMap((s) => s.moments);
const countType = (t: MomentType) => allMoments.filter((m) => m.type === t).length;
const sinPida = (s: string) => !/PIDA/.test(s.replace('programas sin PIDA', ''));

describe('Presentación de Normatividad', () => {
  it('tiene 3 slides: Portada, Línea del tiempo y Tu tramo del journey', () => {
    expect(slides.map((s) => s.nav)).toEqual(['Portada', 'Línea del tiempo', 'Tu tramo del journey']);
  });

  it('ningún momento, nota ni acuerdo es de PIDA', () => {
    for (const m of allMoments) expect(sinPida(`${m.name} ${m.trigger} ${m.canal}`), m.name).toBe(true);
    for (const s of slides) expect(sinPida(s.notas), s.nav).toBe(true);
    for (const a of journey.acuerdos) expect(sinPida(a.texto), a.titulo).toBe(true);
  });
});

describe('Línea del tiempo', () => {
  it('tiene 6 momentos: 1 principal y 5 excepciones', () => {
    expect(allMoments.length).toBe(6);
    expect(countType('P')).toBe(1);
    expect(countType('E')).toBe(5);
    expect(countType('I') + countType('Pl')).toBe(0);
  });

  it('incluye los 2 correos opcionales de cambio de calificación fuera de tiempo', () => {
    const nuevos = allMoments.filter((m) => /cambio de calificación/i.test(m.name) && m.via === 'correo');
    expect(nuevos.map((m) => [m.name, m.type, m.canal])).toEqual([
      ['Cambio de calificación con programa cerrado', 'E', 'Correo'],
      ['Solicitud de cambio de calificación fuera de plazo', 'E', 'Correo'],
    ]);
  });

  it('el «Normatividad · N» de cada etapa coincide con sus momentos', () => {
    for (const s of allStages) expect(s.declaredCount, s.name).toBe(s.moments.length);
    expect(new Set(allStages.map((s) => s.id)).size).toBe(Object.keys(stages).length);
  });
});

describe('Journey', () => {
  it('pide a Normatividad 2 acuerdos: validar dueños y confirmar la estrategia', () => {
    expect(journey.acuerdos.map((a) => a.titulo)).toEqual(['Validar dueños', 'Confirmar la estrategia']);
  });

  it('Vivencia de propuesta de valor lleva los 6 momentos de Normatividad', () => {
    const conMomentos = journey.etapas.filter((e) => e.momentos !== undefined);
    expect(conMomentos.map((e) => e.nombre)).toEqual(['Vivencia de propuesta de valor']);
    for (const e of conMomentos) {
      expect(e.momentos).toBe(e.etapasLinea!.reduce((a, id) => a + stages[id].moments.length, 0));
    }
  });
});
