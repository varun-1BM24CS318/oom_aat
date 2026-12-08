import { useState, useEffect, useRef } from 'react';
import { Icon } from './ui';
import { useStore, go } from './store';

export const MENUS = {
  student: {
    user: { name: 'Aarav Menon', sub: 'BAMS · Final Year', initials: 'AM' },
    items: [
      ['dashboard', 'Overview', 'home'], ['skills', 'Skill Profile', 'spark'], ['opportunities', 'Opportunities', 'search'],
      ['applications', 'Applications', 'file'], ['logbook', 'Logbook', 'book'], ['certificates', 'Certificates', 'award'],
    ],
  },
  recruiter: {
    user: { name: 'Dr. Vinod Krishnan', sub: 'HR Head · Sahyadri Ayurveda', initials: 'VK' },
    items: [['dashboard', 'Overview', 'home'], ['postings', 'My Postings', 'brief'], ['candidates', 'Matched Candidates', 'users']],
  },
  tpo: {
    user: { name: 'Prof. Shalini Rao', sub: 'TPO · Govt. Ayurveda Medical College', initials: 'SR' },
    items: [['dashboard', 'Overview', 'home'], ['students', 'Student Verification', 'user'], ['approvals', 'Application Approvals', 'check']],
  },
  mentor: {
    user: { name: 'Dr. Radhika Varma', sub: 'Mentor · Nirmaya Integrative Hospital', initials: 'RV' },
    items: [['dashboard', 'Logbook Review', 'book'], ['endorsements', 'Skill Endorsements', 'thumb'], ['evaluation', 'Final Evaluation', 'award']],
  },
  ministry: {
    user: { name: 'Shri A. K. Verma', sub: 'Deputy Secretary · Ministry of Ayush', initials: 'AV' },
    items: [
      ['dashboard', 'National Analytics', 'chart'], ['organizations', 'Organizations', 'building'],
      ['moderation', 'Posting Moderation', 'flag'], ['taxonomy', 'Skill Taxonomy', 'layers'], ['grievances', 'Grievances', 'alert'],
    ],
  },
};

export default function Shell({ role, page, children }) {
  const store = useStore();
  const menu = MENUS[role];
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const notifs = store.notifs[role];
  const unread = notifs.filter((n) => !n.read).length;

  useEffect(() => {
    const on = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    document.addEventListener('mousedown', on);
    return () => document.removeEventListener('mousedown', on);
  }, []);

  const counts = {
    'student:logbook': store.logbook.filter((l) => l.status === 'Returned').length,
    'tpo:students': store.students.filter((s) => !s.verified).length,
    'tpo:approvals': store.apps.filter((a) => a.status === 'Submitted').length,
    'mentor:dashboard': store.logbook.filter((l) => l.status === 'Pending').length,
    'mentor:endorsements': store.endorseReqs.length,
    'ministry:organizations': store.orgQueue.length,
    'ministry:moderation': store.postings.filter((p) => p.status === 'Pending Review').length,
  };

  return (
    <div className="app">
      <aside className="sidebar">
        <a className="brand" href="#/"><span className="brand-mark"><Icon n="leaf" s={18} /></span>AyushSetu</a>
        <div className="side-label">Menu</div>
        {menu.items.map(([k, label, icon]) => (
          <button key={k} className={`side-link ${page === k ? 'active' : ''}`} onClick={() => go(`app/${role}/${k}`)}>
            <Icon n={icon} s={17} />{label}
            {counts[`${role}:${k}`] > 0 && <span className="count">{counts[`${role}:${k}`]}</span>}
          </button>
        ))}
        <div className="side-label">Switch portal</div>
        {Object.keys(MENUS).filter((r) => r !== role).map((r) => (
          <button key={r} className="side-link" style={{ fontSize: 13, padding: '6px 12px' }} onClick={() => go(`app/${r}/dashboard`)}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--faint)' }} />
            {{ student: 'Student', recruiter: 'Recruiter', tpo: 'College TPO', mentor: 'Mentor', ministry: 'Ministry Admin' }[r]}
          </button>
        ))}
        <div className="side-foot">
          <div className="user-pill">
            <span className="avatar">{menu.user.initials}</span>
            <div style={{ minWidth: 0 }}><b>{menu.user.name}</b><span>{menu.user.sub}</span></div>
          </div>
          <button className="btn btn-ghost btn-sm" style={{ width: '100%', marginTop: 12 }} onClick={() => go('')}><Icon n="logout" s={14} /> Sign out</button>
        </div>
      </aside>

      <div className="main">
        <div className="topbar">
          <label className="search">
            <Icon n="search" s={16} />
            <input placeholder={role === 'student' ? 'Search postings, skills, organizations…' : 'Search…'}
              onKeyDown={(e) => { if (e.key === 'Enter' && role === 'student') { sessionStorage.setItem('q', e.target.value); go('app/student/opportunities'); } }} />
          </label>
          <div className="top-actions">
            <select className="lang" aria-label="Language" defaultValue="en" onChange={() => store.toast('Language preference saved (demo)', 'globe')}>
              <option value="en">English</option><option>हिन्दी</option><option>ಕನ್ನಡ</option><option>தமிழ்</option><option>മലയാളം</option><option>বাংলা</option>
            </select>
            <div ref={ref} style={{ position: 'relative' }}>
              <button className="icon-btn" aria-label="Notifications" onClick={() => setOpen(!open)}>
                <Icon n="bell" s={18} />{unread > 0 && <span className="badge" />}
              </button>
              {open && (
                <div className="notif-panel">
                  <div className="row between" style={{ padding: '8px 12px' }}>
                    <b>Notifications</b>
                    <button className="muted" style={{ fontSize: 12.5 }} onClick={() => store.update((s) => s.notifs[role].forEach((n) => { n.read = true; }))}>Mark all read</button>
                  </div>
                  {notifs.slice(0, 6).map((n, i) => (
                    <div key={i} className={`notif ${n.read ? 'read' : ''}`}>
                      <span className="nd" />
                      <div><b style={{ fontWeight: 550 }}>{n.t}</b><div className="muted" style={{ fontSize: 12 }}>{n.s}</div></div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <span className="avatar">{menu.user.initials}</span>
          </div>
        </div>
        <main className="page" key={role + page}>{children}</main>
      </div>
    </div>
  );
}
