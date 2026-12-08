import { useMemo, useState } from 'react';
import { useStore, go } from '../store';
import { Icon, Ring, StatusChip, Modal, CloseBtn, Stat, PageHead, Funnel, Empty, Select } from '../ui';
import { SKILLS, ORGS, DISCIPLINES, STATE_LABEL, computeMatch, inr, fmtDate } from '../data';

const ORG = 'O1';

export function Dashboard() {
  const { postings, apps, students } = useStore();
  const mine = postings.filter((p) => p.org === ORG);
  const myApps = apps.filter((a) => mine.some((p) => p.id === a.posting));
  const count = (sts) => myApps.filter((a) => sts.includes(a.status)).length;
  const funnel = [
    { label: 'Applied', v: myApps.length + 38 },
    { label: 'Skill-verified', v: myApps.length + 26 },
    { label: 'Shortlisted', v: count(['Shortlisted', 'InterviewScheduled', 'Offered', 'Accepted', 'OngoingInternship', 'Completed']) + 12 },
    { label: 'Interviewed', v: count(['InterviewScheduled', 'Offered', 'Accepted', 'OngoingInternship', 'Completed']) + 7 },
    { label: 'Offered', v: count(['Offered', 'Accepted', 'OngoingInternship', 'Completed']) + 4 },
    { label: 'Joined', v: count(['Accepted', 'OngoingInternship', 'Completed']) + 3 },
  ];
  const p1 = postings.find((p) => p.id === 'P1');
  const top = students.map((s) => ({ s, m: computeMatch(s, p1) })).filter((x) => x.m.eligible).sort((a, b) => b.m.score - a.m.score).slice(0, 4);

  return (
    <>
      <PageHead eyebrow="Sahyadri Ayurveda Hospital · Verified organization" title="Hiring overview" sub="Your funnel across all postings this season.">
        <button className="btn btn-primary" onClick={() => go('app/recruiter/postings/new')}><Icon n="plus" s={16} /> New posting</button>
      </PageHead>
      <div className="grid g-4" style={{ marginBottom: 20 }}>
        <Stat label="Live postings" value={mine.filter((p) => p.status === 'Published').length} icon="brief" delta={`<b>${mine.filter((p) => p.status === 'Pending Review').length}</b> in moderation`} />
        <Stat label="Applicants" value={funnel[0].v} icon="users" delta="<b>+12</b> this week" />
        <Stat label="Offers made" value={funnel[4].v} icon="award" delta={`<b>${funnel[5].v}</b> joined`} />
        <Stat label="Avg. time to hire" value="11d" icon="clock" delta="<b>−6 days</b> vs. last season" />
      </div>
      <div className="grid g-main">
        <div className="card">
          <div className="card-h"><div><h3>Hiring funnel</h3><div className="card-sub">All postings · current season</div></div></div>
          <Funnel data={funnel} />
        </div>
        <div className="card">
          <div className="card-h"><div><h3>Top matches</h3><div className="card-sub">{p1.title}</div></div>
            <button className="btn btn-soft btn-sm" onClick={() => go('app/recruiter/candidates')}>All</button></div>
          {top.map(({ s, m }) => (
            <div key={s.id} className="row" style={{ padding: '10px 0', borderBottom: '1px solid var(--line-2)' }}>
              <span className="avatar">{s.initials}</span>
              <div style={{ flex: 1, minWidth: 0 }}><b style={{ fontSize: 13.5 }}>{s.name}</b><div className="muted" style={{ fontSize: 12 }}>{s.degree} · {s.college}</div></div>
              <Ring v={m.score} size={44} stroke={4} />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export function Postings({ param }) {
  const { postings, apps } = useStore();
  const [creating, setCreating] = useState(param === 'new');
  const mine = postings.filter((p) => p.org === ORG);
  return (
    <>
      <PageHead eyebrow="Internship / Job portal" title="My postings" sub="New postings are auto-checked and then reviewed by the Ministry before they go live.">
        <button className="btn btn-primary" onClick={() => setCreating(true)}><Icon n="plus" s={16} /> New posting</button>
      </PageHead>
      <div className="card" style={{ padding: 10 }}>
        <table className="table">
          <thead><tr><th>Posting</th><th>Type</th><th>Stipend / CTC</th><th>Seats</th><th>Deadline</th><th>Applicants</th><th>Status</th><th /></tr></thead>
          <tbody>
            {mine.map((p) => (
              <tr key={p.id}>
                <td><b style={{ fontWeight: 600 }}>{p.title}</b><div className="muted" style={{ fontSize: 12 }}>{p.reqs.map((r) => SKILLS[r.skill].name).join(' · ')}</div></td>
                <td>{p.type}</td>
                <td className="tnum">{inr(p.stipend)}</td>
                <td className="tnum">{p.seats}</td>
                <td>{fmtDate(p.deadline)}</td>
                <td className="tnum">{apps.filter((a) => a.posting === p.id).length}</td>
                <td><StatusChip s={p.status === 'Published' ? 'Live' : p.status} /></td>
                <td>{p.status === 'Published' && <button className="btn btn-soft btn-sm" onClick={() => go('app/recruiter/candidates/' + p.id)}>Candidates</button>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {creating && <CreatePosting onClose={() => { setCreating(false); if (param) go('app/recruiter/postings'); }} />}
    </>
  );
}

function CreatePosting({ onClose }) {
  const { update, toast, notify } = useStore();
  const [f, setF] = useState({ title: '', type: 'Internship', discipline: 'Ayurveda', mode: 'On-site', stipend: 12000, duration: '3 months', seats: 3, deadline: '2027-01-31', about: '' });
  const [reqs, setReqs] = useState([{ skill: 'S1', min: 60, weight: 0.6, mandatory: true }, { skill: 'S9', min: 50, weight: 0.4, mandatory: false }]);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const setReq = (i, k, v) => setReqs(reqs.map((r, j) => (j === i ? { ...r, [k]: v } : r)));
  const wsum = reqs.reduce((a, r) => a + Number(r.weight), 0);
  const checks = [
    ['Organization verified', true],
    ['Stipend declared (no unpaid internship)', Number(f.stipend) > 0],
    ['At least one skill requirement', reqs.length > 0],
    ['Skill weights add up to 1.0', Math.abs(wsum - 1) < 0.01],
    ['No fee or deposit asked of candidates', !/fee|deposit|pay/i.test(f.about)],
  ];
  const ok = f.title && checks.every((c) => c[1]);

  const submit = () => {
    update((s) => {
      s.postings.push({ ...f, id: 'P' + Date.now(), org: ORG, stipend: Number(f.stipend), seats: Number(f.seats), status: 'Pending Review', posted: 'Today', reqs: reqs.map((r) => ({ ...r, min: Number(r.min), weight: Number(r.weight) })) });
    });
    notify('ministry', 'New posting awaiting moderation', `${f.title} · Sahyadri Ayurveda Hospital`);
    toast('Posting submitted for moderation.');
    onClose();
  };

  return (
    <Modal onClose={onClose} wide>
      <div className="modal-h"><div><div className="eyebrow">FR-13 · Create posting</div><h2>New internship or job</h2></div><CloseBtn onClick={onClose} /></div>
      <div className="grid g-2" style={{ gap: 14 }}>
        <div className="field" style={{ gridColumn: '1 / -1' }}><label>Title</label><input className="input" value={f.title} onChange={set('title')} placeholder="e.g. Panchakarma Therapy Intern" /></div>
        <div className="field"><label>Type</label><Select variant="field" value={f.type} onChange={(v) => setF({ ...f, type: v })} ariaLabel="Type" options={['Internship', 'Job']} /></div>
        <div className="field"><label>Discipline</label><Select variant="field" value={f.discipline} onChange={(v) => setF({ ...f, discipline: v })} ariaLabel="Discipline" options={DISCIPLINES} /></div>
        <div className="field"><label>Mode</label><Select variant="field" value={f.mode} onChange={(v) => setF({ ...f, mode: v })} ariaLabel="Mode" options={['On-site', 'Hybrid', 'Remote']} /></div>
        <div className="field"><label>{f.type === 'Job' ? 'Monthly CTC (₹)' : 'Monthly stipend (₹)'}</label><input className="input" type="number" value={f.stipend} onChange={set('stipend')} /></div>
        <div className="field"><label>Duration</label><input className="input" value={f.duration} onChange={set('duration')} /></div>
        <div className="field"><label>Seats</label><input className="input" type="number" value={f.seats} onChange={set('seats')} /></div>
        <div className="field"><label>Application deadline</label><input className="input" type="date" value={f.deadline} onChange={set('deadline')} /></div>
        <div className="field" style={{ gridColumn: '1 / -1' }}><label>Description</label><textarea className="textarea" value={f.about} onChange={set('about')} placeholder="Responsibilities, learning outcomes, accommodation…" /></div>
      </div>

      <div className="row between" style={{ margin: '24px 0 10px' }}>
        <div><div className="eyebrow">Required skills</div><div className="muted" style={{ fontSize: 12.5 }}>Mandatory skills exclude candidates below the minimum (FR-24)</div></div>
        <button className="btn btn-soft btn-sm" onClick={() => setReqs([...reqs, { skill: Object.keys(SKILLS).find((k) => !reqs.some((r) => r.skill === k)), min: 50, weight: 0, mandatory: false }])}><Icon n="plus" s={14} />Add skill</button>
      </div>
      {reqs.map((r, i) => (
        <div key={i} className="row" style={{ gap: 12, padding: '12px 14px', borderRadius: 14, background: 'var(--bg)', marginBottom: 8 }}>
          <div style={{ flex: 1.4, minWidth: 0 }}><Select variant="field" value={r.skill} onChange={(v) => setReq(i, 'skill', v)} ariaLabel="Skill"
            options={Object.entries(SKILLS).map(([k, s]) => ({ value: k, label: s.name, sub: s.discipline }))} /></div>
          <div style={{ flex: 1 }}><div className="row between" style={{ fontSize: 12 }}><span className="muted">Min proficiency</span><b>{r.min}</b></div>
            <input className="range" type="range" min="20" max="95" value={r.min} onChange={(e) => setReq(i, 'min', e.target.value)} /></div>
          <div className="field" style={{ width: 80 }}><input className="input" style={{ height: 36 }} type="number" step="0.05" min="0" max="1" value={r.weight} onChange={(e) => setReq(i, 'weight', e.target.value)} aria-label="Weight" /></div>
          <label className="check"><input type="checkbox" checked={r.mandatory} onChange={(e) => setReq(i, 'mandatory', e.target.checked)} />Mandatory</label>
          <button className="icon-btn" style={{ width: 32, height: 32 }} onClick={() => setReqs(reqs.filter((_, j) => j !== i))} aria-label="Remove"><Icon n="x" s={14} /></button>
        </div>
      ))}

      <div className="card" style={{ boxShadow: 'none', background: 'var(--bg)', marginTop: 18, padding: 18 }}>
        <div className="eyebrow" style={{ marginBottom: 10 }}>Automated moderation checks</div>
        {checks.map(([l, pass]) => (
          <div key={l} className="row" style={{ fontSize: 13.5, padding: '3px 0', color: pass ? 'var(--ink-2)' : 'var(--bad)' }}>
            <Icon n={pass ? 'check' : 'x'} s={15} w={2.2} style={{ color: pass ? 'var(--good)' : 'var(--bad)' }} />{l}{l.includes('weights') && <span className="faint">(currently {wsum.toFixed(2)})</span>}
          </div>
        ))}
      </div>
      <div className="modal-f"><button className="btn btn-ghost" onClick={onClose}>Cancel</button><button className="btn btn-primary" disabled={!ok} onClick={submit}>Submit for moderation</button></div>
    </Modal>
  );
}

export function Candidates({ param }) {
  const { postings, students, apps, update, toast, notify } = useStore();
  const live = postings.filter((p) => p.org === ORG && p.status === 'Published');
  const [pid, setPid] = useState(param && live.some((p) => p.id === param) ? param : live[0]?.id);
  const [interview, setInterview] = useState(null);
  const [showExcluded, setShowExcluded] = useState(false);
  const p = postings.find((x) => x.id === pid);

  const ranked = useMemo(() => students.map((s) => ({ s, m: computeMatch(s, p), a: apps.find((a) => a.student === s.id && a.posting === p.id) }))
    .sort((a, b) => b.m.score - a.m.score), [students, apps, p]);
  const eligible = ranked.filter((x) => x.m.eligible);
  const excluded = ranked.filter((x) => !x.m.eligible);

  const move = (appId, status, msg, extra = {}) => {
    update((s) => { const a = s.apps.find((x) => x.id === appId); a.prev = a.status; Object.assign(a, { status, ...extra }); });
    const a = apps.find((x) => x.id === appId);
    if (a.student === 'ST1') notify('student', `Application update: ${STATE_LABEL[status]}`, p.title);
    toast(msg);
  };

  if (!p) return <Empty title="No live postings" />;

  return (
    <>
      <PageHead eyebrow="Matching & recommendation" title="Matched candidates" sub="Ranked by Match = 0.6·SkillFit + 0.15·AcademicFit + 0.15·LocationPref + 0.10·Availability">
        <Select value={pid} onChange={setPid} ariaLabel="Posting" style={{ height: 40, minWidth: 260 }} options={live.map((x) => ({ value: x.id, label: x.title, sub: `${x.type} · ${x.discipline}` }))} />
      </PageHead>

      <div className="stack">
        {eligible.map(({ s, m, a }, i) => (
          <div key={s.id} className="posting" style={{ cursor: 'default', gridTemplateColumns: 'auto 1fr auto auto' }}>
            <span className="faint serif" style={{ fontSize: 22, width: 28 }}>{i + 1}</span>
            <div>
              <div className="row">
                <span className="avatar">{s.initials}</span>
                <div><h4>{s.name}</h4><div className="muted" style={{ fontSize: 12.5 }}>{s.degree} · {s.year} · CGPA {s.cgpa} · {s.college}, {s.city}</div></div>
              </div>
              <div className="row wrap" style={{ gap: 6, marginTop: 12 }}>
                {m.matched.map((x) => <span key={x.skill} className="chip accent">✓ {SKILLS[x.skill].name} {x.score}</span>)}
                {m.missing.map((x) => <span key={x.skill} className="chip outline" style={{ color: 'var(--muted)' }}>✗ {SKILLS[x.skill].name} {x.score}/{x.min}</span>)}
              </div>
            </div>
            <div className="stack" style={{ alignItems: 'flex-end', gap: 8 }}>
              {a ? <StatusChip s={a.status} /> : <span className="chip outline">Not applied</span>}
              <div className="row" style={{ gap: 6 }}>
                {!a && <button className="btn btn-ghost btn-sm" onClick={() => toast(`Invitation sent to ${s.name}`, 'bell')}>Invite to apply</button>}
                {a?.status === 'Submitted' && <span className="faint" style={{ fontSize: 12 }}>Awaiting TPO approval</span>}
                {a?.status === 'SkillVerified' && <>
                  <button className="btn btn-danger btn-sm" onClick={() => move(a.id, 'Rejected', `${s.name} rejected`)}>Reject</button>
                  <button className="btn btn-primary btn-sm" onClick={() => move(a.id, 'Shortlisted', `${s.name} shortlisted`)}>Shortlist</button>
                </>}
                {a?.status === 'Shortlisted' && <>
                  <button className="btn btn-ghost btn-sm" onClick={() => move(a.id, 'Offered', `Direct offer sent to ${s.name}`, { offerExpiry: '2026-12-22' })}>Direct offer</button>
                  <button className="btn btn-primary btn-sm" onClick={() => setInterview({ a, s })}><Icon n="cal" s={14} />Interview</button>
                </>}
                {a?.status === 'InterviewScheduled' && <>
                  <button className="btn btn-danger btn-sm" onClick={() => move(a.id, 'Rejected', `${s.name} marked not selected`)}>Failed</button>
                  <button className="btn btn-primary btn-sm" onClick={() => move(a.id, 'Offered', `Offer letter issued to ${s.name}`, { offerExpiry: '2026-12-22' })}>Passed · Make offer</button>
                </>}
                {a?.status === 'Offered' && <span className="faint" style={{ fontSize: 12 }}>Awaiting candidate response</span>}
              </div>
            </div>
            <Ring v={m.score} size={60} stroke={5} />
          </div>
        ))}
      </div>

      {excluded.length > 0 && (
        <div className="card" style={{ marginTop: 18, padding: 18 }}>
          <button className="row between" style={{ width: '100%' }} onClick={() => setShowExcluded(!showExcluded)}>
            <span className="row"><Icon n="filter" s={16} /><b style={{ fontWeight: 550 }}>{excluded.length} candidates excluded</b><span className="muted" style={{ fontSize: 13 }}>· below a mandatory skill minimum</span></span>
            <span className="muted" style={{ fontSize: 13 }}>{showExcluded ? 'Hide' : 'Show'}</span>
          </button>
          {showExcluded && <div style={{ marginTop: 12 }}>{excluded.map(({ s, m }) => (
            <div key={s.id} className="row between" style={{ fontSize: 13, padding: '6px 0', borderTop: '1px solid var(--line-2)' }}>
              <span>{s.name} · {s.degree}</span>
              <span className="muted">Missing: {m.missing.filter((x) => x.mandatory).map((x) => `${SKILLS[x.skill].name} (${x.score}/${x.min})`).join(', ')}</span>
            </div>
          ))}</div>}
        </div>
      )}

      {interview && <InterviewModal {...interview} onClose={() => setInterview(null)} onSave={(when) => {
        move(interview.a.id, 'InterviewScheduled', `Interview scheduled with ${interview.s.name}`, { interview: when });
        setInterview(null);
      }} />}
    </>
  );
}

function InterviewModal({ s, onClose, onSave }) {
  const [d, setD] = useState('2026-12-15');
  const [t, setT] = useState('11:00');
  const [mode, setMode] = useState('Video (Jitsi)');
  return (
    <Modal onClose={onClose}>
      <div className="modal-h"><div><div className="eyebrow">Schedule interview</div><h2>{s.name}</h2></div><CloseBtn onClick={onClose} /></div>
      <div className="grid g-2" style={{ gap: 14 }}>
        <div className="field"><label>Date</label><input className="input" type="date" value={d} onChange={(e) => setD(e.target.value)} /></div>
        <div className="field"><label>Time</label><input className="input" type="time" value={t} onChange={(e) => setT(e.target.value)} /></div>
        <div className="field" style={{ gridColumn: '1/-1' }}><label>Mode</label>
          <div className="seg">{['Video (Jitsi)', 'In person', 'Phone'].map((m) => <button key={m} className={mode === m ? 'on' : ''} onClick={() => setMode(m)}>{m}</button>)}</div>
        </div>
      </div>
      {mode.startsWith('Video') && <div className="callout info" style={{ marginTop: 16 }}><Icon n="video" s={16} />A secure meeting link will be generated and shared with the candidate.</div>}
      <div className="modal-f"><button className="btn btn-ghost" onClick={onClose}>Cancel</button>
        <button className="btn btn-primary" onClick={() => onSave(`${fmtDate(d)} · ${t} · ${mode}`)}>Send invite</button></div>
    </Modal>
  );
}
