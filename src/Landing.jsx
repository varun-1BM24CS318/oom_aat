import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { GraduationCap, BriefcaseBusiness, Landmark, HandHeart, Building2, ArrowUpRight, Check, QrCode } from 'lucide-react';
import { go } from './store';
import { CERTIFICATES } from './data';
import { CertificateView } from './pages/Verify';
import { reducedMotion } from './fx';

export const ROLES = [
  { key: 'student', name: 'Student', desc: 'Build a verified skill profile, take assessments and apply to matched roles.', icon: GraduationCap },
  { key: 'recruiter', name: 'Recruiter', desc: 'Post moderated roles and see candidates ranked by weighted skill fit.', icon: BriefcaseBusiness },
  { key: 'tpo', name: 'College TPO', desc: 'Verify enrolments, approve applications and watch placement health.', icon: Building2 },
  { key: 'mentor', name: 'Mentor', desc: 'Sign off logbooks, endorse skills and issue the final evaluation.', icon: HandHeart },
  { key: 'ministry', name: 'Ministry', desc: 'Verify organizations, moderate postings and read the national picture.', icon: Landmark },
];

const STEPS = [
  { t: 'Build a skill profile', d: 'Declare skills, take short proctored assessments and collect endorsements from faculty.' },
  { t: 'Get ranked for roles', d: 'Every posting scores you on skill fit, academics, location and availability. No guesswork.' },
  { t: 'Log the internship', d: 'Record daily work in a digital logbook. Your mentor reviews and signs each entry.' },
  { t: 'Receive a signed certificate', d: 'Completion issues a certificate with a QR code that anyone can check in seconds.' },
];

/* A fine-line mandala whose petals draw themselves once on load: the page's one orchestrated moment */
function HeroMandala() {
  const rnd = (k) => { const x = Math.sin(7 * 999 + k * 77.7) * 10000; return x - Math.floor(x); };
  const rings = [
    { r: 48, n: 24, w: 3.2 }, { r: 40, n: 12, w: 7 }, { r: 31, n: 24, w: 3.6 },
    { r: 23, n: 12, w: 6 }, { r: 15, n: 8, w: 5 },
  ];
  return (
    <svg className="lp-mandala" viewBox="-50 -50 100 100" aria-hidden="true">
      <circle r="49.4" className="lp-m-ring" pathLength="1" />
      <circle r="9" className="lp-m-ring" pathLength="1" style={{ '--d': '1.6s' }} />
      {rings.map((g, l) => (
        <g key={l} className={l % 2 ? 'gold' : ''} style={{ '--d': `${0.25 + l * 0.22}s` }}>
          {Array.from({ length: g.n }, (_, i) => {
            const w = g.w + rnd(l) * 1.5, r = g.r;
            return (
              <path key={i} pathLength="1" transform={`rotate(${(360 / g.n) * i + l * 7.5})`}
                d={`M0,${-r * 0.42} C${w},${-r * 0.62} ${w * 0.62},${-r} 0,${-r} C${-w * 0.62},${-r} ${-w},${-r * 0.62} 0,${-r * 0.42}Z`} />
            );
          })}
        </g>
      ))}
      <circle r="2.4" className="lp-m-dot" />
    </svg>
  );
}

function MatchDemo() {
  const [s, setS] = useState({ skill: 82, acad: 74, loc: 100, avail: 90 });
  const score = Math.round(0.6 * s.skill + 0.15 * s.acad + 0.15 * s.loc + 0.1 * s.avail);
  const ok = s.skill >= 60;
  const row = (k, label, w) => (
    <label className="md-row" key={k}>
      <span>{label}<em>{w}</em></span>
      <input type="range" min="0" max="100" value={s[k]} onChange={(e) => setS({ ...s, [k]: +e.target.value })} />
      <b className="tnum">{s[k]}</b>
    </label>
  );
  return (
    <div className="lp-demo">
      <div className="lp-score">
        <b className={`serif tnum ${ok ? '' : 'off'}`}>{ok ? score : '—'}</b>
        <span>{ok ? 'Match score for this posting' : 'Below the 60-point skill minimum, so this candidate is not ranked'}</span>
      </div>
      <div className="lp-sliders">
        {row('skill', 'Skill fit', '× 0.60')}{row('acad', 'Academics', '× 0.15')}
        {row('loc', 'Location', '× 0.15')}{row('avail', 'Availability', '× 0.10')}
      </div>
    </div>
  );
}

export default function Landing() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (reducedMotion()) return undefined;
    const lenis = new Lenis({ duration: 1.1, easing: (t) => 1 - Math.pow(1 - t, 4), smoothWheel: true });
    let id;
    const raf = (t) => { lenis.raf(t); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    window.__lenis = lenis;
    return () => { cancelAnimationFrame(id); lenis.destroy(); delete window.__lenis; };
  }, []);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  const to = (id) => (e) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (window.__lenis) window.__lenis.scrollTo(el, { offset: -72 }); else el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="lp">
      <header className={`lp-nav ${scrolled ? 'solid' : ''}`}>
        <a className="lp-brand" href="#/">
          <svg viewBox="-12 -12 24 24" width="22" height="22" aria-hidden="true">
            {Array.from({ length: 8 }, (_, i) => <ellipse key={i} rx="2.6" ry="7" cy="-4" transform={`rotate(${i * 45})`} />)}
          </svg>
          AyushSetu
        </a>
        <nav className="lp-links">
          <a href="#how" onClick={to('how')}>How it works</a>
          <a href="#portals" onClick={to('portals')}>Portals</a>
          <a href="#/verify">Verify a certificate</a>
        </nav>
        <button className="btn btn-ghost btn-sm" onClick={to('portals')}>Sign in</button>
      </header>

      <section className="lp-hero">
        <div className="lp-hero-copy">
          <p className="lp-kicker">A Ministry of Ayush initiative</p>
          <h1>Skills you can prove. Internships that count.</h1>
          <p className="lp-lede">AyushSetu connects Ayush students with verified employers, ranks every match on real skills, and ends every internship with a certificate anyone can check.</p>
          <div className="lp-cta">
            <button className="btn btn-primary btn-lg" onClick={() => go('app/student/dashboard')}>Open the student portal</button>
            <button className="btn btn-ghost btn-lg" onClick={() => go('app/recruiter/dashboard')}>Post an internship</button>
          </div>
        </div>
        <div className="lp-hero-art"><HeroMandala /></div>
        <p className="lp-disc">For graduates of Ayurveda, Yoga &amp; Naturopathy, Unani, Siddha, Sowa-Rigpa and Homoeopathy.</p>
      </section>

      <section className="lp-sec" id="how">
        <h2 className="lp-h2">How a student gets from classroom to career</h2>
        <ol className="lp-steps">
          {STEPS.map((s, i) => (
            <li key={s.t}><span className="lp-step-n serif">{i + 1}</span><h3>{s.t}</h3><p>{s.d}</p></li>
          ))}
        </ol>
      </section>

      <section className="lp-sec lp-split">
        <div>
          <h2 className="lp-h2">Ranked on what you can do, not who you know</h2>
          <p className="lp-body">Every student is scored against every posting with one public formula. Skill fit carries most of the weight, and anyone below the skill minimum is left out of the ranking. Move the sliders to see it work.</p>
        </div>
        <MatchDemo />
      </section>

      <section className="lp-sec" id="portals">
        <h2 className="lp-h2">Choose your portal</h2>
        <ul className="lp-portals">
          {ROLES.map((r) => {
            const I = r.icon;
            return (
              <li key={r.key}>
                <button onClick={() => go(`app/${r.key}/dashboard`)}>
                  <I size={22} strokeWidth={1.4} />
                  <span className="lp-p-name serif">{r.name}</span>
                  <span className="lp-p-desc">{r.desc}</span>
                  <span className="lp-p-go">Open <ArrowUpRight size={16} /></span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="lp-sec lp-split lp-verify">
        <div>
          <h2 className="lp-h2">A certificate an employer can check in seconds</h2>
          <p className="lp-body">Each certificate is digitally signed, pushed to DigiLocker and carries a QR code that resolves to the national registry. A forged copy fails the check.</p>
          <ul className="lp-ticks">
            <li><Check size={16} /> Signed by the mentor and the host organization</li>
            <li><Check size={16} /> Verifiable without an account</li>
          </ul>
          <div className="lp-cta">
            <button className="btn btn-primary btn-lg" onClick={() => go('verify')}><QrCode size={18} /> Verify a certificate</button>
          </div>
        </div>
        <div className="holo-wrap">
          <div className="holo" data-tilt="6">
            <CertificateView id="AYS-26-7F3K9Q" c={CERTIFICATES['AYS-26-7F3K9Q']} />
            <span className="holo-glare" />
          </div>
        </div>
      </section>

      <footer className="lp-foot">
        <div className="lp-foot-cta">
          <h2 className="lp-h2">See it working with sample data.</h2>
          <button className="btn btn-primary btn-lg" onClick={() => go('app/student/dashboard')}>Open the demo</button>
        </div>
        <div className="lp-foot-bot">
          <span>© 2026 AyushSetu. Concept prototype for SIH26044, Ministry of Ayush, Government of India.</span>
          <span>GIGW 3.0, WCAG 2.1 AA and DPDP Act 2023 aligned</span>
        </div>
      </footer>
    </div>
  );
}
