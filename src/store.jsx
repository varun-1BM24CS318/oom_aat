import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { APPLICATIONS, LOGBOOK, POSTINGS, STUDENTS, CERTIFICATES, ORG_QUEUE, GRIEVANCES } from './data';

const Ctx = createContext(null);
export const useStore = () => useContext(Ctx);

const clone = (x) => JSON.parse(JSON.stringify(x));

const initialNotifs = {
  student: [
    { t: 'Offer received from Sahyadri Ayurveda Hospital', s: 'Panchakarma Therapy Intern · respond by Dec 14', read: false },
    { t: 'Interview scheduled — National Ayush Research Lab', s: 'Dec 12, 11:00 AM · Video', read: false },
    { t: 'Logbook entry returned with remarks', s: 'Pharmacy & Dravyaguna garden', read: true },
  ],
  recruiter: [
    { t: '3 new skill-verified applicants', s: 'Panchakarma Therapy Intern', read: false },
    { t: 'Posting submitted for moderation', s: 'Shalakya Tantra Resident Intern', read: true },
  ],
  tpo: [
    { t: '3 students awaiting enrolment verification', s: 'BAMS 2021 & 2022 batches', read: false },
    { t: 'Aarav Menon received an offer', s: 'Sahyadri Ayurveda Hospital', read: false },
  ],
  ministry: [
    { t: '4 organizations awaiting verification', s: 'Oldest: 3 days', read: false },
    { t: 'Grievance flagged as potential fraud', s: 'G-1042 · registration fee demand', read: false },
  ],
  mentor: [
    { t: 'New logbook entry from Aarav Menon', s: 'Integrative diabetes clinic', read: false },
  ],
};

export function StoreProvider({ children }) {
  const [state, setState] = useState(() => ({
    apps: clone(APPLICATIONS),
    logbook: clone(LOGBOOK),
    postings: clone(POSTINGS),
    students: clone(STUDENTS),
    certs: clone(CERTIFICATES),
    orgQueue: clone(ORG_QUEUE),
    grievances: clone(GRIEVANCES),
    notifs: clone(initialNotifs),
    endorseReqs: [
      { id: 'E1', student: 'ST1', skill: 'S2', note: 'Assessed Nadi on 9 patients during IPD rounds.' },
      { id: 'E2', student: 'ST1', skill: 'S9', note: 'Maintained case sheets for Amavata ward.' },
      { id: 'E3', student: 'ST2', skill: 'S1', note: 'Assisted in 40+ Panchakarma procedures.' },
    ],
  }));
  const [toasts, setToasts] = useState([]);

  const update = useCallback((fn) => setState((s) => { const n = clone(s); fn(n); return n; }), []);

  const toast = useCallback((msg, icon = 'check') => {
    const id = Math.random().toString(36).slice(2);
    setToasts((t) => [...t, { id, msg, icon }]);
    setTimeout(() => setToasts((t) => t.map((x) => (x.id === id ? { ...x, out: true } : x))), 3200);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3500);
  }, []);

  const notify = useCallback((role, t, s) => update((n) => { n.notifs[role].unshift({ t, s, read: false }); }), [update]);

  return <Ctx.Provider value={{ ...state, update, toast, toasts, notify }}>{children}</Ctx.Provider>;
}

// Tiny hash router
export function useHashRoute() {
  const get = () => window.location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  const [parts, setParts] = useState(get);
  useEffect(() => {
    const on = () => { setParts(get()); window.scrollTo({ top: 0 }); };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return parts;
}
export const go = (path) => { window.location.hash = '/' + path; };
