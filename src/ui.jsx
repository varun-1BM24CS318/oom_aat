import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useStore } from './store';
import { STATE_LABEL, TERMINAL_BAD, qrPattern } from './data';

/* ---------------- Icons (stroke, 24 grid) ---------------- */
const P = {
  leaf: 'M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z M2 21c0-3 1.85-5.36 5.08-6',
  home: 'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z',
  user: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  users: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M22 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75',
  spark: 'M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z',
  brief: 'M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16 M4 6h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z',
  search: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z M21 21l-4.3-4.3',
  file: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M8 13h8 M8 17h5',
  book: 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5v15z M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5',
  award: 'M12 15a7 7 0 1 0 0-14 7 7 0 0 0 0 14z M8.2 13.9 7 23l5-3 5 3-1.2-9.1',
  bell: 'M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9 M10.3 21a1.94 1.94 0 0 0 3.4 0',
  check: 'M20 6 9 17l-5-5',
  x: 'M18 6 6 18 M6 6l12 12',
  plus: 'M12 5v14 M5 12h14',
  arrow: 'M5 12h14 M12 5l7 7-7 7',
  back: 'M19 12H5 M12 19l-7-7 7-7',
  pin: 'M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  rupee: 'M6 3h12 M6 8h12 M6 13l8.5 8 M6 13h3 M9 13c6.67 0 6.67-10 0-10',
  clock: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M12 6v6l4 2',
  cal: 'M8 2v4 M16 2v4 M3 10h18 M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z',
  shield: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z M9 12l2 2 4-4',
  chart: 'M3 3v18h18 M7 16v-5 M12 16V8 M17 16v-9',
  building: 'M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18z M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2 M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2 M10 6h4 M10 10h4 M10 14h4 M10 18h4',
  layers: 'M12 2 2 7l10 5 10-5z M2 17l10 5 10-5 M2 12l10 5 10-5',
  flag: 'M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z M4 22v-7',
  logout: 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4 M16 17l5-5-5-5 M21 12H9',
  thumb: 'M7 10v12 M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88z',
  upload: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4 M17 8l-5-5-5 5 M12 3v12',
  download: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4 M7 10l5 5 5-5 M12 15V3',
  qr: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h3v3h-3z M20 14v.01 M14 20h.01 M17 17h4v4h-4',
  video: 'M23 7l-7 5 7 5z M14 5H3a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z',
  target: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12z M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  alert: 'M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z M12 9v4 M12 17h.01',
  lock: 'M5 11h14v11H5z M7 11V7a5 5 0 0 1 10 0v4',
  globe: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M2 12h20 M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z',
  edit: 'M12 20h9 M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z',
  filter: 'M22 3H2l8 9.46V19l4 2v-8.54z',
  undo: 'M3 7v6h6 M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13',
};
export function Icon({ n, s = 18, w = 1.7, style }) {
  return (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" style={style} aria-hidden="true">
      <path d={P[n]} />
    </svg>
  );
}

/* ---------------- Primitives ---------------- */
export function Ring({ v, size = 64, stroke = 6, color = 'var(--accent)', label }) {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r;
  const [val, setVal] = useState(0);
  useEffect(() => { const t = setTimeout(() => setVal(v), 60); return () => clearTimeout(t); }, [v]);
  return (
    <div className="ring" style={{ width: size, height: size }} role="img" aria-label={`${label || 'Score'} ${v} of 100`}>
      <svg width={size} height={size}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--bg-2)" strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={c - (val / 100) * c} />
      </svg>
      <span className="ring-v" style={{ fontSize: size * 0.3 }}>{v}</span>
    </div>
  );
}

export function Meter({ v, tone = '' }) {
  const [w, setW] = useState(0);
  useEffect(() => { const t = setTimeout(() => setW(v), 60); return () => clearTimeout(t); }, [v]);
  return <div className={`meter ${tone}`}><i style={{ width: `${w}%` }} /></div>;
}

export function StatusChip({ s }) {
  const tone = [...TERMINAL_BAD, 'Returned'].includes(s) ? 'bad'
    : ['Completed', 'Approved', 'Resolved', 'Live'].includes(s) ? 'good'
      : ['Offered', 'Accepted'].includes(s) ? 'gold'
        : s === 'OngoingInternship' ? 'accent'
          : s === 'Closed' ? ''
            : ['Submitted', 'Pending', 'Pending Review', 'Open'].includes(s) ? 'warn' : 'info';
  return <span className={`chip ${tone}`}><span className="dot" />{STATE_LABEL[s] || s}</span>;
}

export function Modal({ onClose, children, wide }) {
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [onClose]);
  return createPortal(
    <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className={`modal ${wide ? 'wide' : ''}`}>{children}</div>
    </div>, document.body);
}

export function Drawer({ onClose, children }) {
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [onClose]);
  return createPortal(<><div className="drawer-ov" onClick={onClose} /><aside className="drawer">{children}</aside></>, document.body);
}

export function CloseBtn({ onClick }) {
  return <button className="icon-btn" onClick={onClick} aria-label="Close"><Icon n="x" s={16} /></button>;
}

export function Toasts() {
  const { toasts } = useStore();
  return (
    <div className="toasts" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className={`toast ${t.out ? 'out' : ''}`}>
          <span className="ti"><Icon n={t.icon} s={14} w={2.2} /></span>{t.msg}
        </div>
      ))}
    </div>
  );
}

export function Empty({ icon = 'layers', title, sub }) {
  return <div className="empty"><div className="ico"><Icon n={icon} /></div><b style={{ color: 'var(--ink)' }}>{title}</b><p style={{ fontSize: 13, marginTop: 4 }}>{sub}</p></div>;
}

export function Stat({ label, value, delta, icon }) {
  return (
    <div className="card stat">
      <div className="label">{icon && <Icon n={icon} s={15} />}{label}</div>
      <div className="value tnum">{value}</div>
      {delta && <div className="delta" dangerouslySetInnerHTML={{ __html: delta }} />}
    </div>
  );
}

export function PageHead({ eyebrow, title, sub, children }) {
  return (
    <div className="page-h">
      <div>{eyebrow && <div className="eyebrow">{eyebrow}</div>}<h1>{title}</h1>{sub && <p>{sub}</p>}</div>
      {children && <div className="row">{children}</div>}
    </div>
  );
}

export function QR({ id, size = 110 }) {
  const cells = qrPattern(id);
  return <div className="qr" style={{ width: size, height: size }} aria-label={`QR code for ${id}`}>{cells.map((c, i) => <i key={i} className={c ? 'on' : ''} />)}</div>;
}

/* ---------------- Charts (single-series, hover tooltips) ---------------- */
function useTip() {
  const [tip, setTip] = useState(null);
  const el = tip && createPortal(<div className="chart-tip on" style={{ left: tip.x, top: tip.y }} dangerouslySetInnerHTML={{ __html: tip.html }} />, document.body);
  const on = (e, html) => setTip({ x: e.clientX, y: e.clientY, html });
  return [el, on, () => setTip(null)];
}

export function HBars({ data, max = 100, unit = '%', labelW = 130 }) {
  const [tipEl, on, off] = useTip();
  const [ready, setReady] = useState(false);
  useEffect(() => { const t = setTimeout(() => setReady(true), 60); return () => clearTimeout(t); }, []);
  return (
    <div>
      {data.map((d) => (
        <div key={d.label} className="hbar" style={{ gridTemplateColumns: `${labelW}px 1fr 52px` }}
          onMouseMove={(e) => on(e, `<b>${d.label}</b> · ${d.v}${unit}${d.note ? ' · ' + d.note : ''}`)} onMouseLeave={off}>
          <span>{d.label}</span>
          <div className="track"><div className="fill" style={{ width: ready ? `${(d.v / max) * 100}%` : 0 }} /></div>
          <span className="v">{d.v}{unit}</span>
        </div>
      ))}
      {tipEl}
    </div>
  );
}

export function LineChart({ data, height = 220 }) {
  const ref = useRef(null);
  const [w, setW] = useState(600);
  const [hi, setHi] = useState(null);
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width));
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);
  const pad = { l: 44, r: 16, t: 16, b: 28 };
  const vmax = Math.ceil(Math.max(...data.map((d) => d.v)) / 1000) * 1000;
  const x = (i) => pad.l + (i / (data.length - 1)) * (w - pad.l - pad.r);
  const y = (v) => pad.t + (1 - v / vmax) * (height - pad.t - pad.b);
  const path = data.map((d, i) => `${i ? 'L' : 'M'}${x(i)},${y(d.v)}`).join(' ');
  const area = `${path} L${x(data.length - 1)},${y(0)} L${x(0)},${y(0)} Z`;
  const ticks = [0, vmax / 2, vmax];
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    const i = Math.round(((e.clientX - r.left - pad.l) / (w - pad.l - pad.r)) * (data.length - 1));
    setHi(Math.max(0, Math.min(data.length - 1, i)));
  };
  return (
    <div ref={ref} style={{ position: 'relative' }} onMouseMove={onMove} onMouseLeave={() => setHi(null)}>
      <svg width={w} height={height} style={{ display: 'block' }} role="img" aria-label="Monthly verified postings, January to December 2026">
        <defs><linearGradient id="lg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#2E5A47" stopOpacity=".16" /><stop offset="1" stopColor="#2E5A47" stopOpacity="0" /></linearGradient></defs>
        {ticks.map((t) => <g key={t}><line x1={pad.l} x2={w - pad.r} y1={y(t)} y2={y(t)} stroke="var(--line-2)" /><text x={pad.l - 10} y={y(t) + 4} textAnchor="end" fontSize="11" fill="var(--muted)">{t >= 1000 ? t / 1000 + 'k' : t}</text></g>)}
        {data.map((d, i) => <text key={d.m} x={x(i)} y={height - 8} textAnchor="middle" fontSize="11" fill="var(--muted)">{d.m}</text>)}
        <path d={area} fill="url(#lg)" />
        <path d={path} fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinejoin="round" />
        {hi !== null && <>
          <line x1={x(hi)} x2={x(hi)} y1={pad.t} y2={y(0)} stroke="var(--ink)" strokeOpacity=".25" strokeDasharray="3 3" />
          <circle cx={x(hi)} cy={y(data[hi].v)} r="5" fill="var(--accent)" stroke="#fff" strokeWidth="2" />
        </>}
        <circle cx={x(data.length - 1)} cy={y(data[data.length - 1].v)} r="4" fill="var(--accent)" stroke="#fff" strokeWidth="2" />
      </svg>
      {hi !== null && (
        <div className="chart-tip on" style={{ position: 'absolute', left: x(hi), top: y(data[hi].v), transform: 'translate(-50%, calc(-100% - 14px))' }}>
          <b>{data[hi].m} 2026</b> · {data[hi].v.toLocaleString('en-IN')} postings
        </div>
      )}
    </div>
  );
}

// Sequential single-hue ramp (light → dark green)
const RAMP = ['#EEF3EF', '#D3E2D8', '#B1CBBB', '#8AB09A', '#5F8C75', '#3F7560', '#2E5A47'];
export function Heatmap({ cols, rows }) {
  const [tipEl, on, off] = useTip();
  const color = (v) => RAMP[Math.min(RAMP.length - 1, Math.floor((v / 100) * RAMP.length))];
  return (
    <div>
      <div className="heat" style={{ gridTemplateColumns: `140px repeat(${cols.length}, 1fr)` }}>
        <div />
        {cols.map((c) => <div key={c} className="hh">{c}</div>)}
        {rows.map((r) => (
          <FragmentRow key={r.d} r={r} cols={cols} color={color} on={on} off={off} />
        ))}
      </div>
      <div className="row between" style={{ marginTop: 16 }}>
        <span className="legend-ramp">Low gap <i /> High gap</span>
        <span className="faint" style={{ fontSize: 12 }}>Gap index = demand − supply (0–100)</span>
      </div>
      {tipEl}
    </div>
  );
}
function FragmentRow({ r, cols, color, on, off }) {
  return (
    <>
      <div className="hl">{r.d}</div>
      {r.v.map((v, i) => (
        <div key={i} className="hc" style={{ background: color(v), color: v > 55 ? '#fff' : 'var(--ink-2)' }}
          onMouseMove={(e) => on(e, `<b>${r.d}</b> · ${cols[i]}<br/>Gap index ${v}`)} onMouseLeave={off}>{v}</div>
      ))}
    </>
  );
}

export function Funnel({ data }) {
  const [tipEl, on, off] = useTip();
  const [ready, setReady] = useState(false);
  useEffect(() => { const t = setTimeout(() => setReady(true), 60); return () => clearTimeout(t); }, []);
  const max = data[0].v;
  return (
    <div>
      {data.map((d, i) => (
        <div key={d.label} className="funnel-row" onMouseMove={(e) => on(e, `<b>${d.label}</b> · ${d.v}${i ? ` · ${Math.round((d.v / data[i - 1].v) * 100)}% of previous` : ''}`)} onMouseLeave={off}>
          <span className="muted">{d.label}</span>
          <div className="bar" style={{ width: ready ? `${(d.v / max) * 100}%` : 0, opacity: 1 - i * 0.12 }} />
          <b className="tnum" style={{ textAlign: 'right' }}>{d.v}</b>
        </div>
      ))}
      {tipEl}
    </div>
  );
}
