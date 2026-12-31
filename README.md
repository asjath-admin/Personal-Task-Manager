# Personal Task Manager

A simple React and TypeScript coursework app with demo login and in-memory task management.

## Setup
Use Node.js 22 (22.13 or newer) and npm. Run `npm ci`, then `npm run dev`. Open the local URL printed by Vite.

## Demo login
Email: `student@example.com` Ã‚Â· Password: `demo123`.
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
![Dashboard](evidence/screenshots/dashboard-1280.png)
![Mobile task list](evidence/screenshots/tasks-375.png)
![Task validation](evidence/screenshots/06-validation.png)

## Deployment
Repository: https://github.com/asjath-admin/Personal-Task-Manager

GitHub Pages URL: https://asjath-admin.github.io/Personal-Task-Manager/

The workflow runs tests and builds before deployment. HashRouter handles sub-routes on static hosting. Deployment verification is recorded in evidence/reports/deployment.md; the URL alone is not proof of successful deployment.

## Evidence
Screenshots: `evidence/screenshots/`. Reports: `evidence/reports/`. Evidence source and PDF: `evidence/`. Student details are omitted at the user's request. Read the evidence status report for any outstanding manual requirements.

## Reflection
Student-authored reflection pending. Complete [the reflection template](docs/reflection-template.md) with 250Ã¢â‚¬â€œ400 words about your actual experience, then include it here and in the evidence PDF. No fabricated personal reflection is supplied.

## AI declaration
ChatGPT/Codex was used to plan, generate, review and test the application, write documentation and collect automated evidence. Most implementation code and initial documentation were generated with AI assistance. The student must review, understand and be able to explain the submitted work. This declaration should be updated to describe any later independent changes.

## Limitations and token security
This app has no backend or real accounts. A random demo token in sessionStorage keeps login across a tab refresh but can be read or forged by JavaScript; XSS can access it. Route protection is a UI demonstration, not a security boundary. Never use this design for real private data. Tasks are not persisted.

## Submission package
The generated submission.txt contains the final source commit hash and is intentionally outside version control to avoid a self-referential hash. The ZIP and unpacked submission folder are under output/submission/. Student details and the university evidence filename must be supplied before uploading.
