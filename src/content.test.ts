import { describe, expect, it } from 'vitest';
import { asIs, journey, slides, stages, timelineSlides, toBe, type MomentType } from './content';

const allStages = timelineSlides.flatMap((s) => s.columnas.flat());
const allMoments = allStages.flatMap((s) => s.moments);
const countType = (t: MomentType) => allMoments.filter((m) => m.type === t).length;
const sinPida = (s: string) => !/PIDA/.test(s.replace('programas sin PIDA', ''));

describe('Presentación de Normatividad sin PIDA', () => {
  it('tiene 5 slides en orden', () => {
    expect(slides.map((s) => s.nav)).toEqual(['Portada', 'Lo que vimos', 'Antes → después', 'Línea del tiempo', 'Tu tramo del journey']);
  });

  it('ningún momento, nota ni texto visible es de PIDA', () => {
    for (const m of allMoments) expect(sinPida(`${m.name} ${m.trigger} ${m.canal}`), m.name).toBe(true);
    for (const s of slides) expect(sinPida(s.notas.replace('Lo de PIDA se revisa en su propia sesión.', '').replace('Fuera de PIDA, ', '')), s.nav).toBe(true);
    for (const a of journey.acuerdos) expect(sinPida(a.texto), a.titulo).toBe(true);
    for (const c of toBe.canales) expect(sinPida(c.texto), c.titulo).toBe(true);
  });
});

describe('Línea del tiempo', () => {
  it('tiene 4 momentos: 1 principal y 3 excepciones', () => {
    expect(allMoments.length).toBe(4);
    expect(allMoments.length).toBe(toBe.hacia);
    expect(countType('P')).toBe(1);
    expect(countType('E')).toBe(3);
    expect(countType('I') + countType('Pl')).toBe(0);
  });

  it('la barra «Cómo se reparten» coincide con los tipos reales', () => {
    for (const r of toBe.reparto) expect(r.valor, r.tipo).toBe(countType(r.tipo));
    expect(toBe.reparto.reduce((a, r) => a + r.valor, 0)).toBe(4);
  });

  it('el «Normatividad · N» de cada etapa coincide con sus momentos', () => {
    for (const s of allStages) expect(s.declaredCount, s.name).toBe(s.moments.length);
    expect(new Set(allStages.map((s) => s.id)).size).toBe(Object.keys(stages).length);
  });
});

describe('Canales', () => {
  const combo = (canal: string) => {
    const c = /^Correo/.test(canal), cy = /Cypher/.test(canal), w = /WhatsApp/.test(canal);
    return [c && 'C', cy && 'Cy', w && 'W'].filter(Boolean).join('+');
  };
  it('«Por dónde llegan» se calcula desde las etiquetas de canal', () => {
    for (const c of toBe.canales) {
      const reales = allMoments.filter((m) => combo(m.canal) === c.combo);
      expect(c.valor, c.titulo).toBe(reales.length);
      for (const m of reales) expect(c.texto, c.titulo).toContain(m.name);
    }
    expect(toBe.canales.reduce((a, c) => a + c.valor, 0)).toBe(4);
  });
});

describe('Journey', () => {
  it('solo Vivencia de propuesta de valor lleva momentos de Normatividad: 4', () => {
    const conMomentos = journey.etapas.filter((e) => e.momentos !== undefined);
    expect(conMomentos.map((e) => e.nombre)).toEqual(['Vivencia de propuesta de valor']);
    for (const e of conMomentos) {
      expect(e.momentos).toBe(e.etapasLinea!.reduce((a, id) => a + stages[id].moments.length, 0));
    }
  });
});

describe('As Is', () => {
  const c = asIs.cifras;
  const pct = (n: number) => Math.round((n / c.total) * 100);
  it('86/131 ≈ 66 % y 111/131 ≈ 85 %', () => {
    const [t, a, m] = asIs.equipos.tarjetas;
    expect(t.valor).toBe(c.total);
    expect(a.valor).toBe(pct(c.requierenAjuste));
    expect(m.valor).toBe(pct(c.aMano));
  });
  it('las cifras de Normatividad sin PIDA, cuando se llenen, son coherentes', () => {
    const [n, na, nm] = asIs.normatividad.tarjetas.map((t) => t.valor);
    if (n !== null) {
      expect(n).toBeLessThanOrEqual(c.total);
      if (na !== null) expect(na).toBeLessThanOrEqual(n);
      if (nm !== null) expect(nm).toBeLessThanOrEqual(n);
      if (toBe.desde !== null) expect(toBe.desde).toBe(n);
    }
  });
});
