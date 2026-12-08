import { useState } from 'react';
import { useStore, go } from '../store';
import { Icon, QR } from '../ui';

export function CertificateView({ id, c }) {
  return (
    <div className="cert">
      <div className="row between" style={{ alignItems: 'flex-start' }}>
        <div className="brand"><span className="brand-mark"><Icon n="leaf" s={18} /></span><div>AyushSetu<small>Ministry of Ayush · Government of India</small></div></div>
        <div style={{ textAlign: 'right' }}><div className="eyebrow">Certificate ID</div><b className="tnum" style={{ letterSpacing: '.04em' }}>{id}</b></div>
      </div>
      <div style={{ textAlign: 'center', margin: '38px 0 30px' }}>
        <div className="eyebrow" style={{ color: 'var(--gold)' }}>Certificate of Internship Completion</div>
        <p className="muted" style={{ marginTop: 18 }}>This is to certify that</p>
        <h2 style={{ fontSize: 40, margin: '6px 0' }}>{c.student}</h2>
        <p className="muted">{c.degree}, {c.college}</p>
        <p style={{ maxWidth: 560, margin: '18px auto 0', color: 'var(--ink-2)' }}>
          has completed the <b>{c.program}</b> programme at <b>{c.org}</b> ({c.period}), logging <b>{c.hours} verified hours</b> with an overall grade of <b>{c.grade}</b>.
        </p>
        <div className="row wrap" style={{ justifyContent: 'center', gap: 6, marginTop: 16 }}>
          {c.skills.map((s) => <span key={s} className="chip gold">{s}</span>)}
        </div>
      </div>
      <div className="row between" style={{ alignItems: 'flex-end' }}>
        <div className="row" style={{ gap: 16 }}>
          <span className="seal"><Icon n="award" s={30} w={1.4} /></span>
          <div style={{ fontSize: 12.5 }}><b>Digitally signed</b><div className="muted">Issued {c.issued}</div><div className="muted">SHA-256 · DigiLocker ✓</div></div>
        </div>
        <div style={{ textAlign: 'center' }}><QR id={id} size={96} /><div className="faint" style={{ fontSize: 11, marginTop: 4 }}>Scan to verify</div></div>
      </div>
    </div>
  );
}

export default function Verify({ initial }) {
  const { certs } = useStore();
  const [id, setId] = useState(initial || '');
  const [res, setRes] = useState(initial ? (certs[initial.toUpperCase()] ? 'ok' : 'bad') : null);
  const [checking, setChecking] = useState(false);
  const key = id.trim().toUpperCase();

  const check = (e) => {
    e?.preventDefault();
    if (!key) return;
    setChecking(true); setRes(null);
    setTimeout(() => { setChecking(false); setRes(certs[key] ? 'ok' : 'bad'); }, 700);
  };

  return (
    <div className="verify-hero">
      <div style={{ width: 'min(820px, 100%)' }}>
        <button className="btn btn-ghost btn-sm" onClick={() => go('')}><Icon n="back" s={14} /> Back to AyushSetu</button>
        <div style={{ textAlign: 'center', margin: '34px 0 28px' }}>
          <span className="eyebrow-l"><Icon n="scan" s={14} /> Public verification · FR-30</span>
          <h1 style={{ fontSize: 'clamp(48px, 7vw, 92px)', lineHeight: .95, letterSpacing: '-.03em', margin: '14px 0' }}>Is it <em>genuine?</em></h1>
          <p className="muted">Enter the certificate ID printed below the QR code.</p>
        </div>
        <form onSubmit={check} className="row" style={{ maxWidth: 560, margin: '0 auto', gap: 10 }}>
          <label className="search" style={{ flex: 1, height: 54, width: 'auto' }}>
            <Icon n="qr" s={18} /><input placeholder="e.g. AYS-26-7F3K9Q" value={id} onChange={(e) => setId(e.target.value)} aria-label="Certificate ID" />
          </label>
          <button className="btn btn-primary btn-lg" disabled={checking}>{checking ? 'Checking…' : 'Verify'}</button>
        </form>
        <div style={{ textAlign: 'center', marginTop: 12, fontSize: 13 }} className="muted">
          Try a sample: {Object.keys(certs).map((k) => <button key={k} className="chip outline" style={{ margin: '0 4px', cursor: 'pointer' }} onClick={() => { setId(k); setRes(null); }}>{k}</button>)}
        </div>

        <div style={{ marginTop: 34 }}>
          {res === 'ok' && <>
            <div className="callout good" style={{ marginBottom: 18 }}><Icon n="shield" s={18} /><div><b>Authentic certificate.</b> The signature is valid and the record matches the AyushSetu registry.</div></div>
            <div className="holo-wrap"><div className="holo" data-tilt="8" data-cursor="stamp">
              <CertificateView id={key} c={certs[key]} /><span className="holo-foil" /><span className="holo-glare" />
            </div></div>
          </>}
          {res === 'bad' && <div className="callout bad"><Icon n="alert" s={18} /><div><b>No matching certificate found.</b> The certificate may be forged or the ID mistyped. You can report it to the Ministry from the grievance desk.</div></div>}
        </div>
      </div>
    </div>
  );
}
