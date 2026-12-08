import { useStore } from '../store';
import { Icon, StatusChip, Stat, PageHead, HBars, Empty, Ring } from '../ui';
import { ORGS, SKILLS, computeMatch, fmtDate } from '../data';

const COLLEGE = 'Govt. Ayurveda Medical College';

export function Dashboard() {
  const { apps, students, postings } = useStore();
  const mine = students.filter((s) => s.college === COLLEGE);
  const outcomes = apps.filter((a) => mine.some((s) => s.id === a.student) && ['Offered', 'Accepted', 'OngoingInternship', 'Completed'].includes(a.status));
  return (
    <>
      <PageHead eyebrow={`${COLLEGE}, Bengaluru · NCISM code KA-AY-014`} title="Placement overview" sub="Batch 2021–2026 · BAMS">
        <button className="btn btn-ghost" onClick={() => window.print()}><Icon n="download" s={16} /> Export report</button>
      </PageHead>
      <div className="grid g-4" style={{ marginBottom: 20 }}>
        <Stat label="Registered students" value="412" icon="users" delta={`<b>${mine.filter((s) => !s.verified).length}</b> awaiting verification`} />
        <Stat label="Placement rate" value="68%" icon="target" delta="<b>+9 pts</b> vs. 2025" />
        <Stat label="Active applications" value="137" icon="file" delta={`<b>${apps.filter((a) => a.status === 'Submitted').length}</b> need your approval`} />
        <Stat label="Median stipend" value="₹12k" icon="rupee" delta="Internships · per month" />
      </div>
      <div className="grid g-2">
        <div className="card">
          <div className="card-h"><div><h3>Placement rate by department focus</h3><div className="card-sub">Share of final-year students with an accepted offer</div></div></div>
          <HBars labelW={150} data={[
            { label: 'Kayachikitsa', v: 81 }, { label: 'Panchakarma', v: 76 }, { label: 'Dravyaguna', v: 64 },
            { label: 'Rasashastra', v: 52 }, { label: 'Shalya Tantra', v: 47 }, { label: 'Swasthavritta', v: 43 },
          ]} />
        </div>
        <div className="card">
          <div className="card-h"><div><h3>Recent outcomes</h3><div className="card-sub">Offers and placements from your students</div></div></div>
          <table className="table">
            <tbody>
              {outcomes.map((a) => {
                const s = students.find((x) => x.id === a.student), p = postings.find((x) => x.id === a.posting);
                return (
                  <tr key={a.id}>
                    <td><div className="row"><span className="avatar">{s.initials}</span><div><b style={{ fontWeight: 600 }}>{s.name}</b><div className="muted" style={{ fontSize: 12 }}>{p.title} · {ORGS[p.org].name}</div></div></div></td>
                    <td style={{ textAlign: 'right' }}><StatusChip s={a.status} /></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export function Students() {
  const { students, update, toast } = useStore();
  const pending = students.filter((s) => s.college === COLLEGE && !s.verified);
  const verified = students.filter((s) => s.college === COLLEGE && s.verified);
  const act = (id, ok) => {
    update((st) => { if (ok) st.students.find((x) => x.id === id).verified = true; else st.students = st.students.filter((x) => x.id !== id); });
    toast(ok ? 'Enrolment verified. The student can now apply.' : 'Enrolment rejected. The student has been notified.', ok ? 'check' : 'x');
  };
  return (
    <>
      <PageHead eyebrow="FR-3 · Enrolment verification" title="Student verification" sub="Confirm enrolment against college records before students can apply." />
      <div className="card" style={{ marginBottom: 20 }}>
        <div className="card-h"><h3>Awaiting verification</h3><span className="chip warn">{pending.length} pending</span></div>
        {pending.length === 0 ? <Empty icon="check" title="All caught up" sub="Every registered student has been verified." /> : (
          <table className="table">
            <thead><tr><th>Student</th><th>Enrolment no.</th><th>Year</th><th>e-KYC</th><th>DigiLocker marksheet</th><th /></tr></thead>
            <tbody>
              {pending.map((s) => (
                <tr key={s.id}>
                  <td><div className="row"><span className="avatar">{s.initials}</span><div><b style={{ fontWeight: 600 }}>{s.name}</b><div className="muted" style={{ fontSize: 12 }}>{s.degree}</div></div></div></td>
                  <td className="tnum">{s.enrol}</td>
                  <td>{s.year}</td>
                  <td><span className="chip good"><Icon n="check" s={12} w={2.4} />Aadhaar token</span></td>
                  <td><span className="chip good"><Icon n="check" s={12} w={2.4} />CGPA {s.cgpa}</span></td>
                  <td><div className="row" style={{ justifyContent: 'flex-end' }}>
                    <button className="btn btn-danger btn-sm" onClick={() => act(s.id, false)}>Reject</button>
                    <button className="btn btn-primary btn-sm" onClick={() => act(s.id, true)}>Verify</button>
                  </div></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      <div className="card">
        <div className="card-h"><h3>Verified students</h3><span className="muted" style={{ fontSize: 13 }}>{verified.length} shown</span></div>
        <div className="grid g-3" style={{ gap: 12 }}>
          {verified.map((s) => {
            const top = Object.entries(s.skills).sort((a, b) => b[1] - a[1])[0];
            return (
              <div key={s.id} className="row" style={{ padding: 14, borderRadius: 14, background: 'var(--bg)' }}>
                <span className="avatar">{s.initials}</span>
                <div style={{ flex: 1 }}><b style={{ fontSize: 13.5 }}>{s.name}</b><div className="muted" style={{ fontSize: 12 }}>Top: {SKILLS[top[0]].name} · {top[1]}</div></div>
                <span className="chip good"><Icon n="shield" s={12} /></span>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

export function Approvals() {
  const { apps, students, postings, update, toast, notify } = useStore();
  const pending = apps.filter((a) => a.status === 'Submitted');
  const act = (a, ok) => {
    update((st) => { const x = st.apps.find((y) => y.id === a.id); x.prev = x.status; x.status = ok ? 'SkillVerified' : 'Rejected'; });
    const p = postings.find((x) => x.id === a.posting);
    if (ok) notify('recruiter', 'New skill-verified applicant', p.title);
    if (a.student === 'ST1') notify('student', ok ? 'TPO approved your application' : 'TPO did not approve your application', p.title);
    toast(ok ? 'Approved. The application is now Skill-Verified and visible to the recruiter.' : 'Application rejected.', ok ? 'check' : 'x');
  };
  return (
    <>
      <PageHead eyebrow="FR-3 · UC-16" title="Application approvals" sub="Mandatory skills are checked automatically. Your approval forwards the application to the recruiter." />
      {pending.length === 0 ? <div className="card"><Empty icon="check" title="No applications waiting" sub="New applications from your students will appear here." /></div> : (
        <div className="stack">
          {pending.map((a) => {
            const s = students.find((x) => x.id === a.student), p = postings.find((x) => x.id === a.posting), m = computeMatch(s, p);
            return (
              <div key={a.id} className="posting" style={{ cursor: 'default', gridTemplateColumns: 'auto 1fr auto auto' }}>
                <span className="avatar">{s.initials}</span>
                <div>
                  <h4>{s.name} <span className="muted" style={{ fontWeight: 400 }}>→ {p.title}</span></h4>
                  <div className="muted" style={{ fontSize: 12.5 }}>{ORGS[p.org].name} · applied {fmtDate(a.applied)}</div>
                  <div className="row wrap" style={{ gap: 6, marginTop: 10 }}>
                    <span className={`chip ${m.eligible ? 'good' : 'bad'}`}><Icon n={m.eligible ? 'check' : 'x'} s={12} w={2.4} />{m.eligible ? 'Mandatory skills met' : 'Mandatory skills missing'}</span>
                    <span className="chip good"><Icon n="check" s={12} w={2.4} />Before deadline</span>
                    <span className="chip good"><Icon n="check" s={12} w={2.4} />No duplicate</span>
                  </div>
                </div>
                <Ring v={m.score} size={54} stroke={5} />
                <div className="row">
                  <button className="btn btn-danger btn-sm" onClick={() => act(a, false)}>Reject</button>
                  <button className="btn btn-primary btn-sm" onClick={() => act(a, true)}>Approve</button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}
