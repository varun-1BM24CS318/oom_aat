import { useEffect, useRef, useState } from 'react';

const fine = () => typeof window !== 'undefined' && matchMedia('(pointer: fine)').matches;
export const reducedMotion = () => typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ------------------------------------------------------------------
   Cursor + pointer effects, all driven from one document listener:
   - dot + lagging ring that morphs: hover / label pill / certificate stamp
   - spotlight vars (--mx/--my) on cards and buttons
   - 3D tilt on [data-tilt] (sets --rx/--ry/--gx/--gy)
   - magnetic pull on [data-magnetic]
------------------------------------------------------------------- */
export function PointerFX() {
  useEffect(() => {
    if (!fine()) return undefined;
    let tiltEl = null, magEl = null;
    const resetTilt = () => {
      if (!tiltEl) return;
      tiltEl.style.setProperty('--rx', '0deg'); tiltEl.style.setProperty('--ry', '0deg');
      tiltEl.classList.remove('tilting'); tiltEl = null;
    };
    const resetMag = () => {
      if (!magEl) return;
      magEl.style.translate = '0px 0px';
      magEl.style.setProperty('--tx', '0px'); magEl.style.setProperty('--ty', '0px');
      magEl.classList.remove('following'); magEl = null;
    };
    let ev = null, q = 0;
    const apply = () => {
      q = 0;
      const e = ev;
      const t = e.target instanceof Element ? e.target : null;
      if (!t) return;
      const sp = t.closest('.card, .posting, .btn, .app-item, .bento > *');
      if (sp) {
        const r = sp.getBoundingClientRect();
        sp.style.setProperty('--mx', `${e.clientX - r.left}px`);
        sp.style.setProperty('--my', `${e.clientY - r.top}px`);
      }
      const tl = t.closest('[data-tilt]');
      if (tl !== tiltEl) resetTilt();
      if (tl) {
        tiltEl = tl; tl.classList.add('tilting');
        const r = tl.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        const max = +tl.dataset.tilt || 10;
        tl.style.setProperty('--rx', `${(0.5 - py) * max}deg`);
        tl.style.setProperty('--ry', `${(px - 0.5) * max}deg`);
        tl.style.setProperty('--gx', `${px * 100}%`);
        tl.style.setProperty('--gy', `${py * 100}%`);
      }
      // Magnetic buttons: the body leans toward the pointer, the label/icon follow it further
      const mg = t.closest('[data-magnetic], .btn, .icon-btn');
      if (mg !== magEl) resetMag();
      if (mg) {
        magEl = mg; mg.classList.add('following');
        const r = mg.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
        const k = mg.hasAttribute('data-magnetic') ? 1 : 0.7;
        mg.style.translate = `${dx * 0.28 * k}px ${dy * 0.38 * k}px`;
        const lim = (v, m) => Math.max(-m, Math.min(m, v));
        mg.style.setProperty('--tx', `${lim(dx * 0.22, r.width * 0.2)}px`);
        mg.style.setProperty('--ty', `${lim(dy * 0.3, r.height * 0.22)}px`);
      }
    };
    const move = (e) => { ev = e; if (!q) q = requestAnimationFrame(apply); };
    const leave = () => { resetTilt(); resetMag(); };
    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('mouseleave', leave);
    return () => {
      cancelAnimationFrame(q);
      window.removeEventListener('pointermove', move);
      document.removeEventListener('mouseleave', leave);
    };
  }, []);
  return null;
}

/* Ambient background: drifting aurora blobs + film grain */
export function Aurora({ calm }) {
  return (
    <div className={`aurora ${calm ? 'calm' : ''}`} aria-hidden="true">
      <i className="a1" /><i className="a2" /><i className="a3" /><i className="a4" />
      <div className="grain" />
    </div>
  );
}

/* Scroll reveal for .reveal elements under the page */
export function useReveal(dep) {
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add('in')), { threshold: 0.12 });
    document.querySelectorAll('.reveal:not(.in)').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [dep]);
}

/* Count up when visible */
export function CountUp({ to, dur = 1600, fmt = (v) => Math.round(v).toLocaleString('en-IN'), suffix = '' }) {
  const ref = useRef(null);
  const [v, setV] = useState(0);
  useEffect(() => {
    if (reducedMotion()) { setV(to); return; }
    let raf;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / dur);
        setV(to * (1 - Math.pow(1 - p, 4)));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(ref.current);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to, dur]);
  return <span ref={ref} className="tnum">{fmt(v)}{suffix}</span>;
}

/* Generative mandala — rotational petals, unique per seed */
export function Mandala({ seed = 1, size = 140, hue = 'var(--accent)', hue2 = 'var(--gold)', spin }) {
  const rnd = (k) => { const x = Math.sin(seed * 999 + k * 77.7) * 10000; return x - Math.floor(x); };
  const petals = 6 + Math.floor(rnd(1) * 8);
  const layers = [0, 1, 2, 3];
  return (
    <svg viewBox="-50 -50 100 100" width={size} height={size} className={spin ? 'mandala spin' : 'mandala'} aria-hidden="true">
      {layers.map((l) => {
        const r = 42 - l * 9.5, w = 4 + rnd(l + 3) * 9, n = petals * (l % 2 ? 2 : 1);
        return (
          <g key={l} opacity={0.95 - l * 0.12}>
            {Array.from({ length: n }, (_, i) => (
              <path key={i} transform={`rotate(${(360 / n) * i + l * 11})`}
                d={`M0,${-r * 0.35} C${w},${-r * 0.6} ${w * 0.6},${-r} 0,${-r} C${-w * 0.6},${-r} ${-w},${-r * 0.6} 0,${-r * 0.35}Z`}
                fill="none" stroke={l % 2 ? hue2 : hue} strokeWidth={0.7} />
            ))}
          </g>
        );
      })}
      <circle r="4" fill={hue2} opacity=".9" />
      <circle r="8" fill="none" stroke={hue} strokeWidth=".6" />
    </svg>
  );
}
