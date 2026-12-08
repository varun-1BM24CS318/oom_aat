import { useState } from 'react';
import { useStore } from '../store';
import { Icon, StatusChip, Stat, PageHead, HBars, LineChart, Heatmap, Empty, Modal, CloseBtn } from '../ui';
import { SKILLS, ORGS, DISCIPLINES, STATE_EMPLOYABILITY, DEMAND_TREND, HEAT_COLS, HEAT_ROWS, inr } from '../data';

export function Analytics() {
  const [disc, setDisc] = useState('All');
  return (
    <>
      <PageHead eyebrow="Ministry of Ayush · National dashboard" title="Employability at a glance" sub="Live data from 1,186 institutions and 2,341 verified organizations.">
        <select className="select" style={{ height: 40 }} value={disc} onChange={(e) => setDisc(e.target.value)} aria-label="Discipline filter">
          <option value="All">All disciplines</option>{DISCIPLINES.map((d) => <option key={d}>{d}</option>)}
        </select>
        <button className="btn btn-ghost" onClick={() => window.print()}><Icon n="download" s={16} /> Export PDF</button>
      </PageHead>
      <div className="grid g-4" style={{ marginBottom: 20 }}>
        <Stat label="Students mapped" value="1,24,580" icon="users" delta="<b>+8.2%</b> this quarter" />
        <Stat label="National placement rate" value="61.4%" icon="target" delta="<b>+5.1 pts</b> year on year" />
        <Stat label="Verified postings (2026)" value="32,980" icon="brief" delta="<b>100%</b> moderated" />
        <Stat label="Certificates issued" value="38,920" icon="award" delta="<b>0</b> forgeries verified" />
      </div>
      <div className="grid g-main" style={{ marginBottom: 20 }}>
        <div className="card">
          <div className="card-h"><div><h3>Verified postings per month</h3><div className="card-sub">Industry demand trend, 2026{disc !== 'All' && ` · ${disc}`}</div></div><span className="chip good"><span className="dot" />+122% since Jan</span></div>
          <LineChart data={disc === 'All' ? DEMAND_TREND : DEMAND_TREND.map((d, i) => ({ ...d, v: Math.round(d.v * (0.12 + (DISCIPLINES.indexOf(disc) % 3) * 0.06) + i * 8) }))} />
        </div>
        <div className="card">
          <div className="card-h"><div><h3>Employability by state</h3><div className="card-sub">% of graduates placed within 6 months</div></div></div>
          <HBars data={STATE_EMPLOYABILITY.map((s) => ({ label: s.state, v: s.v }))} labelW={112} />
        </div>
      </div>
      <div className="grid g-main">
        <div className="card">
          <div className="card-h"><div><h3>Skill-gap heatmap</h3><div className="card-sub">Where industry demand outpaces graduate supply. Use it to guide curriculum.</div></div></div>
          <Heatmap cols={HEAT_COLS} rows={HEAT_ROWS} />
        </div>
        <div className="card">
          <div className="card-h"><div><h3>Policy insights</h3><div className="card-sub">Generated from this quarter's data</div></div></div>
          {[
            ['alert', 'Research skills are the largest gap', 'Sowa-Rigpa and Siddha show gap indices above 70. Consider research-methodology modules.'],
            ['chart', 'Pharma / GMP demand rising', 'Ayurveda pharma postings are up 41%, yet only 18% of BAMS students hold a GMP skill score of 60 or more.'],
            ['pin', 'Regional disparity', 'Bihar and Madhya Pradesh trail Kerala by more than 30 points. Targeted industry drives are recommended.'],
          ].map(([i, t, d]) => (
            <div key={t} className="row" style={{ alignItems: 'flex-start', gap: 12, padding: '12px 0', borderBottom: '1px solid var(--line-2)' }}>
              <span className="avatar" style={{ width: 32, height: 32 }}><Icon n={i} s={15} /></span>
              <div><b style={{ fontWeight: 600, fontSize: 13.5 }}>{t}</b><div className="muted" style={{ fontSize: 13 }}>{d}</div></div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export function Organizations() {
  const { orgQueue, update, toast } = useStore();
  const act = (o, ok) => {
    update((s) => { s.orgQueue = s.orgQueue.filter((x) => x.id !== o.id); });
    toast(ok ? `${o.name} verified. It can now publish postings.` : `${o.name} rejected and flagged.`, ok ? 'shield' : 'flag');
  };
  const C = ({ v, l }) => <span className={`chip ${v === true ? 'good' : v === false ? 'bad' : 'outline'}`}><Icon n={v === true ? 'check' : v === false ? 'x' : 'clock'} s={12} w={2.4} />{l}{v === null && ' · N/A'}</span>;
  return (
    <>
      <PageHead eyebrow="FR-4 · UC-27" title="Verify organizations" sub="Cross-checked against GST, MCA (CIN) and Ayush licensing registries before your approval." />
      {orgQueue.length === 0 ? <div className="card"><Empty icon="shield" title="Queue is clear" sub="No organizations awaiting verification." /></div> : (
        <div className="grid g-2">
          {orgQueue.map((o) => {
            const risky = Object.values(o.checks).includes(false);
            return (
              <div key={o.id} className="card" style={risky ? { borderColor: '#EBC9C2' } : {}}>
                <div className="row between" style={{ alignItems: 'flex-start' }}>
                  <div className="row"><span className="org-logo">{o.name.split(' ').map((w) => w[0]).slice(0, 2).join('')}</span>
                    <div><b style={{ fontSize: 15.5 }}>{o.name}</b><div className="muted" style={{ fontSize: 12.5 }}>{o.type} · {o.city}</div></div></div>
                  {risky ? <span className="chip bad"><Icon n="alert" s={12} />High risk</span> : <span className="faint" style={{ fontSize: 12 }}>{o.submitted}</span>}
                </div>
                <dl className="kv" style={{ marginTop: 18, gridTemplateColumns: '90px 1fr', fontSize: 13 }}>
                  <dt>GSTIN</dt><dd className="tnum">{o.gst}</dd><dt>CIN</dt><dd className="tnum">{o.cin}</dd><dt>Licence</dt><dd>{o.licence}</dd>
                </dl>
                <div className="row wrap" style={{ gap: 6, marginTop: 16 }}><C v={o.checks.gst} l="GST" /><C v={o.checks.cin} l="MCA" /><C v={o.checks.licence} l="Licence" /></div>
                <div className="row" style={{ marginTop: 18 }}>
                  <button className="btn btn-danger btn-sm" style={{ flex: 1 }} onClick={() => act(o, false)}>Reject</button>
                  <button className="btn btn-primary btn-sm" style={{ flex: 1 }} disabled={risky} onClick={() => act(o, true)}>Approve</button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}

export function Moderation() {
  const { postings, update, toast, notify } = useStore();
  const pending = postings.filter((p) => p.status === 'Pending Review');
  const act = (p, ok) => {
    update((s) => { s.postings.find((x) => x.id === p.id).status = ok ? 'Published' : 'Rejected'; });
    notify('recruiter', ok ? 'Your posting is live' : 'Your posting was not approved', p.title);
    toast(ok ? 'Posting published. Matching engine notified.' : 'Posting rejected.', ok ? 'check' : 'x');
  };
  return (
    <>
      <PageHead eyebrow="FR-14 · UC-28" title="Posting moderation" sub="Every posting passes automated checks and an admin review before students can see it." />
      {pending.length === 0 ? <div className="card"><Empty icon="flag" title="Nothing to moderate" sub="New postings from recruiters will appear here." /></div> : (
        <div className="stack">
          {pending.map((p) => (
            <div key={p.id} className="card">
              <div className="row between" style={{ alignItems: 'flex-start' }}>
                <div className="row"><span className="org-logo">{ORGS[p.org].short}</span>
                  <div><b style={{ fontSize: 16 }}>{p.title}</b><div className="muted" style={{ fontSize: 13 }}>{ORGS[p.org].name} · {p.type} · {inr(p.stipend)} · {p.seats} seats</div></div></div>
                <StatusChip s="Pending Review" />
              </div>
              <p style={{ marginTop: 12, fontSize: 13.5, color: 'var(--ink-2)' }}>{p.about || 'No description provided.'}</p>
              <div className="row wrap" style={{ gap: 6, marginTop: 12 }}>
                {p.reqs.map((r) => <span key={r.skill} className="chip">{SKILLS[r.skill].name} ≥ {r.min}{r.mandatory ? ' · M' : ''}</span>)}
              </div>
              <div className="row wrap" style={{ gap: 6, marginTop: 12 }}>
                {['Org verified', 'Stipend declared', 'No fee requested', 'Skills mapped to taxonomy'].map((c) => <span key={c} className="chip good"><Icon n="check" s={12} w={2.4} />{c}</span>)}
              </div>
              <div className="row" style={{ justifyContent: 'flex-end', marginTop: 16 }}>
                <button className="btn btn-danger btn-sm" onClick={() => act(p, false)}>Reject</button>
                <button className="btn btn-primary btn-sm" onClick={() => act(p, true)}>Approve & publish</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}

export function Taxonomy() {
  const { toast } = useStore();
  const [skills, setSkills] = useState(SKILLS);
  const [open, setOpen] = useState('Ayurveda');
  const [adding, setAdding] = useState(false);
  const [f, setF] = useState({ name: '', discipline: 'Ayurveda', domain: '' });
  const groups = {};
  Object.entries(skills).forEach(([k, s]) => { (groups[s.discipline] ??= {}); (groups[s.discipline][s.domain] ??= []).push(s.name); });

  return (
    <>
      <PageHead eyebrow="FR-7 · UC-29" title="Skill taxonomy" sub="Discipline → Domain → Skill → Proficiency level. Aligned with NCISM and NCH curricula.">
        <button className="btn btn-primary" onClick={() => setAdding(true)}><Icon n="plus" s={16} /> Add skill</button>
      </PageHead>
      <div className="grid g-main">
        <div className="card" style={{ padding: 10 }}>
          {Object.entries(groups).map(([d, domains]) => (
            <div key={d} style={{ borderBottom: '1px solid var(--line-2)' }}>
              <button className="row between" style={{ width: '100%', padding: 16 }} onClick={() => setOpen(open === d ? null : d)}>
                <span className="serif" style={{ fontSize: 18 }}>{d}</span>
                <span className="row muted" style={{ fontSize: 13 }}>{Object.values(domains).flat().length} skills <Icon n="arrow" s={14} style={{ transform: open === d ? 'rotate(90deg)' : 'none', transition: 'transform .2s' }} /></span>
              </button>
              {open === d && (
                <div style={{ padding: '0 16px 16px' }}>
                  {Object.entries(domains).map(([dom, list]) => (
                    <div key={dom} style={{ marginBottom: 12 }}>
                      <div className="eyebrow" style={{ marginBottom: 8 }}>{dom}</div>
                      <div className="row wrap" style={{ gap: 6 }}>{list.map((n) => <span key={n} className="chip accent">{n}</span>)}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="card">
          <div className="card-h"><h3>Proficiency levels</h3></div>
          {[['Novice', '0–39', 'Knows the theory'], ['Beginner', '40–59', 'Performs with supervision'], ['Competent', '60–79', 'Performs independently'], ['Expert', '80–100', 'Can teach and supervise']].map(([l, r, d], i) => (
            <div key={l} className="row" style={{ padding: '12px 0', borderBottom: '1px solid var(--line-2)' }}>
              <span className="avatar" style={{ width: 32, height: 32, fontSize: 12 }}>L{i + 1}</span>
              <div style={{ flex: 1 }}><b style={{ fontSize: 13.5 }}>{l}</b><div className="muted" style={{ fontSize: 12 }}>{d}</div></div>
              <span className="chip outline tnum">{r}</span>
            </div>
          ))}
        </div>
      </div>
      {adding && (
        <Modal onClose={() => setAdding(false)}>
          <div className="modal-h"><div><div className="eyebrow">Taxonomy</div><h2>Add a skill</h2></div><CloseBtn onClick={() => setAdding(false)} /></div>
          <div className="stack" style={{ gap: 14 }}>
            <div className="field"><label>Skill name</label><input className="input" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} placeholder="e.g. Kshara Sutra Therapy" /></div>
            <div className="field"><label>Discipline</label><select value={f.discipline} onChange={(e) => setF({ ...f, discipline: e.target.value })}>{[...DISCIPLINES, 'Cross-discipline'].map((d) => <option key={d}>{d}</option>)}</select></div>
            <div className="field"><label>Domain</label><input className="input" value={f.domain} onChange={(e) => setF({ ...f, domain: e.target.value })} placeholder="e.g. Shalya Tantra" /></div>
          </div>
          <div className="modal-f"><button className="btn btn-ghost" onClick={() => setAdding(false)}>Cancel</button>
            <button className="btn btn-primary" disabled={!f.name || !f.domain} onClick={() => { setSkills({ ...skills, ['N' + Date.now()]: { ...f } }); setOpen(f.discipline); setAdding(false); toast(`${f.name} added to the taxonomy`); setF({ name: '', discipline: 'Ayurveda', domain: '' }); }}>Add skill</button></div>
        </Modal>
      )}
    </>
  );
}

export function Grievances() {
  const { grievances, update, toast } = useStore();
  const resolve = (g) => { update((s) => { s.grievances.find((x) => x.id === g.id).status = 'Resolved'; }); toast(`${g.id} marked resolved`); };
  return (
    <>
      <PageHead eyebrow="FR-34 · UC-32" title="Grievances" sub="Reports from students and institutions, such as fraudulent postings or stipend disputes." />
      <div className="card" style={{ padding: 10 }}>
        <table className="table">
          <thead><tr><th>ID</th><th>Subject</th><th>Against</th><th>Raised by</th><th>Age</th><th>Status</th><th /></tr></thead>
          <tbody>
            {grievances.map((g) => (
              <tr key={g.id}>
                <td className="tnum"><b style={{ fontWeight: 600 }}>{g.id}</b></td>
                <td>{g.subject}</td><td>{g.against}</td><td className="muted">{g.by}</td><td className="muted">{g.age}</td>
                <td><StatusChip s={g.status} /></td>
                <td>{g.status !== 'Resolved' && <button className="btn btn-soft btn-sm" onClick={() => resolve(g)}>Resolve</button>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
