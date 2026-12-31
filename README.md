# Personal Task Manager

A responsive React and TypeScript task manager with a white-and-graphite interface, a desktop sidebar, mobile navigation and a progress display calculated from actual task counts.

**Live app:** https://asjath-admin.github.io/Personal-Task-Manager/  
**Repository:** https://github.com/asjath-admin/Personal-Task-Manager

This is a coursework application with simulated authentication and client-side CRUD. It is not a real account system.

## Run locally

Use Node.js 22.13 or newer in the Node 22 release line and npm.

```powershell
npm ci
npm run dev
```

Open the URL printed by Vite. The usual address is `http://127.0.0.1:5173/Personal-Task-Manager/`; Vite selects another port if that one is busy.

Demo login:

- Email: `student@example.com`
- Password: `demo123`

These are public fake credentials. Do not enter a real password. Stop the development server with Ctrl+C.

## Features

- Overview with total, pending, in-progress and completed task counts.
- Completion ring based on actual task data.
- Task search by title, combined status/priority filtering and date/title sorting.
- Create, read, edit, complete and delete tasks; deleting requires confirmation.
- Controlled forms, inline validation and pre-populated edit values.
- Simulated login, a demo token, protected routes and logout.
- Loading, error/retry, empty and not-found states.
- Desktop sidebar, mobile bottom navigation, keyboard focus and reduced-motion support.

**Task changes reset on a full page refresh.** The workspace and task forms explain this. Demo login survives refresh within the same tab because its token is held in sessionStorage.

## Screenshots

![Final dashboard at 1280px](evidence/screenshots/overview-1280.png)
![Final login](evidence/screenshots/login-graphite-final.png)
![Final task form](evidence/screenshots/add-1280.png)

Mobile captures and the full set of task operations are in [evidence/screenshots](evidence/screenshots).

## Commands

| Command                      | Purpose                                                            |
| ---------------------------- | ------------------------------------------------------------------ |
| `npm run dev`                | Start the local Vite server                                        |
| `npm test`                   | Run unit/component tests once                                      |
| `npm run test:watch`         | Run Vitest in watch mode                                           |
| `npm run test:e2e`           | Run browser workflows, accessibility checks and screenshot capture |
| `npm run build`              | Check strict TypeScript and build the production app               |
| `npm run preview`            | Serve the built app locally                                        |
| `npm run package:submission` | Package the current committed source with its exact commit hash    |

Browser tests use installed Google Chrome locally. CI installs Playwright Chromium. Unit tests use Vitest, jsdom, React Testing Library and jest-dom; the configuration is in `vite.config.ts`. Browser configuration is in `playwright.config.ts`. A development server is started automatically if needed.

## Pages and navigation

| Route             | Page         | Access              |
| ----------------- | ------------ | ------------------- |
| `/login`          | Login        | Public              |
| `/`               | Overview     | Protected           |
| `/tasks`          | Task list    | Protected           |
| `/tasks/new`      | Add task     | Protected           |
| `/tasks/:id`      | Task details | Protected           |
| `/tasks/:id/edit` | Edit task    | Protected           |
| Any other route   | Not found    | Protected workspace |

HashRouter makes direct routes and refreshes work on GitHub Pages. Unknown task IDs also show a recovery page. Logout clears the demo token and redirects to login.

## Data and project structure

`public/data/tasks.json` contains 12 labelled sample tasks, fetched over HTTP rather than imported into a component. Each record has:

```json
{
  "id": "1",
  "title": "Plan the study week",
  "description": "Sample task for the coursework demo.",
  "dueDate": "2027-01-01",
  "priority": "High",
  "status": "Pending"
}
```

Priorities are Low, Medium and High. Status values are Pending, In progress and Completed. The service checks HTTP success, record structure, allowed values and valid calendar dates.

```text
src/
  components/  Shared UI, icons and task form
  pages/       Route screens
  services/    JSON loading and date validation
  store/       Zustand task and authentication stores
  test/        Unit/component tests and setup
  types/       Task interfaces and union types
public/        Sample JSON and favicon
tests/        Browser workflows
scripts/      Evidence and submission tooling
docs/         Implementation, reflection and design review
evidence/     Current screenshots, raw reports and evidence PDF
```

The shared PageHeader, TaskCard, Badge, EmptyState, Field and TaskForm components each appear in multiple places. Icon is also reused throughout navigation and controls.

## State and validation

Zustand stores shared task records, fetch status and authentication. Form values, touched fields, filters, sorting and delete confirmation use local React state. In-memory mutations update the UI immediately. The service layer owns external JSON loading.

Task validation covers title length (3-80 characters), description length (10-500), a real calendar date, an allowed priority and an allowed status. Impossible dates such as 30 February are rejected. Past due dates remain valid so overdue tasks can be edited. Invalid forms disable Save task and submission has a validation guard. Edit forms use the same component and rules.

## Testing and evidence

The release checks include **15 passing unit/component tests and 7 passing browser workflows**, plus a successful strict TypeScript/production build. All seven browser workflows also passed against the public GitHub Pages site. Browser cases include:

- Valid and invalid login, protected routes and logout.
- Create, edit, complete, cancel deletion and delete.
- Title search, combined filters and alphabetical sorting.
- Loading, failed requests, recovery and retry.
- Refresh retaining login while resetting task changes.
- Unknown IDs/URLs, skip navigation and keyboard focus after cancellation.
- Mobile/desktop overflow checks and automated accessibility on key pages.

Screenshots are actual browser captures. Reports and raw test output are under [evidence/reports](evidence/reports). The [evidence PDF](evidence/Coursework_Evidence.pdf) follows all 14 required sections. Accessibility reports are automated evidence and do not replace personal keyboard review. See [evidence status](evidence/reports/status.md) for remaining student-specific requirements.

## Deployment

GitHub Actions runs `npm ci`, unit tests, the production build and browser workflows before publishing to GitHub Pages. Browser reports are retained as workflow artifacts. Vite's base path is `/Personal-Task-Manager/` and routing uses URL hashes. Live checks and workflow details are recorded in `evidence/reports/deployment.md` and `github-runs.json`.

The graphite design is the final application. Earlier visual experiments remain available in Git history and their branches; their screenshots are removed from the final evidence folder.

## Security and limitations

Authentication is simulated. The random demo token is stored in sessionStorage and is not verified by a server. JavaScript can read or forge it; XSS could expose a real token stored this way. Client route protection is a UI demonstration, not an authorisation boundary. React escapes displayed task text and the app does not render user-entered HTML.

There is no backend, real account system or database. Tasks are kept in memory and reset to the JSON on refresh. A production application handling real data would need server-side authentication/authorisation and secure persistence. Do not use this demo for private or sensitive data.

## Reflection

AI-assisted technical draft. Review and personalise it to reflect your actual experience before submission.

The Personal Task Manager was built to demonstrate the main parts of a client-side application in a familiar domain. A task has a title, description, due date, priority and status, so the same records support forms, filtering, detail views and useful dashboard counts. Keeping the scope small makes the behaviour easier to check and explain.

Separating shared task data from temporary interface state was an important design decision. Zustand holds the task collection and authentication state, while search terms, form fields and confirmation visibility remain local. The service layer handles the JSON request and validates its response. This keeps network concerns separate from the page components and gives loading and failure states a clear place in the design.

One technical issue encountered during implementation was dependency compatibility. The first testing-library installation did not match the selected Vitest version. The dependencies were aligned, tests were rerun, and the final recorded audit reported no vulnerabilities. Another practical concern was static hosting. Hash-based routing and the repository base path allow direct task links and refreshes to work on GitHub Pages.

Testing provides evidence beyond screenshots. Unit and component checks exercise validation, fetching, mutations and authentication state. Browser workflows check real navigation, task operations, responsive layouts and request retries. Accessibility automation adds useful feedback, although a high score cannot replace manual keyboard testing or careful review of error messages.

With more time, useful improvements would include task persistence, additional due-date scheduling options, additional keyboard checks around deletion and wider browser coverage. Persistence would also need a clear reset option for a shared computer.

Authentication deliberately remains a simulation. Session storage keeps the demo token within a tab session, but JavaScript can read or change it and XSS could expose it. A real application would require server-side authentication and authorisation. ChatGPT/Codex generated most of this implementation, documentation and testing setup. This technical reflection is AI-assisted and should be reviewed and personalised by the student before submission.

## AI declaration

ChatGPT/Codex was used to plan, generate, review and test the application, update its design, write initial documentation and collect automated evidence. Most implementation code and initial documentation were AI-assisted. The student must review, understand, test and be able to explain the submitted work and update this declaration for any later changes.

## Submission package

Run `npm run package:submission` after committing the final source. The package includes source, README, the evidence PDF and a generated `submission.txt` containing repository URL, deployed URL and the exact source commit hash. Dependencies, build output and Git metadata are excluded. The generated ZIP and unpacked folder are under `output/submission/`.

`submission.txt` is intentionally generated outside Git to avoid a self-referential commit hash. Student details are omitted as requested. Before university upload, add the required cover details, rename the PDF to `StudentNumber_Evidence.pdf`, and review the reflection. No Blackboard upload is performed by these scripts.

## Evidence tooling

`node scripts/capture-mobile.mjs`, `node scripts/capture-evidence.mjs` and `python scripts/build-evidence.py` regenerate supporting screenshots and the PDF. Python tooling requires reportlab and PyMuPDF. The browser scripts require a running app; APP_URL can override its address. Set APP_URL to the public deployment URL to run the full browser suite against the hosted app.

For optional Lighthouse recapture, install Lighthouse and puppeteer-core in a separate tools directory, set `LIGHTHOUSE_TOOLS_DIR` to it, then run `node scripts/lighthouse.mjs`. This keeps evidence-only dependencies out of the application lockfile. The saved reports identify the actual capture mode and viewport.

## Handover

See [the handover guide](docs/HANDOVER.md) for files to share, demo credentials, setup commands, project limitations and the remaining university-submission checks. The repository is already in the recipient's GitHub account, so no repository ownership transfer is needed.
