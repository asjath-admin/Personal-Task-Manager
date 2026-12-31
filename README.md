# Personal Task Manager

A simple React and TypeScript coursework app with demo login and in-memory task management.

## Setup
Use Node.js 22 (22.13 or newer) and npm. Run `npm ci`, then `npm run dev`. Open the local URL printed by Vite.

## Demo login
Email: `student@example.com` · Password: `demo123`.
These are public fake credentials. Do not enter a real password.

## Features
- Overview with task counts and upcoming tasks.
- Task list with title search, status and priority filters, and sorting.
- Add, view, edit, complete and delete tasks with delete confirmation.
- Shared controlled task form with inline validation.
- Protected routes, demo token and logout.
- Loading, fetch error with retry, empty and not-found states.
- Responsive layout and keyboard navigation.

Tasks are sample data and changes reset when the page is refreshed. Authentication is simulated.

## Commands
- `npm run dev`: development server.
- `npm test`: Vitest unit/component tests, configured in vite.config.ts with React Testing Library and jsdom.
- `npm run build`: strict TypeScript check and production build.
- `npm run preview`: preview the built app.
- `npm run test:e2e`: Playwright browser workflows and screenshots. Install Google Chrome first; the test configuration uses its Chrome channel.

## Data and architecture
`public/data/tasks.json` holds 12 sample records. Each has id, title, description, dueDate, priority and status. The service fetches it using the Vite base URL and checks HTTP status and data shape. Zustand holds tasks and authentication; local state holds forms and filters. See [implementation notes](docs/implementation.md) for component reuse, routes and security decisions.

## Screenshots
![Dashboard](evidence/graphite/screenshots/overview-1280.png)
![Mobile overview](evidence/graphite/screenshots/overview-375.png)
![Task form](evidence/graphite/screenshots/add-1280.png)

## Deployment
Repository: https://github.com/asjath-admin/Personal-Task-Manager

GitHub Pages URL: https://asjath-admin.github.io/Personal-Task-Manager/

The workflow runs tests and builds before deployment. HashRouter handles sub-routes on static hosting. Deployment verification is recorded in evidence/reports/deployment.md; the URL alone is not proof of successful deployment.

## Evidence
Screenshots: `evidence/screenshots/`. Reports: `evidence/reports/`. Evidence source and PDF: `evidence/`. Student details are omitted at the user's request. Read the evidence status report for any outstanding manual requirements.

## Reflection

AI-assisted technical draft: review and personalise before submission.

The Personal Task Manager was built to demonstrate the main parts of a client-side application in a familiar domain. A task has a title, description, due date, priority and status, so the same records support forms, filtering, detail views and useful dashboard counts. Keeping the scope small makes the behaviour easier to check and explain.

Separating shared task data from temporary interface state was an important design decision. Zustand holds the task collection and authentication state, while search terms, form fields and confirmation visibility remain local. The service layer handles the JSON request and validates its response. This keeps network concerns separate from the page components and gives loading and failure states a clear place in the design.

One technical issue encountered during implementation was dependency compatibility. The first testing-library installation did not match the selected Vitest version. The dependencies were aligned, tests were rerun, and the final recorded audit reported no vulnerabilities. Another practical concern was static hosting. Hash-based routing and the repository base path allow direct task links and refreshes to work on GitHub Pages.

Testing provides evidence beyond screenshots. Unit and component checks exercise validation, fetching, mutations and authentication state. Browser workflows check real navigation, task operations, responsive layouts and request retries. Accessibility automation adds useful feedback, although a high score cannot replace manual keyboard testing or careful review of error messages.

With more time, useful improvements would include task persistence, more comprehensive date validation, additional keyboard checks around deletion and wider browser coverage. Persistence would also need a clear reset option for a shared computer.

Authentication deliberately remains a simulation. Session storage keeps the demo token within a tab session, but JavaScript can read or change it and XSS could expose it. A real application would require server-side authentication and authorisation. ChatGPT/Codex generated most of this implementation, documentation and testing setup. This technical reflection is AI-assisted and should be reviewed and personalised by the student before submission.

## AI declaration
ChatGPT/Codex was used to plan, generate, review and test the application, write documentation and collect automated evidence. Most implementation code and initial documentation were generated with AI assistance. The student must review, understand and be able to explain the submitted work. This declaration should be updated to describe any later independent changes.

## Limitations and token security
This app has no backend or real accounts. A random demo token in sessionStorage keeps login across a tab refresh but can be read or forged by JavaScript; XSS can access it. Route protection is a UI demonstration, not a security boundary. Never use this design for real private data. Tasks are not persisted.

## Submission package
The generated submission.txt contains the final source commit hash and is intentionally outside version control to avoid a self-referential hash. The ZIP and unpacked submission folder are under output/submission/. Student details and the university evidence filename must be supplied before uploading.

## Graphite design branch

Current design: `feature/graphite-workspace`. This is the white-and-graphite direction selected by the user. It has a dark desktop sidebar, grouped task totals, a compact task list, a dimensional progress ring, neutral raised controls, and mobile bottom navigation. It uses system fonts and needs no external font requests. The appearance is deliberately light with graphite accents.

The earlier designs remain saved on `feature/workspace-redesign` and `feature/professional-workspace`. Main and its deployment remain the original coursework version. This branch is not merged.

New screenshots, test output and accessibility reports are in `evidence/graphite/`. Browser tests default to that folder so the original evidence is preserved. The existing coursework ZIP and full evidence PDF describe the original version; rebuild the submission package after choosing and merging a final design.

The user-provided apple-design skill was applied from the bus-booking .design-rules folder. See docs/graphite-design-review.md for the review and changes.
