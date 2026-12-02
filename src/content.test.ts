import { describe, expect, it } from 'vitest';
import { asIs, canalesSlide, journey, slides, stages, timelineSlides, toBe, type Combo, type MomentType } from './content';

const allStages = timelineSlides.flatMap((s) => s.columnas.flat());
const allMoments = allStages.flatMap((s) => s.moments);
const countType = (t: MomentType) => allMoments.filter((m) => m.type === t).length;

describe('Línea del tiempo', () => {
  it('tiene 4 + 7 + 11 + 4 + 6 + 4 + 1 = 37 momentos', () => {
    expect(allStages.map((s) => s.moments.length)).toEqual([4, 7, 11, 4, 6, 4, 1]);
    expect(allMoments.length).toBe(37);
    expect(allMoments.length).toBe(toBe.hacia);
  });

  it('reparte 13 principales, 18 excepciones, 3 internos y 3 en plataforma', () => {
    expect(countType('P')).toBe(13);
    expect(countType('E')).toBe(18);
    expect(countType('I')).toBe(3);
    expect(countType('Pl')).toBe(3);
  });

  it('la barra apilada de la slide 3 coincide con los tipos reales', () => {
    for (const r of toBe.reparto) expect(r.valor, r.tipo).toBe(countType(r.tipo));
    expect(toBe.reparto.reduce((a, r) => a + r.valor, 0)).toBe(37);
  });

  it('el «Normatividad · N» de cada etapa coincide con sus momentos', () => {
    for (const s of allStages) expect(s.declaredCount, s.name).toBe(s.moments.length);
  });

  it('cada etapa aparece una sola vez', () => {
    expect(new Set(allStages.map((s) => s.id)).size).toBe(Object.keys(stages).length);
  });
});

describe('Canales (slide 3 y etiquetas de la línea del tiempo)', () => {
  const via = (...v: string[]) => allMoments.filter((m) => v.includes(m.via)).length;
  const bloque = Object.fromEntries(toBe.canales.map((c) => [c.clave, c]));

  it('las decisiones suman 37: 12 + 9 + 9 + 5 + 2 mixtos', () => {
    expect(toBe.decisiones.map((d) => d.valor)).toEqual([12, 9, 9, 5, 2]);
    expect(toBe.decisiones.reduce((a, d) => a + d.valor, 0)).toBe(toBe.hacia);
  });

  it('todos los momentos tienen etiqueta de canal', () => {
    for (const m of allMoments) expect(m.canal.trim(), m.name).not.toBe('');
  });

  it('16 sin correo, 3 de respaldo y 18 por correo (8 también con Cypher)', () => {
    expect(via('cypher', 'interno')).toBe(16);
    expect(via('respaldo')).toBe(3);
    expect(via('correo', 'correoCypher')).toBe(18);
    expect(via('correoCypher')).toBe(8);
    expect(bloque.sinCorreo.valor).toBe(via('cypher', 'interno'));
    expect(bloque.respaldo.valor).toBe(via('respaldo'));
    expect(bloque.correo.valor).toBe(via('correo', 'correoCypher'));
    expect(bloque.correo.tambienCypher).toBe(via('correoCypher'));
    expect(toBe.canales.reduce((a, c) => a + c.valor, 0)).toBe(37);
  });

  it('el respaldo son las 2 «Te falta una carta» y «No te conectaste»', () => {
    expect(allMoments.filter((m) => m.via === 'respaldo').map((m) => m.name)).toEqual([
      'Te falta una carta', 'No te conectaste', 'Te falta una carta (validación)',
    ]);
  });

  it('el etiquetado es coherente con el texto: Cypher sin «Correo» no manda correo', () => {
    for (const m of allMoments) {
      if (m.via === 'cypher') expect(m.canal.startsWith('Cypher'), m.name).toBe(true);
      if (m.via === 'correoCypher') expect(m.canal, m.name).toMatch(/Correo.*Cypher/);
      if (m.via === 'respaldo') expect(m.canal, m.name).toMatch(/^Cypher · correo solo si/);
    }
  });

  it('camino feliz PIDA: solo 5 correos del equipo', () => {
    const pida = ['pidaArranque', 'pidaPropuesta', 'pidaImplementacion', 'pidaFinal', 'cierre', 'reconocimiento'];
    const correos = pida
      .flatMap((id) => stages[id].moments)
      .filter((m) => m.type === 'P' && (m.via === 'correo' || m.via === 'correoCypher'))
      .map((m) => m.name);
    expect(correos).toEqual([
      'Del certificado a la certificación', 'Convocatoria a la sesión de arranque',
      'Tu calendario de implementación', 'Cierre PIDA único', 'Tu insignia digital PIDA está lista',
    ]);
    expect(toBe.callout).toContain('solo 5 correos');
  });
});

describe('Slide Canales', () => {
  /** Combinación calculada solo a partir del texto de la etiqueta de cada momento. */
  const combo = (m: (typeof allMoments)[number]): Combo => {
    if (m.type === 'I' || m.canal === 'Confirmación automática de Calendly') return 'interno';
    if (m.via === 'respaldo') return 'respaldo';
    const c = /^Correo/.test(m.canal), cy = /Cypher/.test(m.canal), w = /WhatsApp/.test(m.canal);
    return ([c && 'C', cy && 'Cy', w && 'W'].filter(Boolean).join('+') || '?') as Combo;
  };
  const n = (k: Combo) => allMoments.filter((m) => combo(m) === k).length;
  const hibridos: Combo[] = ['Cy+W', 'C+Cy', 'C+Cy+W', 'respaldo', 'C+W'];

  it('va entre «Antes → después» y «Línea del tiempo 1/3»; la presentación tiene 8 slides', () => {
    expect(slides.map((s) => s.nav)).toEqual([
      'Portada', 'Lo que vimos', 'Antes → después', 'Canales',
      'Línea del tiempo 1/3', 'Línea del tiempo 2/3', 'Línea del tiempo 3/3', 'Tu tramo del journey',
    ]);
  });

  it('reparto: 5 solo correo, 6 solo Cypher, 0 solo WhatsApp, 22 híbridos, 4 internos = 37', () => {
    const r = Object.fromEntries(canalesSlide.reparto.map((x) => [x.combo, x.valor]));
    expect(r.C).toBe(n('C'));
    expect(r.Cy).toBe(n('Cy'));
    expect(r.W).toBe(n('W'));
    expect(r.interno).toBe(n('interno'));
    expect(r.hibrido).toBe(hibridos.reduce((a, k) => a + n(k), 0));
    expect(canalesSlide.reparto.reduce((a, x) => a + x.valor, 0)).toBe(37);
  });

  it('cada combinación de híbridos coincide con las etiquetas y suma 22', () => {
    for (const h of canalesSlide.hibridos) expect(h.valor, h.titulo).toBe(n(h.combo));
    expect(canalesSlide.hibridos.reduce((a, h) => a + h.valor, 0)).toBe(22);
  });

  it('presencia: Cypher 25 y correo 16 + 3 de respaldo', () => {
    const p = Object.fromEntries(canalesSlide.presencia.map((x) => [x.canal, x]));
    expect(p.cypher.valor).toBe(allMoments.filter((m) => combo(m) !== 'interno' && /Cypher/.test(m.canal)).length);
    expect(p.correo.valor).toBe(allMoments.filter((m) => /^C(\+|$)/.test(combo(m))).length);
    expect(p.correo.respaldo).toBe(n('respaldo'));
  });

  it('presencia de WhatsApp: 17 = 14 con WhatsApp en la etiqueta + 3 de respaldo (pendiente de confirmar)', () => {
    // La slide cuenta WhatsApp en los 3 momentos de respaldo, pero sus etiquetas
    // («Cypher · correo solo si…») no lo mencionan. Ver dudas de contenido.
    const conEtiqueta = allMoments.filter((m) => /WhatsApp/.test(m.canal)).length;
    expect(conEtiqueta).toBe(14);
    const p = canalesSlide.presencia.find((x) => x.canal === 'whatsapp')!;
    expect(p.valor).toBe(conEtiqueta + n('respaldo'));
  });
});

describe('Journey', () => {
  const byName = Object.fromEntries(journey.etapas.map((e) => [e.nombre, e]));
  it('Vivencia 4, Certificación PIDA 28 (7 + 11 + 4 + 6), Cierre y reconocimiento 5 (4 + 1)', () => {
    expect(byName['Vivencia de propuesta de valor'].momentos).toBe(4);
    expect(byName['Certificación PIDA'].momentos).toBe(28);
    expect(byName['Cierre y reconocimiento'].momentos).toBe(5);
  });
  it('cada número del journey es la suma real de sus etapas', () => {
    for (const e of journey.etapas.filter((e) => e.etapasLinea)) {
      const real = e.etapasLinea!.reduce((a, id) => a + stages[id].moments.length, 0);
      expect(e.momentos, e.nombre).toBe(real);
    }
    expect(journey.etapas.reduce((a, e) => a + (e.momentos ?? 0), 0)).toBe(37);
  });
});

describe('As Is', () => {
  const c = asIs.cifras;
  const pct = (n: number) => Math.round((n / c.total) * 100);
  it('86/131 ≈ 66 %, 111/131 ≈ 85 %, 102/131 ≈ 78 %', () => {
    expect(pct(c.requierenAjuste)).toBe(66);
    expect(pct(c.aMano)).toBe(85);
    expect(pct(c.normatividad)).toBe(78);
  });
  it('las tarjetas muestran las mismas cifras', () => {
    const [t, a, m] = asIs.equipos.tarjetas;
    expect(t.valor).toBe(c.total);
    expect(a.valor).toBe(pct(c.requierenAjuste));
    expect(a.texto).toContain(`${c.requierenAjuste} correos`);
    expect(m.valor).toBe(pct(c.aMano));
    expect(m.texto).toContain(`${c.aMano} correos`);
    const [n, na, nm] = asIs.normatividad.tarjetas;
    expect(n.valor).toBe(c.normatividad);
    expect(n.texto).toContain(`${pct(c.normatividad)} %`);
    expect(na.valor).toBe(c.normAjuste);
    expect(nm.valor).toBe(c.normAMano);
    expect(toBe.desde).toBe(c.normatividad);
  });
});
