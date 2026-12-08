# AyushSetu — Frontend Prototype (SIH26044)

Academia–Industry Portal for Skill Mapping, Internships and Placement (Ministry of Ayush).
Frontend only, built with React + Vite. All data is mock data held in memory, and a page refresh resets it.

## Run
```bash
npm install
npm run dev        # opens http://localhost:5173
```
Build: `npm run build` (output goes to `dist/`).

## Portals (pick one on the landing page, or switch from the sidebar)
| Role | Screens |
|---|---|
| Student | Overview, Skill Profile (timed and proctored assessment, declare a skill), Opportunities (filters, match breakdown, eligibility check, apply), Applications (lifecycle tracker, accept/decline offer), Logbook, Certificates |
| Recruiter | Hiring funnel, My Postings (create a posting with skill requirements and moderation checks), Matched Candidates (ranked; shortlist, interview, offer, reject) |
| College TPO | Placement overview, student enrolment verification, application approvals |
| Mentor | Logbook review (approve or return), skill endorsements, final rubric evaluation that issues a certificate |
| Ministry Admin | National analytics (trend, state bars, skill-gap heatmap), organization verification, posting moderation, skill taxonomy, grievances |
| Public | `#/verify` certificate verification (sample IDs: AYS-26-7F3K9Q, AYS-26-2M8XQ1) |

The match score follows FR-20: `0.6·SkillFit + 0.15·AcademicFit + 0.15·LocationPref + 0.10·Availability` (see `src/data.js`).

## Structure
```
src/
  data.js        mock data and the matching engine
  store.jsx      shared state, toasts, notifications, hash router
  ui.jsx         icons, rings, modals, drawer, charts, QR code
  Landing.jsx    landing page
  Shell.jsx      sidebar and top bar
  pages/         Student, Recruiter, Tpo, Mentor, Ministry, Verify
```
