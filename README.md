# LittleBloom · CSE 412

A preschool learning project with separate pages for each feature. Child details remain at the top of the parent dashboard. Parent login and registration are scheduled for the final stage.

## Run locally

Install Node.js 22 or newer. Extract the project ZIP, then open the extracted folder containing package.json in a terminal.

```sh
npm install
npm run dev
```

Open the Local URL printed by Vite.

Optional Express development API in a second terminal:

```sh
npm run server
```

The Vite development server proxies /api to Express on port 3001. The API currently exposes only a health check. The hosted preview serves the React frontend; a separate Node.js hosting service will be needed for the future Express API.

## Stack and file structure

React and CSS build the interface. React Router renders separate pages. Node.js and Express provide the API scaffold. Supabase is planned for parent authentication and PostgreSQL storage.

- src/App.jsx: route definitions only, navigation focus, and global feedback.
- src/pages/: one React component file per page.
- src/components/: shared layouts, controls, charts, and activity components.
- src/context/LearningContext.jsx: shared progress, child details, report period, and browser persistence.
- src/data/lessons.js: introductory lesson content.
- src/model.js: scoring and reporting rules.
- server/index.js: Express API scaffold.

## Separate pages

| URL suffix | Page | Source file |
| --- | --- | --- |
| #/ | Parent dashboard: child details, summary, and links | src/pages/DashboardPage.jsx |
| #/progress | Subject progress and time/accuracy chart | src/pages/ProgressPage.jsx |
| #/progress/letters | Individual subject details; also numbers and shapes | src/pages/SkillProgressPage.jsx |
| #/insights | Needs-practice suggestions | src/pages/InsightsPage.jsx |
| #/activity | Practice history and subject filter | src/pages/ActivityPage.jsx |
| #/learn | Child home: choose a learning subject | src/pages/ChildHomePage.jsx |
| #/learn/letters | Learning page; also numbers and shapes | src/pages/LearningPage.jsx |
| #/practice | Choose a practice subject | src/pages/PracticeHomePage.jsx |
| #/practice/letters | Scored practice page; also numbers and shapes | src/pages/PracticePage.jsx |
| #/settings | Preview settings and reset | src/pages/SettingsPage.jsx |
| #/help | Explanation of progress and suggestions | src/pages/HelpPage.jsx |

Hash routes support bookmarks, browser Back/Forward, and direct-page refresh on static hosting. Each destination replaces the current page instead of scrolling down a single dashboard. Small child-info editing and reset confirmation dialogs remain dialogs.

## Current preview behavior

Parent dashboard contains only the child information, a summary, and navigation to detailed pages. Learning and practice use a separate child layout with large controls. A completed practice updates the same child data used by the parent progress, insights, and activity pages. Child name and age remain editable on the dashboard; there is no separate child profile page.

Sample records are labeled Sample. New practice results and child edits persist in this browser through localStorage. No real parent account or live Supabase database is connected. Each learning subject currently contains three introductory examples; exploring these previews does not mark a full lesson complete. Completed-lesson counts begin with sample data.

## Calculation rules

- Practice accuracy = correct first answers / total answered questions in the selected period.
- A skill needs at least 10 answers across 2 completed sessions before a suggestion is assessed.
- Below 70% suggests extra practice; 70–84% shows growing confidence; 85% or more celebrates strong practice.
- The lowest-scoring eligible skill is suggested. Without enough data, a practice is offered without asserting a weakness.
- Lesson counts are all-time. Practice and time metrics follow the selected 7/14/30-day period.
- These suggestions describe practice performance, not development or clinical ability.
- Quick-practice duration is elapsed minutes rounded up, combined with sample-session durations in reports.

## Checks

```sh
npm test
npm run build
```

## Remaining work

Expand the lesson and question collections, connect the Express API to Supabase with authenticated per-parent access and database row-level security, then implement the parent login/registration pages. Keep secret or service-role keys out of the frontend. No Supabase keys are needed to run the current demo.

## Menu navigation correction

Only the selected route is mounted in the page viewport. The document frame does not scroll; long content scrolls within the selected page. Scrolling never changes the route or opens another page. The dashboard contains child information and summary metrics. Progress, insights, and activity are opened through the navigation menu; their shortcut cards have been removed from the dashboard.
