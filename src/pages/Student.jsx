import { Mandala } from '../fx';
import { useEffect, useMemo, useState } from 'react';
import { useStore, go } from '../store';
import { Icon, Ring, Meter, StatusChip, Modal, Drawer, CloseBtn, Stat, PageHead, Empty, Select } from '../ui';
import { SKILLS, ORGS, FLOW, STATE_LABEL, TERMINAL_BAD, DISCIPLINES, computeMatch, inr, fmtDate } from '../data';
import { CertificateView } from './Verify';

const ME = 'ST1';
const useMe = () => {
  const s = useStore();
  return { ...s, me: s.students.find((x) => x.id === ME) };
};

/* ============================ OVERVIEW ============================ */
export function Dashboard() {
  const { me, postings, apps, logbook, toast } = useMe();
  const recs = useMemo(() => postings.filter((p) => p.status === 'Published')
    .map((p) => ({ p, m: computeMatch(me, p) })).filter((x) => x.m.eligible)
    .sort((a, b) => b.m.score - a.m.score).slice(0, 3), [me, postings]);
  const myApps = apps.filter((a) => a.student === ME);
  const active = myApps.filter((a) => !TERMINAL_BAD.includes(a.status) && a.status !== 'Completed');
  const skills = Object.values(me.skills);
  const avg = Math.round(skills.reduce((a, b) => a + b, 0) / skills.length);
  const hours = logbook.filter((l) => l.status === 'Approved').reduce((a, l) => a + l.hours, 0);
  const offer = myApps.find((a) => a.status === 'Offered');
  const interview = myApps.find((a) => a.status === 'InterviewScheduled');

  return (
    <>
      <PageHead eyebrow="Good evening" title={`Namaste, ${me.name.split(' ')[0]}.`} sub="Here's where your career stands today.">
        <button className="btn btn-ghost" onClick={() => go('app/student/skills')}><Icon n="spark" s={16} /> Take an assessment</button>
        <button className="btn btn-primary" onClick={() => go('app/student/opportunities')}>Find opportunities <Icon n="arrow" s={16} /></button>
      </PageHead>

      {offer && (
        <div className="callout warn" style={{ marginBottom: 20, alignItems: 'center' }}>
          <Icon n="award" s={20} />
          <div style={{ flex: 1 }}><b>You have an offer from {ORGS[postings.find((p) => p.id === offer.posting).org].name}.</b> Respond before {fmtDate(offer.offerExpiry)}.</div>
          <button className="btn btn-primary btn-sm" onClick={() => go('app/student/applications')}>Respond</button>
        </div>
      )}

      <div className="grid g-4" style={{ marginBottom: 20 }}>
        <Stat label="Profile strength" value="86%" icon="user" delta="Add 1 evidence to reach <b>100%</b>" />
        <Stat label="Average skill score" value={avg} icon="spark" delta={`<b>${skills.length}</b> mapped skills`} />
        <Stat label="Active applications" value={active.length} icon="file" delta={`<b>${myApps.length}</b> total`} />
        <Stat label="Verified logbook hours" value={hours} icon="clock" delta="Internship at Nirmaya" />
      </div>

      <div className="grid g-main">
        <div className="card">
          <div className="card-h">
            <div><h3>Recommended for you</h3><div className="card-sub">Ranked by match score across skill, academics, location and availability</div></div>
            <button className="btn btn-soft btn-sm" onClick={() => go('app/student/opportunities')}>View all</button>
          </div>
          <div className="stack">
            {recs.map(({ p, m }) => <PostingRow key={p.id} p={p} m={m} onClick={() => go('app/student/opportunities/' + p.id)} />)}
          </div>
        </div>

        <div className="stack" style={{ gap: 20 }}>
          <div className="card">
            <div className="card-h"><h3>Up next</h3></div>
            {interview ? (
              <div className="row" style={{ alignItems: 'flex-start', gap: 14 }}>
                <span className="avatar" style={{ background: 'var(--info-soft)', color: 'var(--info)' }}><Icon n="video" s={17} /></span>
                <div>
                  <b>Interview · {postings.find((p) => p.id === interview.posting).title}</b>
                  <div className="muted" style={{ fontSize: 13 }}>{interview.interview}</div>
                  <button className="btn btn-soft btn-sm" style={{ marginTop: 10 }} onClick={() => toast('Reminder set for 10:45 AM', 'bell')}>Remind me</button>
                </div>
              </div>
            ) : <span className="muted">No upcoming events.</span>}
          </div>
          <div className="card">
            <div className="card-h"><div><h3>Skill gaps</h3><div className="card-sub">Skills blocking you from top postings</div></div></div>
            {[['S3', 60, 'Formulation Research Associate'], ['S8', 60, 'Quality Control Trainee']].map(([k, min, role]) => (
              <div key={k} style={{ marginBottom: 14 }}>
                <div className="row between" style={{ fontSize: 13.5 }}><b style={{ fontWeight: 550 }}>{SKILLS[k].name}</b><span className="tnum muted">{me.skills[k]} / {min}</span></div>
                <div style={{ margin: '8px 0 4px' }}><Meter v={me.skills[k]} tone="lowv" /></div>
                <div className="faint" style={{ fontSize: 12 }}>Needed for {role}</div>
              </div>
            ))}
            <button className="btn btn-ghost btn-sm" onClick={() => go('app/student/skills')}>Close the gap <Icon n="arrow" s={14} /></button>
          </div>
        </div>
      </div>
    </>
  );
}

function PostingRow({ p, m, onClick }) {
  const org = ORGS[p.org];
  return (
    <div className="posting" onClick={onClick} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && onClick()}>
      <div>
        <div className="org">
          <span className="org-logo">{org.short}</span>
          <div><h4>{p.title}</h4><div className="muted" style={{ fontSize: 13 }}>{org.name} <Icon n="shield" s={13} style={{ color: 'var(--good)', verticalAlign: -2 }} /></div></div>
        </div>
        <div className="meta">
          <span><Icon n="pin" s={14} />{org.city}</span>
          <span><Icon n="rupee" s={14} />{inr(p.stipend)}{p.type === 'Job' ? '/mo' : ' stipend'}</span>
          <span><Icon n="clock" s={14} />{p.duration}</span>
          <span className={`chip ${p.type === 'Job' ? 'info' : 'accent'}`} style={{ height: 22 }}>{p.type}</span>
        </div>
      </div>
      <div style={{ textAlign: 'center' }}>
        {m.eligible ? <><Ring v={m.score} size={58} stroke={5} label="Match" /><div className="faint" style={{ fontSize: 11, marginTop: 4 }}>match</div></>
          : <span className="chip bad">Not eligible</span>}
      </div>
    </div>
  );
}

/* ============================ SKILLS ============================ */
const BANK = {
  S3: [
    ['Shodhana in Rasashastra primarily refers to:', ['Purification / detoxification of drugs', 'Incineration to ash', 'Storage of formulations', 'Packaging of Bhasma'], 0],
    ['Which of these is a Bhasma prepared from a metal?', ['Triphala Churna', 'Swarna Bhasma', 'Dashamoola Kwatha', 'Chyawanprash'], 1],
    ['"Puta" in Rasashastra refers to:', ['A type of mortar', 'A solvent', 'A standardized heating / incineration unit', 'A paediatric dosage form'], 2],
    ['Kajjali is prepared by triturating:', ['Gold and silver', 'Iron and copper', 'Mica and ghee', 'Purified mercury and sulphur'], 3],
    ['The Rekhapurnatva test confirms that a Bhasma:', ['Is fine enough to fill the lines of the fingertips', 'Floats on water', 'Has a metallic lustre', 'Dissolves in water'], 0],
  ],
  S8: [
    ['GMP for Ayurveda, Siddha & Unani drugs in India is prescribed under:', ['Schedule H', 'Schedule T', 'Schedule X', 'Schedule Y'], 1],
    ['HPTLC is used in herbal quality control mainly for:', ['Sterility testing', 'Tablet hardness', 'Chromatographic fingerprinting', 'Packaging integrity'], 2],
    ['A Batch Manufacturing Record documents:', ['Employee attendance', 'Every production step of a specific batch', 'Marketing approvals', 'Annual sales'], 1],
    ['Heavy-metal testing of Ayush products commonly covers:', ['Lead, mercury, arsenic, cadmium', 'Sodium, potassium, calcium', 'Iron and zinc only', 'Carbon and nitrogen'], 0],
    ['Official monographs for Ayurvedic drugs are published in the:', ['Indian Pharmacopoeia', 'British Pharmacopoeia', 'US Pharmacopeia', 'Ayurvedic Pharmacopoeia of India'], 3],
  ],
  S2: [
    ['Nadi Pariksha is classically performed at the:', ['Carotid artery', 'Radial artery at the wrist', 'Femoral artery', 'Temple'], 1],
    ['The ideal time for Nadi Pariksha is:', ['Right after meals', 'Late night', 'Early morning on an empty stomach', 'After exercise'], 2],
    ['Sarpa (snake-like) gati of Nadi indicates:', ['Vata', 'Pitta', 'Kapha', 'Sannipata'], 0],
    ['Manduka (frog-like) gati of Nadi indicates:', ['Vata', 'Kapha', 'Pitta', 'Normal'], 2],
    ['Hamsa (swan-like) gati of Nadi indicates:', ['Pitta', 'Vata', 'Rakta', 'Kapha'], 3],
  ],
  general: [
    ['The three doshas in Ayurveda are:', ['Vata, Pitta, Kapha', 'Rasa, Rakta, Mamsa', 'Sattva, Rajas, Tamas', 'Agni, Ama, Ojas'], 0],
    ['CRRI stands for:', ['Central Registry of Rural Interns', 'Compulsory Rotatory Residential Internship', 'Clinical Research & Residency Index', 'Certified Regional Resident Intern'], 1],
    ['NCISM regulates education in:', ['Allopathy', 'Nursing', 'Indian Systems of Medicine', 'Pharmacy'], 2],
    ['Which commission regulates Homoeopathy education?', ['NMC', 'NCISM', 'PCI', 'NCH'], 3],
    ['Which of these is one of the Panchakarma procedures?', ['Basti', 'Kshara Sutra', 'Agnikarma', 'Jalaukavacharana'], 0],
  ],
};

export function Skills() {
  const { me, update, toast, endorseReqs } = useMe();
  const [assess, setAssess] = useState(null);
  const [add, setAdd] = useState(false);
  const rows = Object.entries(me.skills).sort((a, b) => b[1] - a[1]);
  const endorsements = { S1: 3, S2: 2, S9: 2, S10: 4, S11: 1 };

  return (
    <>
      <PageHead eyebrow="Skill Mapping Engine" title="Skill Profile" sub="Your proficiency across the national Ayush skill taxonomy.">
        <button className="btn btn-ghost" onClick={() => setAdd(true)}><Icon n="plus" s={16} /> Declare a skill</button>
        <button className="btn btn-primary" onClick={() => setAssess({ step: 'pick' })}><Icon n="spark" s={16} /> Take assessment</button>
      </PageHead>

      <div className="grid g-main">
        <div className="card">
          <div className="card-h"><div><h3>Mapped skills</h3><div className="card-sub">Score = assessments + endorsements + verified evidence</div></div></div>
          {rows.map(([k, v]) => (
            <div className="skill-row" key={k}>
              <div>
                <div className="nm">{SKILLS[k].name}</div>
                <div className="sub">{SKILLS[k].discipline} · {SKILLS[k].domain}
                  {endorsements[k] ? <span style={{ marginLeft: 8, color: 'var(--accent)' }}>· {endorsements[k]} endorsements</span> : null}</div>
              </div>
              <Meter v={v} tone={v < 50 ? 'lowv' : ''} />
              <div className="sc">{v}</div>
            </div>
          ))}
        </div>

        <div className="stack" style={{ gap: 20 }}>
          <div className="card id-card" data-tilt="8">
            <span className="glow"><Mandala seed={5} size={220} spin /></span>
            <div className="row between">
              <span className="eyebrow" style={{ color: 'rgba(255,255,255,.6)' }}>Skill Profile Card</span>
              <Icon n="leaf" s={18} />
            </div>
            <div className="row" style={{ marginTop: 22, gap: 16 }}>
              <span className="avatar lg" style={{ background: 'conic-gradient(from 120deg, #F4B942, #F49AC1, #9DB7FF, #6FD6A0, #F4B942)', color: '#1a1205', border: 0 }}>{me.initials}</span>
              <div>
                <div className="serif" style={{ fontSize: 22 }}>{me.name}</div>
                <div style={{ opacity: .7, fontSize: 13 }}>{me.degree} · {me.year} · CGPA {me.cgpa}</div>
                <div style={{ opacity: .7, fontSize: 13 }}>{me.college}</div>
              </div>
            </div>
            <div className="row wrap" style={{ gap: 6, marginTop: 20 }}>
              {['e-KYC verified', 'DigiLocker linked', 'TPO approved'].map((t) => (
                <span key={t} className="chip" style={{ background: 'rgba(255,255,255,.1)', color: '#fff', borderColor: 'rgba(255,255,255,.15)' }}><Icon n="check" s={12} w={2.4} />{t}</span>
              ))}
            </div>
            <div className="divider" style={{ background: 'rgba(255,255,255,.12)' }} />
            <div className="row between" style={{ fontSize: 13 }}>
              <span style={{ opacity: .7 }}>Top skill</span><b>{SKILLS[rows[0][0]].name} · {rows[0][1]}</b>
            </div>
          </div>

          <div className="card">
            <div className="card-h"><div><h3>Gap report</h3><div className="card-sub">Below the level most postings ask for</div></div></div>
            {rows.filter(([, v]) => v < 60).map(([k, v]) => (
              <div key={k} className="row between" style={{ padding: '10px 0', borderBottom: '1px solid var(--line-2)' }}>
                <div><b style={{ fontWeight: 550, fontSize: 13.5 }}>{SKILLS[k].name}</b><div className="faint" style={{ fontSize: 12 }}>{60 - v} points below the typical requirement</div></div>
                <button className="btn btn-soft btn-sm" onClick={() => setAssess({ step: 'intro', skill: k })}>Assess</button>
              </div>
            ))}
          </div>

          <div className="card">
            <div className="card-h"><h3>Pending endorsements</h3></div>
            {endorseReqs.filter((e) => e.student === ME).map((e) => (
              <div key={e.id} className="row between" style={{ fontSize: 13.5, padding: '6px 0' }}>
                <span>{SKILLS[e.skill].name}</span><span className="chip warn"><span className="dot" />With mentor</span>
              </div>
            ))}
            {endorseReqs.filter((e) => e.student === ME).length === 0 && <span className="muted" style={{ fontSize: 13 }}>No pending requests.</span>}
          </div>
        </div>
      </div>

      {assess && <AssessmentModal state={assess} setState={setAssess} me={me} onDone={(skill, result, finalScore) => {
        update((s) => { s.students.find((x) => x.id === ME).skills[skill] = finalScore; });
        toast(`${SKILLS[skill].name} updated to ${finalScore}. Matches recomputed.`, 'spark');
      }} />}
      {add && <DeclareModal onClose={() => setAdd(false)} me={me} onSave={(k) => {
        update((s) => { s.students.find((x) => x.id === ME).skills[k] = 40; });
        toast(`${SKILLS[k].name} declared. Take an assessment to raise its score.`);
        setAdd(false);
      }} />}
    </>
  );
}

function DeclareModal({ onClose, me, onSave }) {
  const avail = Object.keys(SKILLS).filter((k) => me.skills[k] === undefined);
  const [k, setK] = useState(avail[0]);
  const [file, setFile] = useState('');
  return (
    <Modal onClose={onClose}>
      <div className="modal-h"><div><div className="eyebrow">Self-declaration</div><h2>Declare a skill</h2></div><CloseBtn onClick={onClose} /></div>
      <div className="stack" style={{ gap: 16 }}>
        <div className="field"><label>Skill from taxonomy</label>
          <Select variant="field" value={k} onChange={setK} ariaLabel="Skill" options={avail.map((x) => ({ value: x, label: SKILLS[x].name, sub: SKILLS[x].discipline }))} />
        </div>
        <div className="field"><label>Evidence (certificate, case log or video)</label>
          <label className="input row" style={{ cursor: 'pointer', color: 'var(--muted)', height: 70, justifyContent: 'center', borderStyle: 'dashed' }}>
            <Icon n="upload" s={18} />{file || 'Click to upload (PDF, JPG, MP4, max 20 MB)'}
            <input type="file" hidden onChange={(e) => setFile(e.target.files[0]?.name || '')} />
          </label>
        </div>
        <div className="callout info"><Icon n="spark" s={16} />Declared skills start at a provisional score of 40. Assessments and mentor endorsements raise the score and its confidence.</div>
      </div>
      <div className="modal-f"><button className="btn btn-ghost" onClick={onClose}>Cancel</button><button className="btn btn-primary" disabled={!k} onClick={() => onSave(k)}>Save skill</button></div>
    </Modal>
  );
}

function AssessmentModal({ state, setState, me, onDone }) {
  const close = () => setState(null);
  const [skill, setSkill] = useState(state.skill || 'S3');
  const [step, setStep] = useState(state.step);
  const [qi, setQi] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [time, setTime] = useState(300);
  const [flags, setFlags] = useState(0);
  const qs = BANK[skill] || BANK.general;

  useEffect(() => {
    if (step !== 'quiz') return;
    const t = setInterval(() => setTime((x) => (x <= 1 ? (clearInterval(t), 0) : x - 1)), 1000);
    const vis = () => document.hidden && setFlags((f) => f + 1);
    document.addEventListener('visibilitychange', vis);
    return () => { clearInterval(t); document.removeEventListener('visibilitychange', vis); };
  }, [step]);
  useEffect(() => { if (time === 0 && step === 'quiz') setStep('result'); }, [time, step]);

  const correct = answers.filter((a, i) => a === qs[i][2]).length;
  const assessScore = Math.round((correct / qs.length) * 100);
  const old = me.skills[skill] ?? 0;
  const finalScore = Math.round(old ? 0.65 * assessScore + 0.35 * old : assessScore * 0.9);

  return (
    <Modal onClose={close} wide={step === 'quiz'}>
      {step === 'pick' && <>
        <div className="modal-h"><div><div className="eyebrow">Skill assessment</div><h2>Choose a skill</h2></div><CloseBtn onClick={close} /></div>
        <div className="grid g-2" style={{ gap: 10 }}>
          {Object.keys(me.skills).map((k) => (
            <button key={k} className={`q-opt ${skill === k ? 'sel' : ''}`} onClick={() => setSkill(k)} style={{ marginBottom: 0 }}>
              <span className="k"><Icon n="spark" s={13} /></span>
              <span><b style={{ fontWeight: 550 }}>{SKILLS[k].name}</b><br /><span className="muted" style={{ fontSize: 12 }}>Current score {me.skills[k]}</span></span>
            </button>
          ))}
        </div>
        <div className="modal-f"><button className="btn btn-ghost" onClick={close}>Cancel</button><button className="btn btn-primary" onClick={() => setStep('intro')}>Continue</button></div>
      </>}

      {step === 'intro' && <>
        <div className="modal-h"><div><div className="eyebrow">{SKILLS[skill].discipline}</div><h2>{SKILLS[skill].name}</h2></div><CloseBtn onClick={close} /></div>
        <dl className="kv">
          <dt>Questions</dt><dd>{qs.length} multiple-choice{!BANK[skill] && ' (fundamentals bank)'}</dd>
          <dt>Time limit</dt><dd>5 minutes</dd>
          <dt>Proctoring</dt><dd>Tab switches are flagged</dd>
          <dt>Current score</dt><dd>{old}</dd>
        </dl>
        <div className="callout info" style={{ marginTop: 20 }}><Icon n="lock" s={16} />Stay on this tab. Leaving it is recorded as a proctoring flag that your TPO and recruiters can see.</div>
        <div className="modal-f"><button className="btn btn-ghost" onClick={close}>Later</button><button className="btn btn-primary" onClick={() => setStep('quiz')}>Start assessment</button></div>
      </>}

      {step === 'quiz' && <>
        <div className="row between" style={{ marginBottom: 18 }}>
          <span className="eyebrow">Question {qi + 1} of {qs.length}</span>
          <div className="row">
            {flags > 0 && <span className="chip bad"><Icon n="flag" s={12} />{flags} flag{flags > 1 && 's'}</span>}
            <span className={`chip ${time < 60 ? 'bad' : 'outline'}`}><Icon n="clock" s={13} /><span className="timer">{Math.floor(time / 60)}:{String(time % 60).padStart(2, '0')}</span></span>
          </div>
        </div>
        <Meter v={((qi + 1) / qs.length) * 100} />
        <h2 className="serif" style={{ fontSize: 24, margin: '26px 0 20px', fontWeight: 400 }}>{qs[qi][0]}</h2>
        {qs[qi][1].map((o, i) => (
          <button key={i} className={`q-opt ${answers[qi] === i ? 'sel' : ''}`} onClick={() => { const a = [...answers]; a[qi] = i; setAnswers(a); }}>
            <span className="k">{'ABCD'[i]}</span>{o}
          </button>
        ))}
        <div className="modal-f">
          <button className="btn btn-ghost" disabled={qi === 0} onClick={() => setQi(qi - 1)}><Icon n="back" s={15} /> Back</button>
          {qi < qs.length - 1
            ? <button className="btn btn-primary" disabled={answers[qi] === undefined} onClick={() => setQi(qi + 1)}>Next <Icon n="arrow" s={15} /></button>
            : <button className="btn btn-primary" disabled={answers[qi] === undefined} onClick={() => setStep('result')}>Submit answers</button>}
        </div>
      </>}

      {step === 'result' && <>
        <div style={{ textAlign: 'center', padding: '10px 0' }}>
          <div className="eyebrow">Assessment complete</div>
          <div style={{ display: 'flex', justifyContent: 'center', margin: '22px 0' }}><Ring v={finalScore} size={120} stroke={9} label="New skill score" /></div>
          <h2 className="serif" style={{ fontWeight: 400 }}>{SKILLS[skill].name}</h2>
          <p className="muted" style={{ marginTop: 6 }}>{correct} of {qs.length} correct · {flags} proctoring flag{flags !== 1 && 's'}</p>
        </div>
        <div className="card" style={{ background: 'var(--bg)', boxShadow: 'none', marginTop: 20 }}>
          <dl className="kv">
            <dt>Assessment result</dt><dd>{assessScore}</dd>
            <dt>Previous score</dt><dd>{old}</dd>
            <dt>Formula</dt><dd>0.65 × assessment + 0.35 × previous</dd>
            <dt>New Skill Score</dt><dd><b style={{ color: 'var(--accent)' }}>{finalScore}</b> ({finalScore >= old ? '+' : ''}{finalScore - old})</dd>
          </dl>
        </div>
        <div className="modal-f"><button className="btn btn-primary" onClick={() => { onDone(skill, assessScore, finalScore); close(); }}>Update my profile</button></div>
      </>}
    </Modal>
  );
}

/* ============================ OPPORTUNITIES ============================ */
export function Opportunities({ param }) {
  const store = useMe();
  const { me, postings } = store;
  const [q, setQ] = useState(() => { const v = sessionStorage.getItem('q') || ''; sessionStorage.removeItem('q'); return v; });
  const [type, setType] = useState('All');
  const [disc, setDisc] = useState('All');
  const [mode, setMode] = useState('All');
  const [eligibleOnly, setEligibleOnly] = useState(false);
  const [sel, setSel] = useState(param || null);

  const list = useMemo(() => postings.filter((p) => p.status === 'Published')
    .map((p) => ({ p, m: computeMatch(me, p) }))
    .filter(({ p, m }) => (type === 'All' || p.type === type) && (disc === 'All' || p.discipline === disc) && (mode === 'All' || p.mode === mode)
      && (!eligibleOnly || m.eligible)
      && (!q || (p.title + ORGS[p.org].name + ORGS[p.org].city + p.reqs.map((r) => SKILLS[r.skill].name).join(' ')).toLowerCase().includes(q.toLowerCase())))
    .sort((a, b) => (b.m.eligible - a.m.eligible) || b.m.score - a.m.score), [postings, me, q, type, disc, mode, eligibleOnly]);

  const selected = sel && postings.find((p) => p.id === sel);

  return (
    <>
      <PageHead eyebrow="Verified postings only" title="Opportunities" sub={`${list.length} internships and jobs from verified Ayush organizations`} />
      <div className="filters">
        <label className="search" style={{ width: 280, height: 36 }}>
          <Icon n="search" s={15} /><input placeholder="Search title, skill, city…" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
        <div className="seg">{['All', 'Internship', 'Job'].map((t) => <button key={t} className={type === t ? 'on' : ''} onClick={() => setType(t)}>{t}</button>)}</div>
        <Select value={disc} onChange={setDisc} ariaLabel="Discipline" style={{ minWidth: 180 }} options={[{ value: 'All', label: 'All disciplines' }, ...DISCIPLINES]} />
        <Select value={mode} onChange={setMode} ariaLabel="Mode" style={{ minWidth: 140 }} options={[{ value: 'All', label: 'Any mode' }, 'On-site', 'Hybrid', 'Remote']} />
        <label className="check" style={{ marginLeft: 6 }}><input type="checkbox" checked={eligibleOnly} onChange={(e) => setEligibleOnly(e.target.checked)} />Eligible only</label>
      </div>
      <div className="stack">
        {list.map(({ p, m }) => <PostingRow key={p.id} p={p} m={m} onClick={() => setSel(p.id)} />)}
        {list.length === 0 && <div className="card"><Empty icon="search" title="No postings match these filters" sub="Try widening the discipline or mode." /></div>}
      </div>
      {selected && <PostingDrawer p={selected} onClose={() => { setSel(null); if (param) go('app/student/opportunities'); }} />}
    </>
  );
}

function PostingDrawer({ p, onClose }) {
  const { me, apps, update, toast, notify } = useMe();
  const m = computeMatch(me, p);
  const org = ORGS[p.org];
  const existing = apps.find((a) => a.student === ME && a.posting === p.id);
  const [applying, setApplying] = useState(false);
  const [note, setNote] = useState('');

  const submit = () => {
    update((s) => { s.apps.unshift({ id: 'A' + Date.now(), student: ME, posting: p.id, status: 'Submitted', applied: new Date().toISOString().slice(0, 10), note }); });
    notify('tpo', `${me.name} applied to ${p.title}`, 'Awaiting your approval');
    toast('Application submitted. Sent to your TPO for approval.');
    setApplying(false); onClose(); go('app/student/applications');
  };

  return (
    <Drawer onClose={onClose}>
      <div className="row between" style={{ marginBottom: 24 }}>
        <span className={`chip ${p.type === 'Job' ? 'info' : 'accent'}`}>{p.type} · {p.mode}</span><CloseBtn onClick={onClose} />
      </div>
      <div className="row" style={{ gap: 14 }}>
        <span className="org-logo" style={{ width: 54, height: 54, fontSize: 20 }}>{org.short}</span>
        <div><h2 style={{ fontSize: 24, fontWeight: 400 }}>{p.title}</h2><div className="muted">{org.name} · {org.city}, {org.state}</div></div>
      </div>
      <p style={{ marginTop: 18, color: 'var(--ink-2)' }}>{p.about}</p>

      <div className="grid g-3" style={{ gap: 10, marginTop: 20 }}>
        {[['rupee', inr(p.stipend), p.type === 'Job' ? 'per month' : 'stipend'], ['clock', p.duration, 'duration'], ['users', p.seats, 'seats']].map(([i, v, l]) => (
          <div key={l} style={{ padding: 14, borderRadius: 14, background: 'var(--bg)' }}><Icon n={i} s={15} style={{ color: 'var(--muted)' }} /><div style={{ fontWeight: 600, marginTop: 6 }}>{v}</div><div className="faint" style={{ fontSize: 12 }}>{l}</div></div>
        ))}
      </div>

      <div className="divider" />
      <div className="row" style={{ gap: 18 }}>
        <Ring v={m.score} size={86} stroke={7} color={m.eligible ? 'var(--accent)' : 'var(--bad)'} label="Match score" />
        <div style={{ flex: 1 }}>
          <b>Why this match?</b>
          {[['Skill fit', m.skillFit, '60%'], ['Academic fit', m.academicFit, '15%'], ['Location', m.locationPref, '15%'], ['Availability', m.availability, '10%']].map(([l, v, w]) => (
            <div key={l} className="row" style={{ gap: 10, fontSize: 12.5, marginTop: 6 }}>
              <span style={{ width: 92 }} className="muted">{l} <span className="faint">({w})</span></span>
              <div style={{ flex: 1 }}><Meter v={v} /></div><b className="tnum" style={{ width: 28, textAlign: 'right' }}>{v}</b>
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginTop: 22 }}>
        <div className="eyebrow" style={{ marginBottom: 10 }}>Required skills</div>
        {p.reqs.map((r) => {
          const s = me.skills[r.skill] || 0, ok = s >= r.min;
          return (
            <div key={r.skill} className="row between" style={{ padding: '10px 0', borderBottom: '1px solid var(--line-2)', fontSize: 13.5 }}>
              <span className="row" style={{ gap: 8 }}>
                <span style={{ color: ok ? 'var(--good)' : 'var(--bad)' }}><Icon n={ok ? 'check' : 'x'} s={15} w={2.2} /></span>
                {SKILLS[r.skill].name}{r.mandatory && <span className="chip outline" style={{ height: 20, fontSize: 11 }}>Mandatory</span>}
              </span>
              <span className="tnum"><b>{s}</b><span className="muted"> / {r.min}</span></span>
            </div>
          );
        })}
      </div>

      <div className="muted" style={{ fontSize: 12.5, marginTop: 14 }}>Apply by {fmtDate(p.deadline)} · posted {p.posted}</div>

      <div style={{ marginTop: 22 }}>
        {existing ? <div className="callout info"><Icon n="file" s={16} />You've already applied. Current status: <b>{STATE_LABEL[existing.status]}</b></div>
          : !m.eligible ? <div className="callout bad"><Icon n="alert" s={16} /><div>You don't meet the mandatory skills: <b>{m.missing.filter((x) => x.mandatory).map((x) => SKILLS[x.skill].name).join(', ')}</b>. Take an assessment to raise your score.</div></div>
            : <button className="btn btn-primary btn-lg" style={{ width: '100%' }} onClick={() => setApplying(true)}>Apply with my Skill Profile <Icon n="arrow" s={16} /></button>}
        {!m.eligible && !existing && <button className="btn btn-ghost" style={{ width: '100%', marginTop: 10 }} onClick={() => go('app/student/skills')}>Go to assessments</button>}
      </div>

      {applying && (
        <Modal onClose={() => setApplying(false)}>
          <div className="modal-h"><div><div className="eyebrow">Apply</div><h2>{p.title}</h2></div><CloseBtn onClick={() => setApplying(false)} /></div>
          <div className="callout good" style={{ marginBottom: 18 }}><Icon n="check" s={16} w={2.2} /><div><b>Eligibility check passed.</b> Mandatory skills met, deadline open, no duplicate application.</div></div>
          <div className="stack" style={{ gap: 14 }}>
            <div className="row between card" style={{ padding: 14, boxShadow: 'none', background: 'var(--bg)' }}>
              <span className="row"><Icon n="spark" s={16} />Skill Profile Card</span><span className="chip good">Attached</span>
            </div>
            <div className="row between card" style={{ padding: 14, boxShadow: 'none', background: 'var(--bg)' }}>
              <span className="row"><Icon n="file" s={16} />Resume_Aarav_Menon.pdf</span><span className="chip good">Attached</span>
            </div>
            <div className="field"><label>Cover note</label><textarea className="textarea" placeholder="Why are you a good fit for this role?" value={note} onChange={(e) => setNote(e.target.value)} /></div>
          </div>
          <div className="modal-f"><button className="btn btn-ghost" onClick={() => setApplying(false)}>Cancel</button><button className="btn btn-primary" onClick={submit}>Submit application</button></div>
        </Modal>
      )}
    </Drawer>
  );
}

/* ============================ APPLICATIONS ============================ */
export function Applications() {
  const { apps, postings, update, toast, notify } = useMe();
  const [tab, setTab] = useState('active');
  const mine = apps.filter((a) => a.student === ME);
  const shown = mine.filter((a) => tab === 'active' ? !TERMINAL_BAD.includes(a.status) && a.status !== 'Completed' : TERMINAL_BAD.includes(a.status) || a.status === 'Completed');

  const setStatus = (id, status, msg) => { update((s) => { const a = s.apps.find((x) => x.id === id); a.prev = a.status; a.status = status; }); toast(msg); };

  return (
    <>
      <PageHead eyebrow="Application lifecycle" title="My Applications" sub="Track every application from submission to certificate." />
      <div className="tabs">
        <button className={tab === 'active' ? 'on' : ''} onClick={() => setTab('active')}>In progress</button>
        <button className={tab === 'closed' ? 'on' : ''} onClick={() => setTab('closed')}>Closed</button>
      </div>
      <div className="stack" style={{ gap: 16 }}>
        {shown.map((a) => {
          const p = postings.find((x) => x.id === a.posting), org = ORGS[p.org];
          const idx = FLOW.indexOf(a.status);
          const bad = TERMINAL_BAD.includes(a.status);
          const lastGood = bad ? Math.max(0, FLOW.indexOf(a.prev || 'Submitted')) : idx;
          return (
            <div key={a.id} className="app-item">
              <div className="row between" style={{ alignItems: 'flex-start' }}>
                <div className="org">
                  <span className="org-logo">{org.short}</span>
                  <div><b style={{ fontSize: 16 }}>{p.title}</b><div className="muted" style={{ fontSize: 13 }}>{org.name} · Applied {fmtDate(a.applied)}</div></div>
                </div>
                <StatusChip s={a.status} />
              </div>
              <div className="stepper" role="list" aria-label="Application progress">
                {FLOW.map((st, i) => {
                  const cls = bad && i === lastGood + 1 ? 'fail' : i < (bad ? lastGood + 1 : idx) || (a.status === 'Completed' && i === idx) ? 'done' : i === idx ? 'cur' : '';
                  return (
                    <div key={st} className={`step ${cls}`} role="listitem">
                      <div className="bub">{cls === 'done' && <Icon n="check" s={12} w={3} />}{cls === 'fail' && <Icon n="x" s={12} w={3} />}</div>
                      {cls === 'fail' ? STATE_LABEL[a.status] : STATE_LABEL[st]}
                    </div>
                  );
                })}
              </div>

              {a.status === 'Offered' && (
                <div className="callout warn" style={{ marginTop: 20, alignItems: 'center' }}>
                  <Icon n="award" s={18} />
                  <div style={{ flex: 1 }}><b>Offer: {inr(p.stipend)} stipend · {p.duration}.</b> Respond by {fmtDate(a.offerExpiry)}.</div>
                  <button className="btn btn-ghost btn-sm" onClick={() => setStatus(a.id, 'Declined', 'Offer declined.')}>Decline</button>
                  <button className="btn btn-primary btn-sm" onClick={() => { setStatus(a.id, 'Accepted', 'Offer accepted. Your digital logbook opens on the joining date.'); notify('recruiter', 'Aarav Menon accepted your offer', p.title); notify('tpo', 'Aarav Menon accepted an offer', org.name); }}>Accept offer</button>
                </div>
              )}
              {a.status === 'InterviewScheduled' && (
                <div className="callout info" style={{ marginTop: 20, alignItems: 'center' }}>
                  <Icon n="video" s={18} /><div style={{ flex: 1 }}><b>Interview:</b> {a.interview}</div>
                  <button className="btn btn-soft btn-sm" onClick={() => toast('Interview added to your calendar', 'cal')}>Add to calendar</button>
                </div>
              )}
              {a.status === 'OngoingInternship' && (
                <div className="callout good" style={{ marginTop: 20, alignItems: 'center' }}>
                  <Icon n="book" s={18} /><div style={{ flex: 1 }}>Internship in progress. Your logbook is active.</div>
                  <button className="btn btn-soft btn-sm" onClick={() => go('app/student/logbook')}>Open logbook</button>
                </div>
              )}
              {a.status === 'Completed' && a.cert && (
                <div className="callout good" style={{ marginTop: 20, alignItems: 'center' }}>
                  <Icon n="award" s={18} /><div style={{ flex: 1 }}>Certificate <b>{a.cert}</b> issued and pushed to DigiLocker.</div>
                  <button className="btn btn-soft btn-sm" onClick={() => go('app/student/certificates')}>View</button>
                </div>
              )}
              {['Submitted', 'SkillVerified', 'Shortlisted'].includes(a.status) && (
                <div className="row" style={{ marginTop: 18, justifyContent: 'flex-end' }}>
                  <button className="btn btn-ghost btn-sm" onClick={() => setStatus(a.id, 'Withdrawn', 'Application withdrawn.')}><Icon n="undo" s={14} />Withdraw</button>
                </div>
              )}
            </div>
          );
        })}
        {shown.length === 0 && <div className="card"><Empty icon="file" title="Nothing here yet" sub="Applications you close or complete will appear here." /></div>}
      </div>
    </>
  );
}

/* ============================ LOGBOOK ============================ */
export function Logbook() {
  const { logbook, update, toast, notify } = useMe();
  const [edit, setEdit] = useState(null);
  const approved = logbook.filter((l) => l.status === 'Approved').reduce((a, l) => a + l.hours, 0);
  const total = logbook.reduce((a, l) => a + l.hours, 0);
  const target = 960;

  const save = (entry) => {
    update((s) => {
      if (entry.id) Object.assign(s.logbook.find((l) => l.id === entry.id), entry, { status: 'Pending', remarks: '' });
      else s.logbook.push({ ...entry, id: 'L' + Date.now(), status: 'Pending', remarks: '' });
    });
    notify('mentor', 'New logbook entry from Aarav Menon', entry.title);
    toast('Entry submitted to your mentor for review.');
    setEdit(null);
  };

  return (
    <>
      <PageHead eyebrow="Digital logbook" title="Ayurveda Clinical Internship" sub="Nirmaya Integrative Hospital, Bengaluru · Nov 1, 2026 – Apr 30, 2027 · Mentor: Dr. Radhika Varma">
        <button className="btn btn-primary" onClick={() => setEdit({ date: new Date().toISOString().slice(0, 10), title: '', activities: '', procedures: [], hours: 8 })}><Icon n="plus" s={16} /> New entry</button>
      </PageHead>

      <div className="grid g-4" style={{ marginBottom: 24 }}>
        <Stat label="Approved hours" value={approved} icon="check" delta={`of <b>${target}</b> required`} />
        <Stat label="Entries" value={logbook.length} icon="book" delta={`<b>${logbook.filter((l) => l.status === 'Pending').length}</b> awaiting review`} />
        <Stat label="Returned" value={logbook.filter((l) => l.status === 'Returned').length} icon="undo" delta="Needs your changes" />
        <div className="card stat">
          <div className="label"><Icon n="target" s={15} />Completion</div>
          <div className="value tnum">{Math.round((approved / target) * 100)}%</div>
          <div style={{ marginTop: 12 }}><Meter v={(approved / target) * 100} /></div>
        </div>
      </div>

      <div className="timeline">
        {[...logbook].reverse().map((l) => (
          <div key={l.id} className={`tl-item ${l.status.toLowerCase()}`}>
            <div className="box">
              <div className="row between">
                <div><span className="faint" style={{ fontSize: 12 }}>{fmtDate(l.date)} · {l.hours} hrs</span><div style={{ fontWeight: 600, fontSize: 15 }}>{l.title}</div></div>
                <div className="row">
                  <StatusChip s={l.status} />
                  {l.status === 'Returned' && <button className="btn btn-soft btn-sm" onClick={() => setEdit(l)}><Icon n="edit" s={14} />Revise</button>}
                </div>
              </div>
              <p style={{ marginTop: 8, color: 'var(--ink-2)', fontSize: 13.5 }}>{l.activities}</p>
              <div className="row wrap" style={{ gap: 6, marginTop: 10 }}>{l.procedures.map((x) => <span key={x} className="chip">{x}</span>)}</div>
              {l.remarks && <div className="remark"><b>Mentor:</b> {l.remarks}</div>}
            </div>
          </div>
        ))}
      </div>

      {edit && <EntryModal entry={edit} onClose={() => setEdit(null)} onSave={save} />}
    </>
  );
}

function EntryModal({ entry, onClose, onSave }) {
  const [e, setE] = useState({ ...entry, procText: entry.procedures.join(', ') });
  const f = (k) => (ev) => setE({ ...e, [k]: ev.target.value });
  return (
    <Modal onClose={onClose}>
      <div className="modal-h"><div><div className="eyebrow">{entry.id ? 'Revise entry' : 'New entry'}</div><h2>Log your day</h2></div><CloseBtn onClick={onClose} /></div>
      <div className="stack" style={{ gap: 14 }}>
        <div className="grid g-2" style={{ gap: 14 }}>
          <div className="field"><label>Date</label><input className="input" type="date" value={e.date} onChange={f('date')} /></div>
          <div className="field"><label>Hours</label><input className="input" type="number" min="1" max="14" value={e.hours} onChange={f('hours')} /></div>
        </div>
        <div className="field"><label>Title</label><input className="input" value={e.title} onChange={f('title')} placeholder="e.g. Panchakarma unit — Virechana" /></div>
        <div className="field"><label>Activities & reflections</label><textarea className="textarea" value={e.activities} onChange={f('activities')} placeholder="What did you do, observe and learn?" /></div>
        <div className="field"><label>Procedures performed / observed (comma-separated)</label><input className="input" value={e.procText} onChange={f('procText')} placeholder="Abhyanga, Swedana" /></div>
        {entry.remarks && <div className="remark"><b>Mentor asked:</b> {entry.remarks}</div>}
      </div>
      <div className="modal-f">
        <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
        <button className="btn btn-primary" disabled={!e.title || !e.activities}
          onClick={() => onSave({ id: entry.id, date: e.date, title: e.title, activities: e.activities, hours: Number(e.hours), procedures: e.procText.split(',').map((x) => x.trim()).filter(Boolean) })}>
          Submit for review
        </button>
      </div>
    </Modal>
  );
}

/* ============================ CERTIFICATES ============================ */
export function Certificates() {
  const { certs, me, toast } = useMe();
  const mine = Object.entries(certs).filter(([, c]) => c.student === me.name);
  return (
    <>
      <PageHead eyebrow="Digitally signed · QR verifiable" title="Certificates" sub="Every certificate is pushed to your DigiLocker and can be verified publicly." />
      <div className="stack" style={{ gap: 24 }}>
        {mine.map(([id, c]) => (
          <div key={id}>
            <CertificateView id={id} c={c} />
            <div className="row" style={{ marginTop: 14, justifyContent: 'flex-end' }}>
              <button className="btn btn-ghost" onClick={() => { navigator.clipboard?.writeText(`${location.origin}${location.pathname}#/verify/${id}`); toast('Verification link copied'); }}><Icon n="globe" s={16} />Copy verify link</button>
              <button className="btn btn-ghost" onClick={() => go('verify/' + id)}><Icon n="qr" s={16} />Open verification page</button>
              <button className="btn btn-primary" onClick={() => window.print()}><Icon n="download" s={16} />Download PDF</button>
            </div>
          </div>
        ))}
        {mine.length === 0 && <div className="card"><Empty icon="award" title="No certificates yet" sub="Complete an internship to receive one." /></div>}
      </div>
    </>
  );
}
