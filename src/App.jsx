import { useHashRoute } from './store';
import { Toasts } from './ui';
import { PointerFX, Aurora } from './fx';
import Landing from './Landing';
import Shell, { MENUS } from './Shell';
import Verify from './pages/Verify';
import * as Student from './pages/Student';
import * as Recruiter from './pages/Recruiter';
import * as Tpo from './pages/Tpo';
import * as Mentor from './pages/Mentor';
import * as Ministry from './pages/Ministry';

const PAGES = {
  student: { dashboard: Student.Dashboard, skills: Student.Skills, opportunities: Student.Opportunities, applications: Student.Applications, logbook: Student.Logbook, certificates: Student.Certificates },
  recruiter: { dashboard: Recruiter.Dashboard, postings: Recruiter.Postings, candidates: Recruiter.Candidates },
  tpo: { dashboard: Tpo.Dashboard, students: Tpo.Students, approvals: Tpo.Approvals },
  mentor: { dashboard: Mentor.Review, endorsements: Mentor.Endorsements, evaluation: Mentor.Evaluation },
  ministry: { dashboard: Ministry.Analytics, organizations: Ministry.Organizations, moderation: Ministry.Moderation, taxonomy: Ministry.Taxonomy, grievances: Ministry.Grievances },
};

export default function App() {
  const [root, role, page = 'dashboard', ...rest] = useHashRoute();
  let view = <Landing />;
  if (root === 'verify') view = <Verify initial={role} />;
  else if (root === 'app' && MENUS[role]) {
    const Page = PAGES[role][page] || PAGES[role].dashboard;
    view = <Shell role={role} page={PAGES[role][page] ? page : 'dashboard'}><Page param={rest[0]} /></Shell>;
  }
  return <><Aurora calm={root === 'app'} />{view}<Toasts /><PointerFX /></>;
}
