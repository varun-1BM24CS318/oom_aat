import { ArrowLeft, ArrowRight, ArrowUpRight, Award, BadgeCheck, BellRing, BookOpenText, BriefcaseBusiness, Building2, CalendarDays, ChartNoAxesCombined, Check, ChevronDown, Circle, Clock3, Crosshair, Download, FileText, Flag, Globe, GraduationCap, HandHeart, IndianRupee, Landmark, Layers3, LayoutDashboard, Leaf, LockKeyhole, LogOut, MapPin, Orbit, PenLine, Plus, QrCode, Route, ScanLine, Search, ShieldCheck, SlidersHorizontal, Sparkles, Stamp, TriangleAlert, Undo2, Upload, UsersRound, Video, X, Zap } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useStore } from './store';
import { STATE_LABEL, TERMINAL_BAD, qrPattern } from './data';

/* ---------------- Icons (lucide-react, mapped to short names) ---------------- */
const L = { ArrowLeft, ArrowRight, ArrowUpRight, Award, BadgeCheck, BellRing, BookOpenText, BriefcaseBusiness, Building2, CalendarDays, ChartNoAxesCombined, Check, Circle, Clock3, Crosshair, Download, FileText, Flag, Globe, GraduationCap, HandHeart, IndianRupee, Landmark, Layers3, LayoutDashboard, Leaf, LockKeyhole, LogOut, MapPin, Orbit, PenLine, Plus, QrCode, Route, ScanLine, Search, ShieldCheck, SlidersHorizontal, Sparkles, Stamp, TriangleAlert, Undo2, Upload, UsersRound, Video, X, Zap };
const MAP = {
  leaf: 'Leaf', home: 'LayoutDashboard', user: 'GraduationCap', users: 'UsersRound', spark: 'Sparkles',
  brief: 'BriefcaseBusiness', search: 'Search', file: 'FileText', book: 'BookOpenText', award: 'Award',
  bell: 'BellRing', check: 'Check', x: 'X', plus: 'Plus', arrow: 'ArrowRight', back: 'ArrowLeft', pin: 'MapPin',
  rupee: 'IndianRupee', clock: 'Clock3', cal: 'CalendarDays', shield: 'ShieldCheck', chart: 'ChartNoAxesCombined',
  building: 'Building2', layers: 'Layers3', flag: 'Flag', logout: 'LogOut', thumb: 'HandHeart', upload: 'Upload',
  download: 'Download', qr: 'QrCode', video: 'Video', target: 'Crosshair', alert: 'TriangleAlert', lock: 'LockKeyhole',
  globe: 'Globe', edit: 'PenLine', filter: 'SlidersHorizontal', undo: 'Undo2', landmark: 'Landmark', stamp: 'Stamp',
  orbit: 'Orbit', route: 'Route', badge: 'BadgeCheck', scan: 'ScanLine', up: 'ArrowUpRight', zap: 'Zap',
};
export function Icon({ n, s = 18, w = 1.7, style }) {
  const C = L[MAP[n] || n] || L.Circle;
  return <C size={s} strokeWidth={w} style={style} aria-hidden="true" />;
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
        <defs><linearGradient id="lg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#6FD6A0" stopOpacity=".28" /><stop offset="1" stopColor="#6FD6A0" stopOpacity="0" /></linearGradient></defs>
        {ticks.map((t) => <g key={t}><line x1={pad.l} x2={w - pad.r} y1={y(t)} y2={y(t)} stroke="var(--line-2)" /><text x={pad.l - 10} y={y(t) + 4} textAnchor="end" fontSize="11" fill="var(--muted)">{t >= 1000 ? t / 1000 + 'k' : t}</text></g>)}
        {data.map((d, i) => <text key={d.m} x={x(i)} y={height - 8} textAnchor="middle" fontSize="11" fill="var(--muted)">{d.m}</text>)}
        <path d={area} fill="url(#lg)" />
        <path d={path} fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinejoin="round" style={{ filter: 'drop-shadow(0 0 6px rgba(111,214,160,.6))' }} />
        {hi !== null && <>
          <line x1={x(hi)} x2={x(hi)} y1={pad.t} y2={y(0)} stroke="var(--ink)" strokeOpacity=".25" strokeDasharray="3 3" />
          <circle cx={x(hi)} cy={y(data[hi].v)} r="5" fill="var(--accent)" stroke="var(--bg)" strokeWidth="2" />
        </>}
        <circle cx={x(data.length - 1)} cy={y(data[data.length - 1].v)} r="4" fill="var(--accent)" stroke="var(--bg)" strokeWidth="2" />
      </svg>
      {hi !== null && (
        <div className="chart-tip on" style={{ position: 'absolute', left: x(hi), top: y(data[hi].v), transform: 'translate(-50%, calc(-100% - 14px))' }}>
          <b>{data[hi].m} 2026</b> · {data[hi].v.toLocaleString('en-IN')} postings
        </div>
      )}
    </div>
  );
}

// Sequential single-hue ramp for the dark surface (dim → bright mint)
const RAMP = ['#12241B', '#173A2A', '#1D5239', '#246B49', '#2F875B', '#46A673', '#6FD6A0'];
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
        <div key={i} className="hc" style={{ background: color(v), color: v > 70 ? '#04130B' : 'var(--ink)' }}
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

/* ---------------- Custom dropdown ----------------
   options: array of strings or { value, label, sub }
   onChange receives the new value directly. */
export function Select({ value, onChange, options, ariaLabel, variant = 'pill', style, searchable, placeholder = 'Select…' }) {
  const opts = options.map((o) => (typeof o === 'string' ? { value: o, label: o } : o));
  const cur = opts.find((o) => String(o.value) === String(value));
  const [open, setOpen] = useState(false);
  const [hi, setHi] = useState(0);
  const [q, setQ] = useState('');
  const [pos, setPos] = useState(null);
  const btn = useRef(null), panel = useRef(null), list = useRef(null);
  const canSearch = searchable ?? opts.length > 8;
  const shown = q ? opts.filter((o) => (o.label + ' ' + (o.sub || '')).toLowerCase().includes(q.toLowerCase())) : opts;

  const place = () => {
    const r = btn.current.getBoundingClientRect();
    const h = Math.min(340, shown.length * 44 + (canSearch ? 56 : 0) + 12);
    const up = r.bottom + h + 12 > innerHeight && r.top > h + 12;
    setPos({ left: Math.min(r.left, innerWidth - Math.max(r.width, 220) - 8), width: Math.max(r.width, 220), top: up ? r.top - h - 8 : r.bottom + 8, up });
  };
  const openIt = () => { setQ(''); setHi(Math.max(0, opts.indexOf(cur))); place(); setOpen(true); };
  const pick = (o) => { onChange(o.value); setOpen(false); btn.current?.focus(); };

  useEffect(() => {
    if (!open) return undefined;
    const out = (e) => { if (!panel.current?.contains(e.target) && !btn.current?.contains(e.target)) setOpen(false); };
    const re = () => place();
    document.addEventListener('mousedown', out);
    window.addEventListener('resize', re);
    window.addEventListener('scroll', re, true);
    return () => { document.removeEventListener('mousedown', out); window.removeEventListener('resize', re); window.removeEventListener('scroll', re, true); };
  }, [open, q]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { list.current?.children[hi]?.scrollIntoView({ block: 'nearest' }); }, [hi, open]);

  const key = (e) => {
    if (!open) { if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) { e.preventDefault(); openIt(); } return; }
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); setOpen(false); btn.current?.focus(); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); setHi((h) => Math.min(shown.length - 1, h + 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setHi((h) => Math.max(0, h - 1)); }
    else if (e.key === 'Enter') { e.preventDefault(); shown[hi] && pick(shown[hi]); }
    else if (e.key === 'Tab') setOpen(false);
  };

  return (
    <>
      <button type="button" ref={btn} className={`dd dd-${variant} ${open ? 'open' : ''}`} style={style}
        aria-haspopup="listbox" aria-expanded={open} aria-label={ariaLabel} onClick={() => (open ? setOpen(false) : openIt())} onKeyDown={key}>
        <span className="dd-val">{cur ? cur.label : <span className="faint">{placeholder}</span>}</span>
        <ChevronDown size={16} className="dd-chev" />
      </button>
      {open && pos && createPortal(
        <div ref={panel} className={`dd-panel ${pos.up ? 'up' : ''}`} style={{ left: pos.left, top: pos.top, width: pos.width }} onKeyDown={key}>
          {canSearch && (
            <label className="dd-search"><Search size={15} />
              <input autoFocus placeholder="Search…" value={q} onChange={(e) => { setQ(e.target.value); setHi(0); }} />
            </label>
          )}
          <div className="dd-list" role="listbox" ref={list}>
            {shown.map((o, i) => {
              const sel = cur && o.value === cur.value;
              return (
                <div key={o.value} role="option" aria-selected={sel} className={`dd-opt ${sel ? 'sel' : ''} ${i === hi ? 'hi' : ''}`}
                  onMouseEnter={() => setHi(i)} onMouseDown={(e) => e.preventDefault()} onClick={() => pick(o)}>
                  <span className="dd-txt">{o.label}{o.sub && <small>{o.sub}</small>}</span>
                  {sel && <Check size={15} strokeWidth={2.4} />}
                </div>
              );
            })}
            {!shown.length && <div className="dd-empty">No matches</div>}
          </div>
        </div>, document.body)}
    </>
  );
}
