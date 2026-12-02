import { motion } from 'framer-motion';
import { Fragment } from 'react';
import { canalesLeyenda, FECHA_VALIDACION, journey, portada, timelineLegend, timelineSlides, type Moment, type Stage } from './content';
import { Arc, CountUp, Internal, Item, lineV } from './ui';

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

/* ---------------- 2 · Línea del tiempo ---------------- */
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

/* ---------------- 3 · Journey ---------------- */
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
