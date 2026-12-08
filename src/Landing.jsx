import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import {
  ArrowUpRight, ArrowRight, Leaf, Sparkles, GraduationCap, BriefcaseBusiness, Landmark,
  HandHeart, ShieldCheck, ScanLine, QrCode, Fingerprint, Route, BookOpenText, Layers3, Orbit, MousePointer2,
  BadgeCheck, Gem, Building2, Award, CalendarDays, Stethoscope, FlaskConical, Brain, Check, Zap, Hand,
} from 'lucide-react';
import { go } from './store';
import { QR } from './ui';
import { CERTIFICATES } from './data';
import { CertificateView } from './pages/Verify';
import { CountUp, Mandala, reducedMotion, useReveal } from './fx';

export const ROLES = [
  { key: 'student', name: 'Student', desc: 'Build a verified skill profile, take assessments and apply to matched roles.', icon: GraduationCap, pts: ['Skill profile & assessments', 'Ranked opportunities', 'Digital logbook'] },
  { key: 'recruiter', name: 'Recruiter', desc: 'Post moderated roles and get candidates ranked by weighted skill fit.', icon: BriefcaseBusiness, pts: ['Skill-based postings', 'Ranked candidates', 'Interviews & offers'] },
  { key: 'tpo', name: 'College TPO', desc: 'Verify enrolments, approve applications, watch placement health.', icon: Building2, pts: ['Enrolment verification', 'Application approvals', 'Batch analytics'] },
  { key: 'mentor', name: 'Mentor', desc: 'Sign off logbooks, endorse skills and issue the final evaluation.', icon: HandHeart, pts: ['Logbook review', 'Skill endorsements', 'Signed certificates'] },
  { key: 'ministry', name: 'Ministry', desc: 'Verify organizations, moderate postings and read the national pulse.', icon: Landmark, pts: ['Org verification', 'Posting moderation', 'Skill-gap heatmap'] },
];

const DISC = ['Ayurveda', 'Yoga & Naturopathy', 'Unani', 'Siddha', 'Sowa-Rigpa', 'Homoeopathy'];
const SECTORS = ['Wellness tourism', 'Ayush pharma', 'Nutraceuticals', 'Integrative hospitals', 'Research councils'];
const TONES = { mint: ['#6FD6A0', '#F4B942'], gold: ['#F4B942', '#F49AC1'], rose: ['#F49AC1', '#9DB7FF'], sky: ['#9DB7FF', '#6FD6A0'] };

/* ---------------- Cards that ride the spiral ---------------- */
const SPIRAL = [
  { t: 'disc', name: 'Ayurveda', sub: 'BAMS', seed: 3, tone: 'mint' },
  { t: 'job', role: 'Clinical Research Intern', org: 'National Ayush Research Lab', city: 'Pune', pay: '₹18,000/mo', kind: 'Internship' },
  { t: 'match', v: 91, role: 'Panchakarma Therapy Intern', org: 'Sahyadri Ayurveda Hospital' },
  { t: 'cert' },
  { t: 'offer', org: 'Sahyadri Ayurveda Hospital', role: 'Therapy Intern', pay: '₹15,000/mo' },
  { t: 'student', name: 'Aarav Menon', sub: 'BAMS · Final year', ini: 'AM', v: 86 },
  { t: 'interview', when: 'Dec 12 · 11:00 AM', role: 'Junior Research Fellow', mode: 'Video interview' },
  { t: 'disc', name: 'Yoga & Naturopathy', sub: 'BNYS', seed: 9, tone: 'gold' },
  { t: 'org', name: 'National Ayush Research Lab', sub: 'GST · CIN · Licence ✓' },
  { t: 'skill', name: 'Clinical documentation', v: 72, bars: [40, 52, 58, 66, 72] },
  { t: 'pipeline', role: 'Pharmacovigilance Associate', at: 3 },
  { t: 'qr' },
  { t: 'stat', v: '1.24L', l: 'students with skill profiles' },
  { t: 'logbook', h: 312, mentor: 'Dr. Radhika Varma' },
  { t: 'job', role: 'Wellness Centre Associate', org: 'Kerala Wellness Retreats', city: 'Kochi', pay: '₹22,000/mo', kind: 'Full-time' },
  { t: 'student', name: 'Diya Sharma', sub: 'BAMS · Intern', ini: 'DS', v: 82 },
  { t: 'match', v: 84, role: 'Quality Control Trainee', org: 'Dhanvantari Pharma' },
  { t: 'disc', name: 'Unani', sub: 'BUMS', seed: 14, tone: 'rose' },
  { t: 'stat', v: '2,341', l: 'verified employers' },
  { t: 'disc', name: 'Siddha', sub: 'BSMS', seed: 21, tone: 'sky' },
  { t: 'skill', name: 'Patient counselling', v: 81, bars: [55, 62, 70, 76, 81] },
  { t: 'disc', name: 'Homoeopathy', sub: 'BHMS', seed: 33, tone: 'mint' },
  { t: 'job', role: 'Research Assistant', org: 'CCRAS Regional Institute', city: 'Bengaluru', pay: '₹20,000/mo', kind: 'Internship' },
  { t: 'disc', name: 'Sowa-Rigpa', sub: 'Allied graduates', seed: 41, tone: 'gold' },
];

function SpiralCard({ c }) {
  switch (c.t) {
    case 'disc': {
      const [a, b] = TONES[c.tone];
      return (<>
        <div className="sc-art"><Mandala seed={c.seed} size={140} hue={a} hue2={b} /></div>
        <div className="sc-foot"><b className="serif">{c.name}</b><span>{c.sub === 'Allied graduates' ? c.sub : c.sub + ' graduates'}</span></div>
      </>);
    }
    case 'job': return (<>
      <div className="sc-top"><span className="sc-eyebrow"><BriefcaseBusiness size={12} /> {c.kind}</span><span className="sc-pill">Verified</span></div>
      <div className="sc-logo serif">{c.org.split(' ').map((w) => w[0]).slice(0, 2).join('')}</div>
      <div className="sc-foot"><b>{c.role}</b><span>{c.org}</span><span className="sc-meta">{c.city} · {c.pay}</span></div>
    </>);
    case 'offer': return (<>
      <div className="sc-top"><span className="sc-eyebrow"><Gem size={12} /> Offer letter</span></div>
      <div className="sc-herb gold"><Award size={60} strokeWidth={1} /></div>
      <div className="sc-foot"><b>{c.role} · {c.pay}</b><span>{c.org}</span><span className="sc-accept">Accept offer</span></div>
    </>);
    case 'interview': return (<>
      <div className="sc-top"><span className="sc-eyebrow"><CalendarDays size={12} /> Interview</span><span className="sc-pill">Scheduled</span></div>
      <div className="sc-big serif" style={{ fontSize: 44, lineHeight: 1.05 }}>{c.when.split(' · ')[0]}<br /><small>{c.when.split(' · ')[1]}</small></div>
      <div className="sc-foot"><b>{c.role}</b><span>{c.mode}</span></div>
    </>);
    case 'pipeline': return (<>
      <div className="sc-top"><span className="sc-eyebrow"><Route size={12} /> Application</span></div>
      <div className="sc-pipe">{['Submitted', 'Skill verified', 'Shortlisted', 'Interview', 'Offer'].map((x, i) => (
        <span key={x} className={i < c.at ? 'done' : i === c.at ? 'cur' : ''}><i />{x}</span>))}</div>
      <div className="sc-foot"><b>{c.role}</b></div>
    </>);
    case 'logbook': return (<>
      <div className="sc-top"><span className="sc-eyebrow"><BookOpenText size={12} /> Logbook</span><span className="sc-pill">Signed</span></div>
      <div className="sc-big serif">{c.h}<small>h</small></div>
      <div className="sc-foot"><b>Verified internship hours</b><span>Approved by {c.mentor}</span></div>
    </>);
    case 'portal': { const I = c.icon; return (<>
      <div className="sc-herb"><I size={60} strokeWidth={1} /></div>
      <div className="sc-foot"><b className="serif">{c.name}</b><span>{c.sub}</span></div>
    </>); }
    case 'match': return (<>
      <div className="sc-top"><span className="sc-eyebrow"><Sparkles size={12} /> Top match</span><span className="sc-pill">Eligible</span></div>
      <div className="sc-big serif">{c.v}<small>%</small></div>
      <div className="sc-bar"><i style={{ width: c.v + '%' }} /></div>
      <div className="sc-foot"><b>{c.role}</b><span>{c.org}</span></div>
    </>);
    case 'cert': return (<>
      <div className="sc-cert">
        <span className="sc-eyebrow dark">Certificate</span>
        <div className="serif" style={{ fontSize: 22, lineHeight: 1.05, margin: '10px 0 6px' }}>Internship completed</div>
        <div style={{ fontSize: 11, opacity: .7 }}>AYS-26-7F3K9Q</div>
        <div className="sc-seal"><BadgeCheck size={26} strokeWidth={1.4} /></div>
      </div>
    </>);
    case 'herb': { const I = c.icon; return (<>
      <div className="sc-herb"><I size={64} strokeWidth={1} /></div>
      <div className="sc-foot"><b className="serif">{c.name}</b><span><i>{c.latin}</i></span></div>
    </>); }
    case 'student': return (<>
      <div className="sc-top"><span className="sc-eyebrow"><Fingerprint size={12} /> e-KYC</span><span className="sc-pill">Verified</span></div>
      <div className="sc-avatar serif">{c.ini}</div>
      <div className="sc-foot"><b>{c.name}</b><span>{c.sub} · score {c.v}</span></div>
    </>);
    case 'org': return (<>
      <div className="sc-herb"><Building2 size={56} strokeWidth={1} /></div>
      <div className="sc-foot"><b>{c.name}</b><span><ShieldCheck size={12} style={{ verticalAlign: -2 }} /> {c.sub}</span></div>
    </>);
    case 'skill': return (<>
      <div className="sc-top"><span className="sc-eyebrow"><Zap size={12} /> Skill</span></div>
      <div className="sc-spark">{c.bars.map((v, i) => <i key={i} style={{ height: v + '%' }} />)}</div>
      <div className="sc-foot"><b>{c.name}</b><span>Assessed · {c.v}/100</span></div>
    </>);
    case 'qr': return (<>
      <div className="sc-qr"><QR id="AYS-26-2M8XQ1" size={120} /><span className="scanline" /></div>
      <div className="sc-foot"><b>Scan to verify</b><span>AYS-26-2M8XQ1</span></div>
    </>);
    case 'stat': return (<>
      <div className="sc-eyebrow"><Orbit size={12} /> Live</div>
      <div className="sc-big serif" style={{ marginTop: 'auto' }}>{c.v}</div>
      <div className="sc-foot" style={{ marginTop: 6 }}><span>{c.l}</span></div>
    </>);
    default: return null;
  }
}

function SpiralHero() {
  const sec = useRef(null), stage = useRef(null), title = useRef(null), hint = useRef(null), prog = useRef(null);
  const cards = useRef([]);
  const hover = useRef(-1);

  useEffect(() => {
    const N = SPIRAL.length, reduce = reducedMotion();
    let raf, last = performance.now(), rot = 0, vel = 0, drag = null, mxT = 0, myT = 0, mx = 0, my = 0, pr = 0, scaleH = [];
    const onMove = (e) => {
      mxT = e.clientX / innerWidth - 0.5; myT = e.clientY / innerHeight - 0.5;
      if (drag) { const dx = e.clientX - drag; drag = e.clientX; vel = dx * 0.0035; rot += dx * 0.006; }
    };
    const onDown = (e) => { if (e.target.closest('button, a')) return; drag = e.clientX; stage.current.classList.add('dragging'); };
    const onUp = () => { drag = null; stage.current?.classList.remove('dragging'); };
    window.addEventListener('pointermove', onMove, { passive: true });
    stage.current.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);

    const frame = (now) => {
      const dt = Math.min(50, now - last); last = now;
      const r = sec.current.getBoundingClientRect();
      const W = innerWidth, H = innerHeight;
      if (r.bottom < -50 || r.top > H) { raf = requestAnimationFrame(frame); return; }
      const total = Math.max(1, r.height - H);
      const p = Math.min(1, Math.max(0, -r.top / total));
      pr += (p - pr) * 0.35;
      if (!drag) { vel *= 0.94; rot += vel; if (!reduce) rot += dt * 0.00011; }
      mx += (mxT - mx) * 0.05; my += (myT - my) * 0.05;

      const mobile = W < 760;
      const exitK = Math.max(0, pr - 0.78) / 0.22;
      const R = (mobile ? W * 0.42 : Math.min(600, W * 0.36)) * (1 + exitK * 0.9);
      const gap = mobile ? 58 : Math.min(86, H * 0.095);
      const step = (Math.PI * 2) / 7;
      const spin = rot + pr * Math.PI * 2.4 + mx * 0.6;
      const center = (N - 1) * (0.22 + pr * 0.56);
      const P = 1900;
      const tiltY = 0.16 + my * 0.12;

      for (let i = 0; i < N; i++) {
        const el = cards.current[i];
        if (!el) continue;
        const a = i * step + spin;
        const x = Math.sin(a) * R, z = Math.cos(a) * R;
        const y = (i - center) * gap + z * tiltY;
        const s = P / (P - z);
        const face = Math.cos(a) >= 0 ? a : a + Math.PI;
        scaleH[i] = (scaleH[i] || 1) + ((hover.current === i ? 1.12 : 1) - (scaleH[i] || 1)) * 0.15;
        const vy = Math.abs(y * s) / (H * 0.52);
        const fadeY = Math.max(0, Math.min(1, 1 - (vy - 0.72) / 0.28));
        const depth = (z + R) / (2 * R);
        el.style.transform = `translate3d(${x * s}px, ${y * s}px, 0) translate(-50%, -50%) scale(${s * scaleH[i]}) perspective(900px) rotateY(${face}rad)`;
        el.style.opacity = (fadeY * (0.1 + 0.9 * depth * depth) * (1 - exitK * 0.8)).toFixed(3);
        el.style.zIndex = Math.round(z + R) + (hover.current === i ? 2000 : 0);
        el.style.pointerEvents = fadeY > 0.3 ? 'auto' : 'none';
              }
      if (title.current) {
        title.current.style.zIndex = 5000;
        title.current.style.opacity = String(Math.max(0, 1 - Math.max(0, pr - 0.7) * 4));
        title.current.style.transform = `translate3d(${mx * -18}px, ${my * -12 - pr * 60}px, 0)`;
      }
      if (hint.current) hint.current.style.opacity = String(Math.max(0, 1 - pr * 6));
      if (prog.current) prog.current.style.setProperty('--p', pr.toFixed(4));
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
  }, []);

  const open = (c) => {
    if (c.t === 'cert' || c.t === 'qr') go('verify/' + (c.t === 'cert' ? 'AYS-26-7F3K9Q' : 'AYS-26-2M8XQ1'));
    else if (c.t === 'org') go('app/ministry/organizations');
    else if (c.t === 'match' || c.t === 'skill') go('app/student/opportunities');
    else if (c.t === 'student') go('app/student/dashboard');
    else if (c.t === 'stat') go('app/ministry/dashboard');
    else if (c.t === 'job') go('app/student/opportunities');
    else if (c.t === 'logbook') go('app/student/logbook');
    else if (c.t === 'disc') go('app/student/opportunities');
    else go('app/student/applications');
  };

  return (
    <section className="spiral-sec" ref={sec}>
      <div className="spiral-stage" ref={stage} data-cursor="Drag">
        <div className="spiral-core">
          {SPIRAL.map((c, i) => (
            <button key={i} ref={(el) => (cards.current[i] = el)} className={`sp-card t-${c.t}`}
              data-cursor={c.t === 'cert' ? 'stamp' : 'Open'}
              onPointerEnter={() => (hover.current = i)} onPointerLeave={() => (hover.current = -1)}
              onClick={() => open(c)} aria-label={c.name || c.role || c.t}>
              <SpiralCard c={c} />
            </button>
          ))}
          <div className="spiral-title" ref={title}>
            <span className="hero-chip"><span className="pulse" /> SIH26044 · Ministry of Ayush</span>
            <h1>Where Ayush talent<br />meets <em>verified</em> opportunity.</h1>
            <p>Students show verified skills. Recruiters find the right people. Every internship is tracked from application to a signed certificate.</p>
            <div className="hero-cta">
              <button className="btn btn-primary btn-lg" data-magnetic onClick={() => go('app/student/dashboard')}>Enter as student <ArrowUpRight size={18} /></button>
              <button className="btn btn-ghost btn-lg" data-magnetic onClick={() => go('app/recruiter/dashboard')}>I'm hiring</button>
            </div>
          </div>
        </div>
        <div className="spiral-hint" ref={hint}><MousePointer2 size={14} /> Scroll to travel the spiral · drag to spin</div>
        <div className="spiral-prog" ref={prog}><i /></div>
      </div>
    </section>
  );
}

/* ---------------- Marquee ---------------- */
function Marquee() {
  const a = [...DISC, ...DISC], b = [...SECTORS, ...SECTORS];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="mq-track">
        {a.map((d, i) => <span key={i} className={i % 2 ? 'outline' : ''}>{d}<Sparkles size={34} strokeWidth={1.2} /></span>)}
      </div>
      <div className="mq-track rev">
        {b.map((d, i) => <span key={i} className={i % 2 ? '' : 'outline'}>{d}<Leaf size={34} strokeWidth={1.2} /></span>)}
      </div>
    </div>
  );
}

/* ---------------- Scroll-lit manifesto ---------------- */
const MANIFESTO = 'Every year thousands of Ayush graduates hunt for internships on notice boards and WhatsApp forwards. Their real skills stay invisible. AyushSetu turns those skills into a verified profile, and that profile into a career.';
function Manifesto() {
  const ref = useRef(null);
  const [lit, setLit] = useState(0);
  const words = MANIFESTO.split(' ');
  useEffect(() => {
    const on = () => {
      const r = ref.current.getBoundingClientRect();
      const p = (innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.25);
      setLit(Math.round(Math.max(0, Math.min(1, p)) * words.length));
    };
    let q = 0;
    const sched = () => { if (!q) q = requestAnimationFrame(() => { q = 0; on(); }); };
    on();
    window.addEventListener('scroll', sched, { passive: true });
    return () => { window.removeEventListener('scroll', sched); cancelAnimationFrame(q); };
  }, [words.length]);
  const hi = new Set(['verified', 'profile,', 'career.', 'invisible.']);
  return (
    <section className="manifesto" ref={ref}>
      <span className="eyebrow-l"><Hand size={14} /> Why this exists</span>
      <p>{words.map((w, i) => <span key={i} className={`${i < lit ? 'lit' : ''} ${hi.has(w) ? 'hl' : ''}`}>{w} </span>)}</p>
    </section>
  );
}

/* ---------------- Bento ---------------- */
function MatchDemo() {
  const [s, setS] = useState({ skill: 82, acad: 74, loc: 100, avail: 90 });
  const score = Math.round(0.6 * s.skill + 0.15 * s.acad + 0.15 * s.loc + 0.1 * s.avail);
  const C = 2 * Math.PI * 64;
  const row = (k, label, w) => (
    <label className="md-row" key={k}>
      <span>{label} <em>×{w}</em></span>
      <input type="range" min="0" max="100" value={s[k]} onChange={(e) => setS({ ...s, [k]: +e.target.value })} aria-label={label} />
      <b className="tnum">{s[k]}</b>
    </label>
  );
  return (
    <div className="md">
      <div className="md-ring">
        <svg viewBox="0 0 150 150" width="170" height="170">
          <defs><linearGradient id="mdg" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#6FD6A0" /><stop offset="1" stopColor="#F4B942" /></linearGradient></defs>
          <circle cx="75" cy="75" r="64" stroke="rgba(255,255,255,.07)" strokeWidth="10" fill="none" />
          <circle cx="75" cy="75" r="64" stroke="url(#mdg)" strokeWidth="10" fill="none" strokeLinecap="round"
            strokeDasharray={C} strokeDashoffset={C - (score / 100) * C} transform="rotate(-90 75 75)" style={{ transition: 'stroke-dashoffset .5s var(--ease)' }} />
        </svg>
        <div className="md-v"><b className="serif tnum">{score}</b><span>match score</span></div>
      </div>
      <div className="md-sl">
        {row('skill', 'Skill fit', '0.60')}{row('acad', 'Academics', '0.15')}{row('loc', 'Location', '0.15')}{row('avail', 'Availability', '0.10')}
        <div className={`md-verdict ${s.skill < 60 ? 'bad' : ''}`}>
          {s.skill < 60 ? <>Below the mandatory skill minimum, so this candidate is excluded</> : <><Check size={14} /> Eligible and ranked by score</>}
        </div>
      </div>
    </div>
  );
}

function Bento() {
  const flow = ['Submitted', 'Skill verified', 'Shortlisted', 'Interview', 'Offered'];
  const [k, setK] = useState(0);
  useEffect(() => { const t = setInterval(() => setK((v) => (v + 1) % (flow.length + 1)), 1100); return () => clearInterval(t); }, []);
  return (
    <section className="lsec" id="features">
      <div className="lsec-h reveal">
        <span className="eyebrow-l"><Layers3 size={14} /> The platform</span>
        <h2>Everything between a classroom<br />and a <em>career</em>, in one place.</h2>
      </div>
      <div className="bento">
        <div className="b-match reveal">
          <div className="b-head"><span className="b-ico"><Orbit size={20} /></span><div><h3>Weighted skill matching</h3><p>Move the sliders. This is the formula that ranks every student against every posting.</p></div></div>
          <MatchDemo />
        </div>
        <div className="b-tax reveal">
          <div className="b-head"><span className="b-ico gold"><Layers3 size={20} /></span><div><h3>A skill profile, not just marks</h3><p>Every student's skills are scored, assessed and endorsed, so employers see what they can actually do.</p></div></div>
          <div className="tree">
            <span className="n0">Aarav's profile</span>
            <span className="n1">Clinical</span><span className="n1">Research</span>
            <span className="n2">Documentation 72</span><span className="n2">Counselling 81</span><span className="n2">Data analysis 64</span>
          </div>
        </div>
        <div className="b-org reveal">
          <div className="b-head"><span className="b-ico rose"><ShieldCheck size={20} /></span><div><h3>Only verified organizations</h3><p>GST, CIN and licence checks before anyone can post.</p></div></div>
          <div className="scanbox"><Building2 size={44} strokeWidth={1} /><span className="scan" />
            <div className="scan-tags"><span>GST ✓</span><span>CIN ✓</span><span>Licence ✓</span></div></div>
        </div>
        <div className="b-track reveal">
          <div className="b-head"><span className="b-ico sky"><Route size={20} /></span><div><h3>Transparent tracking</h3><p>Every application, every state, every notification.</p></div></div>
          <div className="mini-flow">
            {flow.map((f, i) => <div key={f} className={`mf ${i < k ? 'done' : ''} ${i === k ? 'cur' : ''}`}><i>{i < k ? <Check size={11} strokeWidth={3} /> : null}</i><span>{f}</span></div>)}
          </div>
        </div>
        <div className="b-log reveal">
          <div className="b-head"><span className="b-ico"><BookOpenText size={20} /></span><div><h3>Digital logbooks</h3><p>Daily entries, signed off by mentors.</p></div></div>
          <div className="logstack">
            <div><Stethoscope size={14} /> OPD case documentation · 6h <em>Approved</em></div>
            <div><FlaskConical size={14} /> Patient counselling session · 5h <em className="w">Pending</em></div>
            <div><Brain size={14} /> Research data entry · 4h <em>Approved</em></div>
          </div>
        </div>
        <div className="b-qr reveal">
          <div className="b-head"><span className="b-ico gold"><QrCode size={20} /></span><div><h3>QR-verifiable certificates</h3><p>Signed, pushed to DigiLocker, checkable by anyone.</p></div></div>
          <div className="qrbox"><QR id="AYS-26-7F3K9Q" size={108} /><span className="scanline" /></div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Expanding portals ---------------- */
function Portals() {
  const [act, setAct] = useState(0);
  return (
    <section className="lsec" id="roles">
      <div className="lsec-h reveal">
        <span className="eyebrow-l"><Gem size={14} /> Five portals</span>
        <h2>One platform. <em>Five</em> points of view.</h2>
      </div>
      <div className="role-row reveal">
        {ROLES.map((r, i) => {
          const I = r.icon;
          return (
            <button key={r.key} className={`role-panel ${act === i ? 'on' : ''}`} data-cursor="Enter"
              onMouseEnter={() => setAct(i)} onFocus={() => setAct(i)} onClick={() => go(`app/${r.key}/dashboard`)}>
              <span className="rp-num">0{i + 1}</span>
              <span className="rp-ico"><I size={30} strokeWidth={1.4} /></span>
              <span className="rp-name serif">{r.name}</span>
              <span className="rp-body">
                <span className="rp-desc">{r.desc}</span>
                <span className="rp-pts">{r.pts.map((p) => <span key={p}><Check size={13} /> {p}</span>)}</span>
                <span className="rp-go">Open portal <ArrowUpRight size={16} /></span>
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

/* ---------------- Stampable certificate ---------------- */
function StampCert() {
  const [stamps, setStamps] = useState([]);
  const stamp = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const s = { id: Date.now(), x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100, rot: Math.random() * 30 - 15 };
    setStamps((v) => [...v.slice(-4), s]);
  };
  return (
    <section className="lsec cert-sec">
      <div className="cert-copy reveal">
        <span className="eyebrow-l"><ScanLine size={14} /> Public verification</span>
        <h2>A certificate you can <em>actually</em> trust.</h2>
        <p>Every certificate is digitally signed and carries a QR code that resolves to the national registry. Employers check it in seconds, and forgeries fail on the spot.</p>
        <p className="try"><MousePointer2 size={14} /> Hover the certificate, then click to stamp it.</p>
        <div className="hero-cta">
          <button className="btn btn-primary btn-lg" data-magnetic onClick={() => go('verify')}><QrCode size={18} /> Verify a certificate</button>
        </div>
      </div>
      <div className="holo-wrap reveal">
        <div className="holo" data-tilt="14" data-cursor="stamp" onClick={stamp}>
          <CertificateView id="AYS-26-7F3K9Q" c={CERTIFICATES['AYS-26-7F3K9Q']} />
          <span className="holo-foil" />
          <span className="holo-glare" />
          {stamps.map((s) => (
            <span key={s.id} className="stamp-mark" style={{ left: s.x + '%', top: s.y + '%', '--r': s.rot + 'deg' }}>
              <span>VERIFIED</span><small>AyushSetu · {new Date().toLocaleDateString('en-IN')}</small>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Intro curtain ---------------- */
function Intro() {
  const [st, setSt] = useState(() => (sessionStorage.getItem('intro') || reducedMotion() ? 'done' : 'run'));
  const [w, setW] = useState(0);
  useEffect(() => {
    if (st !== 'run') return undefined;
    const iv = setInterval(() => setW((v) => v + 1), 230);
    const t1 = setTimeout(() => setSt('out'), 1700);
    const t2 = setTimeout(() => { setSt('done'); sessionStorage.setItem('intro', '1'); }, 2600);
    return () => { clearInterval(iv); clearTimeout(t1); clearTimeout(t2); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  if (st === 'done') return null;
  return (
    <div className={`intro ${st}`}>
      <div className="intro-in">
        <span className="brand-mark intro-mark"><Leaf size={34} /></span>
        <div className="intro-word serif">{DISC[w % DISC.length]}</div>
        <div className="intro-bar"><i /></div>
      </div>
    </div>
  );
}

export default function Landing() {
  const [scrolled, setScrolled] = useState(false);
  useReveal();
  // Buttery smooth scrolling on the landing page only
  useEffect(() => {
    if (reducedMotion()) return undefined;
    const lenis = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4), smoothWheel: true });
    let id;
    const raf = (t) => { lenis.raf(t); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    window.__lenis = lenis;
    return () => { cancelAnimationFrame(id); lenis.destroy(); delete window.__lenis; };
  }, []);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  const to = (id) => (e) => { e.preventDefault(); const el = document.getElementById(id); if (window.__lenis) window.__lenis.scrollTo(el, { offset: -20 }); else el.scrollIntoView({ behavior: 'smooth' }); };

  return (
    <div className="landing">
      <Intro />
      <nav className={`lnav ${scrolled ? 'scrolled' : ''}`}>
        <a className="brand" href="#/"><span className="brand-mark"><Leaf size={17} /></span><span>AyushSetu</span></a>
        <div className="lnav-links">
          <a href="#features" onClick={to('features')}>Platform</a>
          <a href="#roles" onClick={to('roles')}>Portals</a>
          <a href="#/verify">Verify</a>
        </div>
        <button className="btn btn-primary btn-sm" data-magnetic onClick={to('roles')}>Sign in <ArrowRight size={14} /></button>
      </nav>

      <SpiralHero />
      <Marquee />
      <Manifesto />
      <Bento />

      <section className="lsec stats-band reveal">
        {[[124000, 'Students mapped', ''], [2341, 'Verified organizations', ''], [38920, 'Certificates issued', ''], [94, 'Postings moderated in 24h', '%']].map(([v, l, suf]) => (
          <div key={l}><b className="serif"><CountUp to={v} suffix={suf} /></b><span>{l}</span></div>
        ))}
      </section>

      <Portals />
      <StampCert />

      <footer className="lfoot">
        <div className="lfoot-top">
          <div>
            <span className="eyebrow-l"><Sparkles size={14} /> Concept prototype</span>
            <h3 className="serif">Ready to see it work?</h3>
          </div>
          <button className="btn btn-primary btn-lg" data-magnetic onClick={() => go('app/student/dashboard')}>Open the demo <ArrowUpRight size={18} /></button>
        </div>
        <div className="giant serif" aria-hidden="true">AyushSetu</div>
        <div className="lfoot-bot">
          <span>© 2026 AyushSetu · Ministry of Ayush, Government of India (concept prototype)</span>
          <span>GIGW 3.0 · WCAG 2.1 AA · DPDP Act 2023</span>
        </div>
      </footer>
    </div>
  );
}
