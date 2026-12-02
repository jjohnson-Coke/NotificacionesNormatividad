import { animate, AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Fragment, useEffect, useState } from 'react';
import { asIs, canalesLeyenda, canalesSlide, FECHA_VALIDACION, journey, portada, timelineLegend, timelineSlides, toBe, type Moment, type Stage } from './content';
import { Arc, CountUp, growV, Internal, Item, lineV, nb } from './ui';

/* ---------------- 1 · Portada ---------------- */
export function Portada() {
  return (
    <div className="cover">
      <Arc />
      <div className="cover-inner">
        <Item className="cover-eyebrow">{portada.etiqueta}</Item>
        <Item>
          <h1 className="cover-title">{portada.titulo}</h1>
        </Item>
        <Item className="cover-sub">{portada.subtitulo}</Item>
      </div>
      <Item className="cover-foot">{portada.pie}</Item>
    </div>
  );
}

/* ---------------- 2 · As Is ---------------- */
export function AsIs() {
  return (
    <Internal etiqueta={asIs.etiqueta} titulo={asIs.titulo}>
      <Item className="row-title">{asIs.equipos.titulo}</Item>
      <div className="stat-row">
        {asIs.equipos.tarjetas.map((t) => (
          <Item key={t.texto} className="stat-card">
            <div className="stat-num">
              <CountUp to={t.valor} suffix={t.sufijo} />
            </div>
            <div className="stat-text">{nb(t.texto)}</div>
          </Item>
        ))}
      </div>
      <Item className="row-title row-title--accent">{asIs.normatividad.titulo}</Item>
      <Item className="stat-row stat-row--dark">
        {asIs.normatividad.tarjetas.map((t) => (
          <div key={t.texto} className="stat-cell">
            <div className="stat-num stat-num--cian">
              <CountUp to={t.valor} suffix={t.sufijo} delay={0.7} />
            </div>
            <div className="stat-text">{nb(t.texto)}</div>
          </div>
        ))}
      </Item>
      <Item className="callout">
        <strong>{asIs.callout.destacado}</strong> {asIs.callout.texto}
      </Item>
    </Internal>
  );
}

/* ---------------- 3 · To Be ---------------- */
function Morph() {
  const { desde, hacia } = toBe;
  const reduce = useReducedMotion();
  const [v, setV] = useState(desde);
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (reduce) {
      const t = setTimeout(() => { setV(hacia); setDone(true); }, 900);
      return () => clearTimeout(t);
    }
    const c = animate(desde, hacia, {
      delay: 1.1, duration: 1.5, ease: [0.65, 0, 0.35, 1],
      onUpdate: setV, onComplete: () => setDone(true),
    });
    return () => c.stop();
  }, [desde, hacia, reduce]);
  const p = (desde - v) / (desde - hacia); // 0 → 1
  const scale = reduce ? 1 : 1 - 0.16 * Math.sin(Math.PI * p);
  return (
    <Item className="morph">
      <div className="morph-num-wrap">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={reduce ? String(done) : 'n'}
            className={`morph-num ${done ? 'is-done' : ''}`}
            style={{ scale }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          >
            {Math.round(v)}
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="morph-bar">
        <div className="morph-bar-fill" style={{ width: `${(v / desde) * 100}%` }} />
      </div>
      <div className="morph-caption">
        <span className={done ? 'is-dim' : 'is-on'}><b>{desde}</b>{toBe.leyendaDesde}</span>
        <span className={done ? 'is-on is-cian' : 'is-dim'}><span className="morph-arrow" aria-hidden="true">→ </span><b>{hacia}</b>{toBe.leyendaHacia}</span>
      </div>
    </Item>
  );
}

export function ToBe() {
  return (
    <Internal etiqueta={toBe.etiqueta} titulo={toBe.titulo}>
      <div className="tobe-main">
        <Morph />
        <div className="decisions">
          {toBe.decisiones.map((d, i) => (
            <Item key={d.verbo} className="decision">
              <div className="decision-head">
                <span className="decision-verb">{d.verbo}</span>
                <span className="decision-num"><CountUp to={d.valor} delay={0.5 + i * 0.08} /></span>
              </div>
              <p className="decision-text">{d.texto}</p>
            </Item>
          ))}
          <Item className="tobe-callout">{toBe.callout}</Item>
        </div>
      </div>
      <div className="splits">
        <div className="split">
          <Item className="split-title">{toBe.repartoTitulo}</Item>
          <motion.div className="split-bar" variants={growV} style={{ originX: 0 }}>
            {toBe.reparto.map((r) => (
              <div key={r.tipo} className={`seg seg--${r.tipo}`} style={{ flexGrow: r.valor }}>
                {r.valor}
              </div>
            ))}
          </motion.div>
          <Item className="split-legend">
            {toBe.reparto.map((r) => (
              <span key={r.tipo} className="legend-item">
                <span className={`swatch seg--${r.tipo}`} />
                <span><strong>{r.valor}</strong>&nbsp;{r.texto}</span>
              </span>
            ))}
          </Item>
        </div>
        <div className="split">
          <Item className="split-title">{toBe.canalesTitulo}</Item>
          <motion.div className="split-bar" variants={growV} style={{ originX: 0 }}>
            {toBe.canales.map((c) => (
              <div key={c.clave} className={`seg seg--${c.clave}`} style={{ flexGrow: c.valor }}>
                {c.valor}
              </div>
            ))}
          </motion.div>
          <Item className="split-legend">
            {toBe.canales.map((c) => (
              <span key={c.clave} className="legend-item">
                <span className={`swatch seg--${c.clave}`} />
                <span><strong>{c.valor}</strong>&nbsp;{c.texto}</span>
              </span>
            ))}
          </Item>
        </div>
      </div>
    </Internal>
  );
}

/* ---------------- 4 · Canales ---------------- */
export function Canales() {
  const c = canalesSlide;
  const maxH = Math.max(...c.hibridos.map((h) => h.valor));
  return (
    <Internal etiqueta={c.etiqueta} titulo={c.titulo} subtitulo={c.subtitulo}>
      <div className="ch-cards">
        {c.reparto.map((r, i) => (
          <Item key={r.combo} className={`ch-card${r.acento ? ' ch-card--accent' : ''}${r.valor === 0 ? ' ch-card--zero' : ''}`}>
            <div className="ch-num"><CountUp to={r.valor} delay={0.4 + i * 0.06} /></div>
            <h3>{r.titulo}</h3>
            <p>{r.texto}</p>
          </Item>
        ))}
      </div>
      <div className="ch-bottom">
        <div className="ch-hib">
          <Item className="split-title">{c.hibridosTitulo}</Item>
          {c.hibridos.map((h) => (
            <Item key={h.combo} className="ch-row">
              <div className="ch-row-num">{h.valor}</div>
              <div className="ch-row-track">
                <motion.div className="ch-row-fill" variants={growV} style={{ originX: 0, width: `${(h.valor / maxH) * 100}%` }} />
              </div>
              <p className="ch-row-text"><strong>{h.titulo}:</strong> {h.texto}</p>
            </Item>
          ))}
        </div>
        <div className="ch-side">
          <Item className="split-title">{c.presenciaTitulo}</Item>
          {c.presencia.map((p) => (
            <Item key={p.canal} className="ch-ind">
              <div className="ch-ind-head">
                <span className="ch-ind-name">{p.nombre}</span>
                <span className="ch-ind-val"><CountUp to={p.valor} delay={0.7} /> de {c.deTotal}</span>
              </div>
              <div className="ch-ind-track">
                <div className={`ch-ind-fill ch-ind-fill--${p.canal}`} style={{ width: `${(p.valor / c.deTotal) * 100}%` }} />
                {p.respaldo ? <div className="ch-ind-fill ch-ind-fill--respaldo" style={{ width: `${(p.respaldo / c.deTotal) * 100}%` }} /> : null}
              </div>
              {p.nota && <div className="ch-ind-note">{p.nota}</div>}
            </Item>
          ))}
          <Item className="tobe-callout ch-callout">{c.callout}</Item>
        </div>
      </div>
    </Internal>
  );
}

/* ---------------- 5–7 · Línea del tiempo ---------------- */
function MomentRow({ m }: { m: Moment }) {
  const estilo = m.type === 'I' ? 'interno' : m.via;
  return (
    <div className={`moment moment--${m.type}`}>
      <motion.span className="moment-line" variants={lineV} style={{ originY: 0 }} />
      <Item className="moment-text">
        <span className="moment-name">{m.name}</span>
        <span className="moment-trigger"> · {m.trigger}</span>
        <span className={`pill pill--${estilo}`}>{m.canal}</span>
      </Item>
    </div>
  );
}

function StageBlock({ s }: { s: Stage }) {
  return (
    <div className="stage">
      <Item className="stage-head">
        <h2>{s.name}</h2>
        <span className="stage-badge">
          {s.team} · {s.declaredCount}
        </span>
      </Item>
      <div className="stage-list">
        {s.moments.map((m) => <MomentRow key={m.name + m.trigger} m={m} />)}
      </div>
    </div>
  );
}

export function TimelineLegend() {
  return (
    <Item className="tl-legend">
      <div className="tl-legend-row">
        {timelineLegend.map((l) => (
          <span key={l.tipo} className="legend-item">
            <span className={`legend-line moment--${l.tipo}`} />
            {l.texto}
          </span>
        ))}
      </div>
      <div className="tl-legend-canales">
        {canalesLeyenda.map((c) => (
          <span key={c.via} className="legend-canal">
            <span className={`pill pill--${c.via}`}>{c.nombre}</span>
            <span>{c.texto}</span>
          </span>
        ))}
      </div>
    </Item>
  );
}

export function Timeline({ i }: { i: number }) {
  const t = timelineSlides[i];
  return (
    <Internal etiqueta={t.etiqueta} titulo={t.titulo}>
      <div className="tl-cols" style={{ gridTemplateColumns: t.anchos.map((a) => `${a}fr`).join(' ') }}>
        {t.columnas.map((col, ci) => (
          <div key={ci} className="tl-col">
            {col.map((s) => <StageBlock key={s.id} s={s} />)}
          </div>
        ))}
      </div>
      <TimelineLegend />
    </Internal>
  );
}

/* ---------------- 7 · Journey ---------------- */
function Fecha() {
  return FECHA_VALIDACION ? <strong>{FECHA_VALIDACION}</strong> : <mark className="fecha-pendiente">[FECHA]</mark>;
}

export function Journey() {
  return (
    <Internal etiqueta={journey.etiqueta} titulo={journey.titulo} arc>
      <div className="journey">
        {journey.etapas.map((e, i) => {
          const norm = e.momentos !== undefined;
          return (
            <Item key={e.nombre} className={`chev ${norm ? 'chev--norm' : ''} ${i === 0 ? 'chev--first' : ''}`}>
              <div className="chev-name">{e.nombre}</div>
              <div className="chev-team">{e.equipos}</div>
              {norm && (
                <div className="chev-count">
                  <CountUp to={e.momentos!} delay={0.6} /> {journey.sufijoMomentos}
                </div>
              )}
            </Item>
          );
        })}
      </div>
      <Item className="row-title row-title--big">{journey.acuerdosTitulo}</Item>
      <div className="agreements">
        {journey.acuerdos.map((a, i) => {
          const parts = a.texto.split('{fecha}');
          return (
            <Item key={a.titulo} className="agreement">
              <span className="agreement-num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{a.titulo}</h3>
              <p>
                {parts.map((p, pi) => (
                  <Fragment key={pi}>
                    {p}
                    {pi < parts.length - 1 && <Fecha />}
                  </Fragment>
                ))}
              </p>
            </Item>
          );
        })}
      </div>
    </Internal>
  );
}
