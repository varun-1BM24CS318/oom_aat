import { useState } from 'react';
import { useStore } from '../store';
import { Icon, StatusChip, PageHead, Empty, Modal, CloseBtn, Stat } from '../ui';
import { SKILLS, fmtDate } from '../data';
import { CertificateView } from './Verify';

export function Review() {
  const { logbook, update, toast, notify } = useStore();
  const [ret, setRet] = useState(null);
  const [remark, setRemark] = useState('');
  const [filter, setFilter] = useState('Pending');
  const list = logbook.filter((l) => filter === 'All' || l.status === filter);

  const decide = (l, ok, text = '') => {
    update((s) => { const e = s.logbook.find((x) => x.id === l.id); e.status = ok ? 'Approved' : 'Returned'; e.remarks = text; });
    notify('student', ok ? 'Logbook entry approved' : 'Logbook entry returned with remarks', l.title);
    toast(ok ? 'Entry approved and signed.' : 'Entry returned to student.', ok ? 'check' : 'undo');
  };

  return (
    <>
      <PageHead eyebrow="FR-27 · Supervisor sign-off" title="Logbook review" sub="Intern: Aarav Menon · Ayurveda Clinical Internship · Nirmaya Integrative Hospital" />
      <div className="grid g-3" style={{ marginBottom: 20 }}>
        <Stat label="Awaiting review" value={logbook.filter((l) => l.status === 'Pending').length} icon="clock" />
        <Stat label="Approved entries" value={logbook.filter((l) => l.status === 'Approved').length} icon="check" />
        <Stat label="Returned" value={logbook.filter((l) => l.status === 'Returned').length} icon="undo" />
      </div>
      <div className="filters">
        <div className="seg">{['Pending', 'Approved', 'Returned', 'All'].map((f) => <button key={f} className={filter === f ? 'on' : ''} onClick={() => setFilter(f)}>{f}</button>)}</div>
      </div>
      <div className="stack">
        {list.map((l) => (
          <div key={l.id} className="card" style={{ padding: 20 }}>
            <div className="row between">
              <div><span className="faint" style={{ fontSize: 12 }}>{fmtDate(l.date)} · {l.hours} hrs</span><div style={{ fontWeight: 600, fontSize: 15.5 }}>{l.title}</div></div>
              <StatusChip s={l.status} />
            </div>
            <p style={{ marginTop: 8, color: 'var(--ink-2)', fontSize: 13.5 }}>{l.activities}</p>
            <div className="row wrap" style={{ gap: 6, marginTop: 10 }}>{l.procedures.map((x) => <span key={x} className="chip">{x}</span>)}</div>
            {l.remarks && <div className="remark"><b>Your remark:</b> {l.remarks}</div>}
            {l.status === 'Pending' && (
              <div className="row" style={{ justifyContent: 'flex-end', marginTop: 14 }}>
                <button className="btn btn-ghost btn-sm" onClick={() => { setRet(l); setRemark(''); }}><Icon n="undo" s={14} />Return with remarks</button>
                <button className="btn btn-primary btn-sm" onClick={() => decide(l, true)}><Icon n="check" s={14} />Approve & sign</button>
              </div>
            )}
          </div>
        ))}
        {list.length === 0 && <div className="card"><Empty icon="book" title={`No ${filter.toLowerCase()} entries`} /></div>}
      </div>
      {ret && (
        <Modal onClose={() => setRet(null)}>
          <div className="modal-h"><div><div className="eyebrow">Return entry</div><h2>{ret.title}</h2></div><CloseBtn onClick={() => setRet(null)} /></div>
          <div className="field"><label>Remarks for the student</label><textarea className="textarea" value={remark} onChange={(e) => setRemark(e.target.value)} placeholder="What should be corrected or added?" /></div>
          <div className="modal-f"><button className="btn btn-ghost" onClick={() => setRet(null)}>Cancel</button>
            <button className="btn btn-primary" disabled={!remark} onClick={() => { decide(ret, false, remark); setRet(null); }}>Return entry</button></div>
        </Modal>
      )}
    </>
  );
}

export function Endorsements() {
  const { endorseReqs, students, update, toast, notify } = useStore();
  const act = (e, ok) => {
    update((s) => {
      s.endorseReqs = s.endorseReqs.filter((x) => x.id !== e.id);
      if (ok) { const st = s.students.find((x) => x.id === e.student); st.skills[e.skill] = Math.min(100, (st.skills[e.skill] || 0) + 5); }
    });
    if (ok && e.student === 'ST1') notify('student', `${SKILLS[e.skill].name} endorsed by Dr. Radhika Varma`, 'Skill score +5 · confidence raised');
    toast(ok ? 'Skill endorsed. Score and confidence updated (+5).' : 'Endorsement declined.', ok ? 'thumb' : 'x');
  };
  return (
    <>
      <PageHead eyebrow="FR-11 · Endorse skill" title="Skill endorsements" sub="Your endorsement raises the confidence weight of a student's skill score." />
      {endorseReqs.length === 0 ? <div className="card"><Empty icon="thumb" title="No pending requests" /></div> : (
        <div className="grid g-3">
          {endorseReqs.map((e) => {
            const s = students.find((x) => x.id === e.student);
            return (
              <div key={e.id} className="card">
                <div className="row"><span className="avatar">{s.initials}</span><div><b>{s.name}</b><div className="muted" style={{ fontSize: 12 }}>{s.degree} · {s.year}</div></div></div>
                <div style={{ margin: '18px 0 6px' }} className="eyebrow">Skill</div>
                <div className="serif" style={{ fontSize: 19 }}>{SKILLS[e.skill].name}</div>
                <div className="muted" style={{ fontSize: 13 }}>Current score {s.skills[e.skill]}</div>
                <div className="remark">"{e.note}"</div>
                <div className="row" style={{ marginTop: 16 }}>
                  <button className="btn btn-ghost btn-sm" style={{ flex: 1 }} onClick={() => act(e, false)}>Decline</button>
                  <button className="btn btn-primary btn-sm" style={{ flex: 1 }} onClick={() => act(e, true)}><Icon n="thumb" s={14} />Endorse</button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}

const RUBRIC = [
  ['S1', 'Panchakarma Procedures'], ['S2', 'Nadi Pariksha'], ['S9', 'Clinical Documentation'],
];
const EXTRA = ['Professional conduct', 'Patient communication'];

export function Evaluation() {
  const { apps, update, toast, notify, certs } = useStore();
  const diya = apps.find((a) => a.id === 'A10');
  const done = diya.status === 'Completed';
  const [scores, setScores] = useState({ S1: 4, S2: 4, S9: 5, 'Professional conduct': 5, 'Patient communication': 4 });
  const [remarks, setRemarks] = useState('Diya showed excellent procedural skill and a careful, patient-first approach.');
  const avg = Object.values(scores).reduce((a, b) => a + b, 0) / Object.values(scores).length;
  const grade = avg >= 4.6 ? 'A+' : avg >= 4 ? 'A' : avg >= 3.2 ? 'B' : 'C';

  const submit = () => {
    const id = 'AYS-26-' + Math.random().toString(36).slice(2, 8).toUpperCase();
    update((s) => {
      const a = s.apps.find((x) => x.id === 'A10'); a.status = 'Completed'; a.cert = id;
      const st = s.students.find((x) => x.id === 'ST2');
      RUBRIC.forEach(([k]) => { st.skills[k] = Math.round(0.7 * (st.skills[k] || 0) + 0.3 * scores[k] * 20); });
      s.certs[id] = { student: 'Diya Sharma', degree: 'BAMS', college: 'Govt. Ayurveda Medical College, Bengaluru', program: 'Ayurveda Clinical Intern', org: 'Nirmaya Integrative Hospital, Bengaluru', period: 'Jun 01 – Nov 30, 2026', hours: 944, grade, issued: 'Dec 8, 2026', skills: RUBRIC.map((r) => r[1]) };
    });
    notify('tpo', 'Diya Sharma completed her internship', `Grade ${grade} · certificate ${id}`);
    toast(`Evaluation finalized. Certificate ${id} issued and pushed to DigiLocker.`, 'award');
  };

  return (
    <>
      <PageHead eyebrow="FR-28 · FR-29" title="Final evaluation" sub="Rubric-based evaluation mapped to skills. Submitting updates skill scores and issues a signed certificate." />
      <div className="grid g-main">
        <div className="card">
          <div className="card-h">
            <div className="row"><span className="avatar">DS</span><div><h3>Diya Sharma</h3><div className="card-sub">Ayurveda Clinical Intern · Jun 01 – Nov 30, 2026 · 944 approved hours</div></div></div>
            {done ? <StatusChip s="Completed" /> : <span className="chip gold">Period complete</span>}
          </div>
          {[...RUBRIC.map(([k, n]) => [k, n, true]), ...EXTRA.map((n) => [n, n, false])].map(([k, n, mapped]) => (
            <div key={k} className="row between" style={{ padding: '14px 0', borderBottom: '1px solid var(--line-2)' }}>
              <div><b style={{ fontWeight: 550 }}>{n}</b>{mapped && <div className="faint" style={{ fontSize: 12 }}>Mapped to skill taxonomy</div>}</div>
              <div className="seg" role="radiogroup" aria-label={n}>
                {[1, 2, 3, 4, 5].map((v) => <button key={v} disabled={done} className={scores[k] === v ? 'on' : ''} onClick={() => setScores({ ...scores, [k]: v })}>{v}</button>)}
              </div>
            </div>
          ))}
          <div className="field" style={{ marginTop: 18 }}><label>Overall remarks</label><textarea className="textarea" disabled={done} value={remarks} onChange={(e) => setRemarks(e.target.value)} /></div>
          <div className="row between" style={{ marginTop: 20 }}>
            <div><span className="muted">Overall grade</span> <b className="serif" style={{ fontSize: 26, marginLeft: 8 }}>{grade}</b> <span className="faint">({avg.toFixed(1)} / 5)</span></div>
            <button className="btn btn-primary" disabled={done} onClick={submit}><Icon n="award" s={16} />{done ? 'Certificate issued' : 'Finalize & issue certificate'}</button>
          </div>
        </div>
        <div className="card">
          <div className="card-h"><h3>Other interns</h3></div>
          <div className="row" style={{ padding: '10px 0' }}>
            <span className="avatar">AM</span>
            <div style={{ flex: 1 }}><b style={{ fontSize: 13.5 }}>Aarav Menon</b><div className="muted" style={{ fontSize: 12 }}>Ends Apr 30, 2027</div></div>
            <span className="chip outline">Ongoing</span>
          </div>
          <div className="callout info" style={{ marginTop: 10 }}><Icon n="lock" s={16} />Final evaluation unlocks when the internship period ends.</div>
        </div>
      </div>
      {done && <div style={{ marginTop: 24 }}><CertificateView id={diya.cert} c={certs[diya.cert]} /></div>}
    </>
  );
}
