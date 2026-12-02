import { animate, AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Fragment, useEffect, useState } from 'react';
import { asIs, canalesLeyenda, FECHA_VALIDACION, journey, portada, timelineLegend, timelineSlides, toBe, type Moment, type Stage } from './content';
import { Arc, CountUp, growV, Internal, Item, lineV, nb, Rich } from './ui';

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
      {asIs.callout && (
        <Item className="callout">
          <strong>{asIs.callout.destacado}</strong> {asIs.callout.texto}
        </Item>
      )}
    </Internal>
  );
}

/* ---------------- 3 · To Be ---------------- */
/** Animación «hoy → To Be». Si la cifra de hoy está pendiente, muestra el To Be fijo. */
function Morph() {
  const { desde, hacia } = toBe;
  const reduce = useReducedMotion();
  const [v, setV] = useState(desde ?? hacia);
  const [done, setDone] = useState(desde === null);
  useEffect(() => {
    if (desde === null) return;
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
  const p = desde === null ? 1 : (desde - v) / (desde - hacia); // 0 → 1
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
        <div className="morph-bar-fill" style={{ width: desde === null ? '100%' : `${(v / desde) * 100}%` }} />
      </div>
      <div className="morph-caption">
        <span className={done ? 'is-dim' : 'is-on'}>
          {desde === null ? <mark className="pendiente pendiente--dark">[pendiente]</mark> : <b>{desde}</b>} {toBe.leyendaDesde}
        </span>
        <span className={done ? 'is-on is-cian' : 'is-dim'}><span className="morph-arrow" aria-hidden="true">→ </span><b>{hacia}</b>{toBe.leyendaHacia}</span>
      </div>
    </Item>
  );
}

export function ToBe() {
  return (
    <Internal etiqueta={toBe.etiqueta} titulo={toBe.titulo}>
      <div className="tobe-main tobe-main--norm">
        <Morph />
        <div className="tobe-right">
          <div className="split">
            <Item className="split-title">{toBe.repartoTitulo}</Item>
            <motion.div className="split-bar" variants={growV} style={{ originX: 0 }}>
              {toBe.reparto.map((r) => (
                <div key={r.tipo} className={`seg seg--${r.tipo}`} style={{ flexGrow: r.valor }}>
                  {r.valor}
                </div>
              ))}
            </motion.div>
            <Item className="split-legend split-legend--row">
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
            <div className="canal-cards">
              {toBe.canales.map((c) => (
                <Item key={c.combo} className={`canal-card canal-card--${c.combo.replace(/\+/g, '')}`}>
                  <div className="canal-card-num"><CountUp to={c.valor} delay={0.5} /></div>
                  <h3>{c.titulo}</h3>
                  <p>{c.texto}</p>
                </Item>
              ))}
            </div>
          </div>
          <Item className="pending-note"><Rich text={toBe.decisionesNota} /></Item>
        </div>
      </div>
    </Internal>
  );
}

/* ---------------- 4 · Línea del tiempo ---------------- */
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
      <div className={`tl-cols${t.columnas.length === 1 ? ' tl-cols--single' : ''}`} style={{ gridTemplateColumns: t.anchos.map((a) => `${a}fr`).join(' ') }}>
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

/* ---------------- 5 · Journey ---------------- */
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
