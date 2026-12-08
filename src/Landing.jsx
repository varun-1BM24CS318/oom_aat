import { useEffect, useState } from 'react';
import { Icon, Ring } from './ui';
import { go } from './store';
import { DISCIPLINES } from './data';

export const ROLES = [
  { key: 'student', name: 'Student', desc: 'Build your skill profile and apply', icon: 'user' },
  { key: 'recruiter', name: 'Recruiter', desc: 'Post roles, find matched talent', icon: 'brief' },
  { key: 'tpo', name: 'College TPO', desc: 'Verify students, track placements', icon: 'building' },
  { key: 'mentor', name: 'Mentor', desc: 'Endorse skills, sign logbooks', icon: 'thumb' },
  { key: 'ministry', name: 'Ministry Admin', desc: 'Verify orgs, national analytics', icon: 'shield' },
];

const FEATURES = [
  { icon: 'layers', t: 'Ayush skill taxonomy', d: 'A standardized Discipline → Domain → Skill framework aligned with NCISM and NCH curricula.' },
  { icon: 'target', t: 'Weighted skill matching', d: 'Every student–posting pair is scored on skill fit, academics, location and availability.' },
  { icon: 'shield', t: 'Verified opportunities', d: 'Only GST, CIN and licence-verified organizations can post. Every posting is moderated.' },
  { icon: 'file', t: 'Transparent tracking', d: 'Follow each application from submission to offer, with notifications at every step.' },
  { icon: 'book', t: 'Digital logbooks', d: 'Daily internship entries signed off by mentors. No paper, no lost records.' },
  { icon: 'qr', t: 'QR-verifiable certificates', d: 'Digitally signed certificates pushed to DigiLocker and verifiable by anyone.' },
];

export default function Landing() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', on);
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add('in')), { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
    return () => { window.removeEventListener('scroll', on); io.disconnect(); };
  }, []);

  return (
    <div className="landing">
      <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="brand">
          <span className="brand-mark"><Icon n="leaf" s={18} /></span>
          <div>AyushSetu<small>Ministry of Ayush · Govt. of India</small></div>
        </div>
        <div className="nav-links">
          <a href="#features" onClick={(e) => { e.preventDefault(); document.getElementById('features').scrollIntoView({ behavior: 'smooth' }); }}>Features</a>
          <a href="#roles" onClick={(e) => { e.preventDefault(); document.getElementById('roles').scrollIntoView({ behavior: 'smooth' }); }}>Portals</a>
          <a href="#/verify">Verify certificate</a>
        </div>
        <button className="btn btn-primary" onClick={() => document.getElementById('roles').scrollIntoView({ behavior: 'smooth' })}>Sign in <Icon n="arrow" s={16} /></button>
      </nav>

      <header className="hero">
        <div>
          <span className="hero-badge"><b>SIH26044</b> Academia–Industry Skill & Placement Portal</span>
          <h1>Where Ayush talent meets <em>verified</em> opportunity.</h1>
          <p className="lead">One national portal that maps every graduate's real skills, from Panchakarma to repertorisation, and matches them to verified internships and jobs.</p>
          <div className="hero-cta">
            <button className="btn btn-primary btn-lg" onClick={() => go('app/student/dashboard')}>Explore as Student <Icon n="arrow" s={16} /></button>
            <button className="btn btn-ghost btn-lg" onClick={() => go('app/recruiter/dashboard')}>I'm hiring</button>
          </div>
          <div className="hero-trust">
            <div><b>1.24L</b><span>Students mapped</span></div>
            <div><b>2,341</b><span>Verified organizations</span></div>
            <div><b>38,920</b><span>Certificates issued</span></div>
          </div>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="hero-glow" />
          <div className="float-card c1">
            <div className="row between"><span className="eyebrow">Top match</span><span className="chip good"><span className="dot" />Eligible</span></div>
            <div className="row" style={{ marginTop: 14, gap: 16 }}>
              <Ring v={86} size={68} />
              <div>
                <b style={{ fontSize: 15 }}>Panchakarma Therapy Intern</b>
                <div className="muted" style={{ fontSize: 13 }}>Sahyadri Ayurveda Hospital · Thrissur</div>
              </div>
            </div>
            <div className="row wrap" style={{ gap: 6, marginTop: 14 }}>
              <span className="chip accent">✓ Panchakarma 78</span><span className="chip accent">✓ Nadi Pariksha 64</span>
            </div>
          </div>
          <div className="float-card c2">
            <span className="eyebrow">Skill profile</span>
            {[['Dravyaguna', 81], ['Panchakarma', 78], ['Clinical Docs', 72]].map(([n, v]) => (
              <div key={n} style={{ marginTop: 12 }}>
                <div className="row between" style={{ fontSize: 13 }}><span>{n}</span><b className="tnum">{v}</b></div>
                <div className="meter" style={{ marginTop: 6 }}><i style={{ width: v + '%' }} /></div>
              </div>
            ))}
          </div>
          <div className="float-card c3">
            <div className="row" style={{ gap: 12 }}>
              <span className="avatar" style={{ background: 'var(--gold-soft)', color: 'var(--gold)' }}><Icon n="award" s={18} /></span>
              <div><b style={{ fontSize: 14 }}>Certificate issued</b><div className="muted" style={{ fontSize: 12.5 }}>AYS-26-7F3K9Q · pushed to DigiLocker</div></div>
            </div>
          </div>
        </div>
      </header>

      <section className="section reveal">
        <div className="eyebrow" style={{ marginBottom: 16 }}>Built for every Ayush discipline</div>
        <div className="disciplines">{DISCIPLINES.map((d) => <span key={d} className="disc-pill">{d}</span>)}</div>
      </section>

      <section className="section" id="features">
        <div className="section-h reveal">
          <div className="eyebrow">What the portal does</div>
          <h2>From a paper logbook to a verified career, in one place.</h2>
          <p>AyushSetu replaces notice boards, WhatsApp groups and spreadsheets with a single, transparent pipeline.</p>
        </div>
        <div className="grid g-3">
          {FEATURES.map((f, i) => (
            <div key={f.t} className="feature reveal" style={{ transitionDelay: `${i * 60}ms` }}>
              <div className="ico"><Icon n={f.icon} s={20} /></div>
              <h4>{f.t}</h4><p>{f.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="roles">
        <div className="section-h reveal">
          <div className="eyebrow">Choose your portal</div>
          <h2>One platform, five perspectives.</h2>
          <p>Pick a role to open its demo dashboard. All data here is sample data.</p>
        </div>
        <div className="roles">
          {ROLES.map((r, i) => (
            <button key={r.key} className="role-card reveal" style={{ transitionDelay: `${i * 60}ms` }} onClick={() => go(`app/${r.key}/dashboard`)}>
              <span className="arrow"><Icon n="arrow" /></span>
              <div className="ico"><Icon n={r.icon} /></div>
              <h4>{r.name}</h4><p>{r.desc}</p>
            </button>
          ))}
        </div>
      </section>

      <div className="cta-band reveal">
        <div>
          <div className="eyebrow" style={{ color: 'rgba(255,255,255,.6)' }}>Public verification</div>
          <h2 style={{ marginTop: 10 }}>Got an AyushSetu certificate? Check that it's genuine in seconds.</h2>
        </div>
        <button className="btn btn-primary btn-lg" onClick={() => go('verify')}><Icon n="qr" s={18} /> Verify a certificate</button>
      </div>

      <footer className="footer">
        <span>© 2026 AyushSetu · Ministry of Ayush, Government of India (concept prototype)</span>
        <span>GIGW 3.0 · WCAG 2.1 AA · DPDP Act 2023</span>
      </footer>
    </div>
  );
}
