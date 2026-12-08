// ============================================================
// AyushSetu — mock data (frontend only, no backend)
// ============================================================

export const DISCIPLINES = ['Ayurveda', 'Yoga & Naturopathy', 'Unani', 'Siddha', 'Sowa-Rigpa', 'Homoeopathy'];

// Skill taxonomy: Discipline → Domain → Skill (FR-7)
export const SKILLS = {
  S1: { name: 'Panchakarma Procedures', discipline: 'Ayurveda', domain: 'Kayachikitsa' },
  S2: { name: 'Nadi Pariksha', discipline: 'Ayurveda', domain: 'Diagnostics' },
  S3: { name: 'Rasashastra Formulation', discipline: 'Ayurveda', domain: 'Pharmaceutics' },
  S4: { name: 'Yoga Therapy Protocols', discipline: 'Yoga & Naturopathy', domain: 'Therapeutics' },
  S5: { name: 'Ilaj-bit-Tadbeer', discipline: 'Unani', domain: 'Regimenal Therapy' },
  S6: { name: 'Varmam Therapy', discipline: 'Siddha', domain: 'Therapeutics' },
  S7: { name: 'Homoeopathic Repertorisation', discipline: 'Homoeopathy', domain: 'Case Analysis' },
  S8: { name: 'GMP & Quality Control', discipline: 'Cross-discipline', domain: 'Pharma' },
  S9: { name: 'Clinical Documentation', discipline: 'Cross-discipline', domain: 'Clinical' },
  S10: { name: 'Dravyaguna (Herb Identification)', discipline: 'Ayurveda', domain: 'Pharmacognosy' },
  S11: { name: 'Research Methodology', discipline: 'Cross-discipline', domain: 'Research' },
  S12: { name: 'Naturopathy Hydrotherapy', discipline: 'Yoga & Naturopathy', domain: 'Therapeutics' },
};

export const ORGS = {
  O1: { name: 'Sahyadri Ayurveda Hospital', short: 'SA', type: 'Hospital', city: 'Thrissur', state: 'Kerala', verified: true },
  O2: { name: 'Vanaushadhi Pharma Ltd', short: 'VP', type: 'Pharma', city: 'Pune', state: 'Maharashtra', verified: true },
  O3: { name: 'Prana Wellness Retreat', short: 'PW', type: 'Wellness Centre', city: 'Rishikesh', state: 'Uttarakhand', verified: true },
  O4: { name: 'Nirmaya Integrative Hospital', short: 'NI', type: 'Hospital', city: 'Bengaluru', state: 'Karnataka', verified: true },
  O5: { name: 'Aushadh Herbals', short: 'AH', type: 'Pharma', city: 'Haridwar', state: 'Uttarakhand', verified: true },
  O6: { name: 'National Ayush Research Lab', short: 'NR', type: 'Research Lab', city: 'New Delhi', state: 'Delhi', verified: true },
  O7: { name: 'Hikmat Unani Clinic', short: 'HU', type: 'Hospital', city: 'Hyderabad', state: 'Telangana', verified: true },
  O8: { name: 'Similia Homoeo Care', short: 'SH', type: 'Hospital', city: 'Kolkata', state: 'West Bengal', verified: true },
};

export const POSTINGS = [
  {
    id: 'P1', org: 'O1', title: 'Panchakarma Therapy Intern', type: 'Internship', discipline: 'Ayurveda',
    mode: 'On-site', stipend: 15000, duration: '3 months', seats: 4, deadline: '2026-12-28', status: 'Published', posted: '2 days ago',
    reqs: [{ skill: 'S1', min: 70, weight: 0.5, mandatory: true }, { skill: 'S2', min: 50, weight: 0.3, mandatory: false }, { skill: 'S9', min: 50, weight: 0.2, mandatory: false }],
    about: 'Hands-on rotation in our Panchakarma unit covering Vamana, Virechana, Basti and Nasya under senior vaidyas.',
  },
  {
    id: 'P2', org: 'O2', title: 'Formulation Research Associate', type: 'Job', discipline: 'Ayurveda',
    mode: 'On-site', stipend: 40000, duration: 'Full-time', seats: 2, deadline: '2027-01-05', status: 'Published', posted: '5 days ago',
    reqs: [{ skill: 'S3', min: 60, weight: 0.45, mandatory: true }, { skill: 'S8', min: 50, weight: 0.3, mandatory: false }, { skill: 'S10', min: 60, weight: 0.25, mandatory: false }],
    about: 'Join the R&D team developing classical Rasaushadhi and modern Ayush nutraceutical formulations under GMP.',
  },
  {
    id: 'P3', org: 'O3', title: 'Clinical Yoga Therapist', type: 'Job', discipline: 'Yoga & Naturopathy',
    mode: 'On-site', stipend: 32000, duration: 'Full-time', seats: 3, deadline: '2026-12-31', status: 'Published', posted: '1 week ago',
    reqs: [{ skill: 'S4', min: 70, weight: 0.6, mandatory: true }, { skill: 'S12', min: 50, weight: 0.25, mandatory: false }, { skill: 'S9', min: 40, weight: 0.15, mandatory: false }],
    about: 'Design and deliver therapeutic yoga protocols for lifestyle disorders at a residential wellness retreat.',
  },
  {
    id: 'P4', org: 'O4', title: 'Ayurveda Clinical Intern', type: 'Internship', discipline: 'Ayurveda',
    mode: 'On-site', stipend: 12000, duration: '6 months', seats: 6, deadline: '2026-11-20', status: 'Published', posted: '3 weeks ago',
    reqs: [{ skill: 'S2', min: 55, weight: 0.35, mandatory: false }, { skill: 'S9', min: 60, weight: 0.35, mandatory: true }, { skill: 'S10', min: 50, weight: 0.3, mandatory: false }],
    about: 'OPD and IPD rotation in an integrative hospital with exposure to case-taking and documentation.',
  },
  {
    id: 'P5', org: 'O5', title: 'Quality Control Trainee', type: 'Internship', discipline: 'Ayurveda',
    mode: 'On-site', stipend: 10000, duration: '4 months', seats: 5, deadline: '2027-01-12', status: 'Published', posted: '4 days ago',
    reqs: [{ skill: 'S8', min: 60, weight: 0.6, mandatory: true }, { skill: 'S10', min: 55, weight: 0.4, mandatory: false }],
    about: 'Raw-drug authentication, HPTLC fingerprinting and batch QC in a WHO-GMP certified facility.',
  },
  {
    id: 'P6', org: 'O6', title: 'Junior Research Fellow — Pharmacognosy', type: 'Job', discipline: 'Ayurveda',
    mode: 'Hybrid', stipend: 37000, duration: '2 years', seats: 2, deadline: '2027-01-20', status: 'Published', posted: '6 days ago',
    reqs: [{ skill: 'S11', min: 55, weight: 0.5, mandatory: true }, { skill: 'S10', min: 65, weight: 0.5, mandatory: false }],
    about: 'Contribute to a national monograph project documenting medicinal plants of the Western Ghats.',
  },
  {
    id: 'P7', org: 'O7', title: 'Regimenal Therapy Intern', type: 'Internship', discipline: 'Unani',
    mode: 'On-site', stipend: 9000, duration: '3 months', seats: 3, deadline: '2027-01-02', status: 'Published', posted: '1 day ago',
    reqs: [{ skill: 'S5', min: 60, weight: 0.7, mandatory: true }, { skill: 'S9', min: 40, weight: 0.3, mandatory: false }],
    about: 'Practical training in Hijamah, Dalak and Riyazat under experienced Unani physicians.',
  },
  {
    id: 'P8', org: 'O8', title: 'Homoeopathy Case Analyst', type: 'Job', discipline: 'Homoeopathy',
    mode: 'Remote', stipend: 28000, duration: 'Full-time', seats: 2, deadline: '2027-01-15', status: 'Published', posted: '3 days ago',
    reqs: [{ skill: 'S7', min: 65, weight: 0.7, mandatory: true }, { skill: 'S9', min: 50, weight: 0.3, mandatory: false }],
    about: 'Remote repertorisation and case analysis support for a multi-city homoeopathy clinic network.',
  },
  {
    id: 'P9', org: 'O1', title: 'Kayachikitsa OPD Intern', type: 'Internship', discipline: 'Ayurveda',
    mode: 'On-site', stipend: 8000, duration: '2 months', seats: 4, deadline: '2026-06-01', status: 'Closed', posted: '6 months ago',
    reqs: [{ skill: 'S2', min: 50, weight: 0.5, mandatory: false }, { skill: 'S9', min: 50, weight: 0.5, mandatory: false }],
    about: 'Outpatient general medicine rotation.',
  },
  {
    id: 'P10', org: 'O1', title: 'Shalakya Tantra Resident Intern', type: 'Internship', discipline: 'Ayurveda',
    mode: 'On-site', stipend: 14000, duration: '3 months', seats: 2, deadline: '2027-01-25', status: 'Pending Review', posted: 'Today',
    reqs: [{ skill: 'S1', min: 55, weight: 0.5, mandatory: false }, { skill: 'S9', min: 55, weight: 0.5, mandatory: true }],
    about: 'ENT and ophthalmology Kriyakalpa procedures — Tarpana, Putapaka, Nasya.',
  },
];

// Students (current user = ST1)
export const STUDENTS = [
  { id: 'ST1', name: 'Aarav Menon', initials: 'AM', degree: 'BAMS', discipline: 'Ayurveda', year: 'Final Year', cgpa: 8.4, college: 'Govt. Ayurveda Medical College', city: 'Bengaluru', state: 'Karnataka', prefs: ['Bengaluru', 'Thrissur', 'Pune'], verified: true, enrol: 'GAMC/BAMS/2021/118',
    skills: { S1: 78, S2: 64, S3: 42, S4: 55, S8: 35, S9: 72, S10: 81, S11: 58 } },
  { id: 'ST2', name: 'Diya Sharma', initials: 'DS', degree: 'BAMS', discipline: 'Ayurveda', year: 'Intern', cgpa: 8.9, college: 'Govt. Ayurveda Medical College', city: 'Bengaluru', state: 'Karnataka', prefs: ['Thrissur', 'Bengaluru'], verified: true,
    skills: { S1: 86, S2: 74, S9: 81, S10: 70, S3: 55 } },
  { id: 'ST3', name: 'Mohammed Faizan', initials: 'MF', degree: 'BUMS', discipline: 'Unani', year: 'Final Year', cgpa: 8.1, college: 'Nizamia Tibbia College', city: 'Hyderabad', state: 'Telangana', prefs: ['Hyderabad'], verified: true,
    skills: { S5: 82, S9: 66, S11: 50 } },
  { id: 'ST4', name: 'Kavya Iyer', initials: 'KI', degree: 'BAMS', discipline: 'Ayurveda', year: 'Intern', cgpa: 7.6, college: 'Vaidyaratnam Ayurveda College', city: 'Thrissur', state: 'Kerala', prefs: ['Thrissur', 'Kochi'], verified: true,
    skills: { S1: 72, S2: 81, S9: 60, S10: 66 } },
  { id: 'ST5', name: 'Rohan Kulkarni', initials: 'RK', degree: 'BNYS', discipline: 'Yoga & Naturopathy', year: 'Final Year', cgpa: 8.2, college: 'SDM College of Naturopathy', city: 'Ujire', state: 'Karnataka', prefs: ['Rishikesh', 'Bengaluru'], verified: true,
    skills: { S4: 88, S12: 74, S9: 58 } },
  { id: 'ST6', name: 'Sneha Pillai', initials: 'SP', degree: 'BAMS', discipline: 'Ayurveda', year: 'Final Year', cgpa: 8.7, college: 'Govt. Ayurveda Medical College', city: 'Bengaluru', state: 'Karnataka', prefs: ['Pune', 'Bengaluru'], verified: true,
    skills: { S3: 79, S8: 68, S10: 77, S11: 62 } },
  { id: 'ST7', name: 'Arjun Nair', initials: 'AN', degree: 'BAMS', discipline: 'Ayurveda', year: 'Intern', cgpa: 7.2, college: 'Govt. Ayurveda College', city: 'Thiruvananthapuram', state: 'Kerala', prefs: ['Thrissur'], verified: true,
    skills: { S1: 64, S2: 58, S9: 52 } },
  { id: 'ST8', name: 'Meera Joshi', initials: 'MJ', degree: 'BHMS', discipline: 'Homoeopathy', year: 'Final Year', cgpa: 8.5, college: 'Govt. Homoeopathic Medical College', city: 'Kolkata', state: 'West Bengal', prefs: ['Kolkata', 'Remote'], verified: true,
    skills: { S7: 84, S9: 70 } },
  { id: 'ST9', name: 'Ishaan Reddy', initials: 'IR', degree: 'BAMS', discipline: 'Ayurveda', year: 'Final Year', cgpa: 8.0, college: 'Govt. Ayurveda Medical College', city: 'Bengaluru', state: 'Karnataka', prefs: ['Thrissur', 'Bengaluru'], verified: false, enrol: 'GAMC/BAMS/2021/141',
    skills: { S1: 74, S2: 60, S9: 55 } },
  { id: 'ST10', name: 'Fathima Zahra', initials: 'FZ', degree: 'BAMS', discipline: 'Ayurveda', year: '3rd Year', cgpa: 8.8, college: 'Govt. Ayurveda Medical College', city: 'Bengaluru', state: 'Karnataka', prefs: ['Bengaluru'], verified: false, enrol: 'GAMC/BAMS/2022/027',
    skills: { S2: 62, S10: 70 } },
  { id: 'ST11', name: 'Nikhil Hegde', initials: 'NH', degree: 'BAMS', discipline: 'Ayurveda', year: 'Final Year', cgpa: 7.9, college: 'Govt. Ayurveda Medical College', city: 'Bengaluru', state: 'Karnataka', prefs: ['Pune'], verified: false, enrol: 'GAMC/BAMS/2021/093',
    skills: { S3: 61, S8: 58 } },
];

// Application lifecycle (state machine, section 4)
export const FLOW = ['Submitted', 'SkillVerified', 'Shortlisted', 'InterviewScheduled', 'Offered', 'Accepted', 'OngoingInternship', 'Completed'];
export const STATE_LABEL = {
  Draft: 'Draft', Submitted: 'Submitted', SkillVerified: 'Skill-Verified', Shortlisted: 'Shortlisted',
  InterviewScheduled: 'Interview', Offered: 'Offered', Accepted: 'Accepted', OngoingInternship: 'Ongoing',
  Completed: 'Completed', Rejected: 'Rejected', Withdrawn: 'Withdrawn', Declined: 'Declined', Terminated: 'Terminated',
};
export const TERMINAL_BAD = ['Rejected', 'Withdrawn', 'Declined', 'Terminated'];

export const APPLICATIONS = [
  { id: 'A1', student: 'ST1', posting: 'P4', status: 'OngoingInternship', applied: '2026-10-02', history: ['Submitted', 'SkillVerified', 'Shortlisted', 'InterviewScheduled', 'Offered', 'Accepted', 'OngoingInternship'] },
  { id: 'A2', student: 'ST1', posting: 'P1', status: 'Offered', applied: '2026-11-21', offerExpiry: '2026-12-14' },
  { id: 'A3', student: 'ST1', posting: 'P6', status: 'InterviewScheduled', applied: '2026-11-28', interview: 'Dec 12, 2026 · 11:00 AM · Video (Jitsi)' },
  { id: 'A4', student: 'ST1', posting: 'P9', status: 'Completed', applied: '2026-04-10', cert: 'AYS-26-7F3K9Q' },
  // others (recruiter / TPO views)
  { id: 'A5', student: 'ST2', posting: 'P1', status: 'Shortlisted', applied: '2026-11-22' },
  { id: 'A6', student: 'ST4', posting: 'P1', status: 'SkillVerified', applied: '2026-11-24' },
  { id: 'A7', student: 'ST7', posting: 'P1', status: 'Submitted', applied: '2026-12-01' },
  { id: 'A8', student: 'ST6', posting: 'P2', status: 'Submitted', applied: '2026-12-03' },
  { id: 'A9', student: 'ST9', posting: 'P1', status: 'Submitted', applied: '2026-12-05' },
  { id: 'A10', student: 'ST2', posting: 'P4', status: 'OngoingInternship', applied: '2026-05-10' },
];

export const LOGBOOK = [
  { id: 'L1', date: '2026-11-03', title: 'OPD orientation & case-taking', activities: 'Observed 14 OPD cases in Kayachikitsa. Practised Ashtavidha Pariksha on 4 patients under supervision.', procedures: ['Ashtavidha Pariksha'], hours: 7, status: 'Approved', remarks: 'Good start — documentation is thorough.' },
  { id: 'L2', date: '2026-11-10', title: 'Nadi Pariksha practicum', activities: 'Assessed Nadi on 9 patients; compared findings with consultant notes. Prakriti assessment for 3 IPD admissions.', procedures: ['Nadi Pariksha', 'Prakriti Assessment'], hours: 8, status: 'Approved', remarks: 'Correlation with consultant findings improving. Keep it up.' },
  { id: 'L3', date: '2026-11-17', title: 'IPD rounds — Amavata ward', activities: 'Daily rounds with consultant. Prepared case sheets for 5 Amavata patients, tracked Valuka Sweda response.', procedures: ['Valuka Sweda (observed)', 'Case sheet'], hours: 9, status: 'Approved', remarks: '' },
  { id: 'L4', date: '2026-11-24', title: 'Pharmacy & Dravyaguna garden', activities: 'Identified 22 medicinal plants in the hospital garden; assisted in Kashaya preparation in the in-house pharmacy.', procedures: ['Kashaya Kalpana'], hours: 6, status: 'Returned', remarks: 'Please add botanical names and the Kashaya ratio used.' },
  { id: 'L5', date: '2026-12-01', title: 'Integrative diabetes clinic', activities: 'Co-managed 6 Madhumeha patients with the endocrinology team; recorded HbA1c and diet charts.', procedures: ['Diet counselling', 'Case follow-up'], hours: 8, status: 'Pending', remarks: '' },
];

export const CERTIFICATES = {
  'AYS-26-7F3K9Q': { student: 'Aarav Menon', degree: 'BAMS', college: 'Govt. Ayurveda Medical College, Bengaluru', program: 'Kayachikitsa OPD Intern', org: 'Sahyadri Ayurveda Hospital, Thrissur', period: 'Apr 15 – Jun 14, 2026', hours: 312, grade: 'A', issued: 'Jun 20, 2026', skills: ['Nadi Pariksha', 'Clinical Documentation'] },
  'AYS-26-2M8XQ1': { student: 'Diya Sharma', degree: 'BAMS', college: 'Govt. Ayurveda Medical College, Bengaluru', program: 'Panchakarma Therapy Intern', org: 'Sahyadri Ayurveda Hospital, Thrissur', period: 'Jan 05 – Apr 04, 2026', hours: 468, grade: 'A+', issued: 'Apr 10, 2026', skills: ['Panchakarma Procedures', 'Clinical Documentation'] },
};

export const ORG_QUEUE = [
  { id: 'Q1', name: 'Dhanvantari Nutraceuticals Pvt Ltd', type: 'Pharma', city: 'Ahmedabad, Gujarat', gst: '24AAKCD4821M1Z6', cin: 'U24230GJ2019PTC109834', licence: 'Ayush Drug Lic. 25D/AY/2021/112', submitted: '2 days ago', checks: { gst: true, cin: true, licence: true } },
  { id: 'Q2', name: 'Shanti Yoga & Nature Cure Centre', type: 'Wellness Centre', city: 'Mysuru, Karnataka', gst: '29ABHFS7712K1Z2', cin: '—', licence: 'Clinical Est. Reg. KA/MYS/2020/448', submitted: '3 days ago', checks: { gst: true, cin: null, licence: true } },
  { id: 'Q3', name: 'QuickCare Herbal Jobs', type: 'Recruitment Agency', city: 'Unknown', gst: '07ZZZZZ0000Z1Z0', cin: 'Not provided', licence: 'Not provided', submitted: '5 hours ago', checks: { gst: false, cin: false, licence: false } },
  { id: 'Q4', name: 'Siddha Vaidya Sala', type: 'Hospital', city: 'Madurai, Tamil Nadu', gst: '33AADFS2210P1ZQ', cin: '—', licence: 'Hospital Reg. TN/MDU/2018/091', submitted: '1 day ago', checks: { gst: true, cin: null, licence: true } },
];

export const GRIEVANCES = [
  { id: 'G-1042', by: 'Student · Lucknow', subject: 'Posting asked for a ₹5,000 "registration fee"', against: 'QuickCare Herbal Jobs', status: 'Investigating', age: '6 h' },
  { id: 'G-1039', by: 'Student · Jaipur', subject: 'Offer letter not received after acceptance', against: 'Aushadh Herbals', status: 'Open', age: '1 d' },
  { id: 'G-1031', by: 'TPO · Bhopal', subject: 'Stipend amount differs from posting', against: 'Prana Wellness Retreat', status: 'Resolved', age: '4 d' },
];

// National analytics (FR-31)
export const STATE_EMPLOYABILITY = [
  { state: 'Kerala', v: 78 }, { state: 'Karnataka', v: 72 }, { state: 'Maharashtra', v: 69 },
  { state: 'Gujarat', v: 64 }, { state: 'Uttarakhand', v: 61 }, { state: 'Tamil Nadu', v: 59 },
  { state: 'Uttar Pradesh', v: 47 }, { state: 'Madhya Pradesh', v: 44 }, { state: 'Bihar', v: 36 },
];
export const DEMAND_TREND = [
  { m: 'Jan', v: 1820 }, { m: 'Feb', v: 1950 }, { m: 'Mar', v: 2240 }, { m: 'Apr', v: 2110 }, { m: 'May', v: 2380 },
  { m: 'Jun', v: 2620 }, { m: 'Jul', v: 2540 }, { m: 'Aug', v: 2910 }, { m: 'Sep', v: 3180 }, { m: 'Oct', v: 3420 },
  { m: 'Nov', v: 3760 }, { m: 'Dec', v: 4050 },
];
// skill-gap = demand index − supply index (0–100, higher = bigger shortage)
export const HEAT_COLS = ['Clinical', 'Pharma / GMP', 'Research', 'Therapy', 'Diagnostics'];
export const HEAT_ROWS = [
  { d: 'Ayurveda', v: [34, 71, 58, 42, 29] },
  { d: 'Yoga & Naturopathy', v: [22, 18, 49, 63, 15] },
  { d: 'Unani', v: [46, 52, 67, 38, 41] },
  { d: 'Siddha', v: [51, 60, 72, 55, 44] },
  { d: 'Sowa-Rigpa', v: [64, 58, 81, 49, 62] },
  { d: 'Homoeopathy', v: [27, 44, 53, 21, 36] },
];

// ============================================================
// Matching engine (FR-20, FR-22, FR-24)
// Match = 0.6·SkillFit + 0.15·AcademicFit + 0.15·LocationPref + 0.10·Availability
// ============================================================
export function computeMatch(student, posting) {
  const org = ORGS[posting.org];
  const matched = [], missing = [];
  let skillFit = 0, eligible = true;
  for (const r of posting.reqs) {
    const s = student.skills[r.skill] || 0;
    // meeting the minimum earns 75%; proficiency above it earns the rest
    const ratio = s >= r.min ? 0.75 + 0.25 * ((s - r.min) / (100 - r.min)) : 0.75 * (s / r.min);
    skillFit += r.weight * ratio * 100;
    if (s >= r.min) matched.push({ ...r, score: s });
    else {
      missing.push({ ...r, score: s });
      if (r.mandatory) eligible = false;
    }
  }
  const disciplineBonus = student.discipline === posting.discipline ? 1 : 0.6;
  const academicFit = Math.round(Math.min(100, (student.cgpa / 10) * 100 * disciplineBonus));
  const locationPref = posting.mode === 'Remote' || student.prefs.includes(org.city) || student.prefs.includes('Remote') ? 100
    : student.state === org.state ? 70 : 40;
  const availability = student.year === 'Final Year' || student.year === 'Intern' ? 100 : 60;
  const score = Math.round(0.6 * skillFit + 0.15 * academicFit + 0.15 * locationPref + 0.1 * availability);
  return { score, skillFit: Math.round(skillFit), academicFit: Math.round(academicFit), locationPref, availability, matched, missing, eligible };
}

// Deterministic pseudo-QR pattern for certificate IDs
export function qrPattern(id) {
  let h = 2166136261;
  for (const c of id) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  const n = 21, cells = [];
  const finder = (r, c) => {
    const inBox = (r0, c0) => r >= r0 && r < r0 + 7 && c >= c0 && c < c0 + 7;
    for (const [r0, c0] of [[0, 0], [0, 14], [14, 0]]) {
      if (inBox(r0, c0)) {
        const rr = r - r0, cc = c - c0;
        return rr === 0 || rr === 6 || cc === 0 || cc === 6 || (rr >= 2 && rr <= 4 && cc >= 2 && cc <= 4) ? 1 : 0;
      }
    }
    return -1;
  };
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
    const f = finder(r, c);
    if (f !== -1) { cells.push(f); continue; }
    h ^= h << 13; h ^= h >>> 17; h ^= h << 5;
    cells.push((h >>> 0) % 100 < 46 ? 1 : 0);
  }
  return cells;
}

export const inr = (n) => '₹' + n.toLocaleString('en-IN');
export const fmtDate = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
