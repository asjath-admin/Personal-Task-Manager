# Implementation notes

This is a coursework demo, not a production authentication system.

## Structure and state
`pages/` contains route screens, `components/` contains shared UI and the task form, `services/` fetches JSON, `store/` contains Zustand stores, and `types/` defines the task model. TaskCard appears on the dashboard and task list; PageHeader appears across protected pages; Badge appears on cards and task details; Field appears on login, filters and task forms; EmptyState appears on the dashboard, task list and not-found screen. TaskForm is shared by add and edit.

The task store holds the external JSON data and CRUD actions. It prevents duplicate requests while loading and exposes loading, loaded and error state. Search, filters, sort order, form fields, validation timing and delete confirmation stay in local React state. CRUD is synchronous in-memory work, so no pretend API delay is added to mutations. Missing-task updates and deletes are rejected.

## Data and validation
The public JSON contains 12 explicitly labelled sample tasks. Fields: id, title, description, dueDate (YYYY-MM-DD), priority (Low/Medium/High), status (Pending/In progress/Completed). The service checks HTTP success and record shape. Titles require 3–80 characters, descriptions 10–500, a valid date, and allowed priority and status values. Add and edit use the same validation. Historical due dates are allowed so overdue tasks remain editable.

## Routes
HashRouter supports GitHub Pages refreshes. Routes: /login, /, /tasks, /tasks/new, /tasks/:id, /tasks/:id/edit and wildcard. A shared layout protects all workspace routes. Unknown task IDs show a recovery link. The Vite base is /Personal-Task-Manager/.

## Security
Login accepts only the documented fake demo credentials. A random demo token is persisted to sessionStorage through Zustand. Logout clears it and protected routes redirect to login. Client-side protection can be bypassed by changing browser storage or JavaScript; it does not authorise access to real data. JavaScript can read sessionStorage, so XSS could steal a real token. Session storage limits persistence to a browser-tab session but does not prevent XSS. React escapes displayed task text; no raw HTML is injected. A production system needs server-side authentication and authorisation. Never use real passwords in this demo.

## Persistence
Tasks reset to the supplied JSON on a full page reload. This behaviour is stated in the workspace and form. It keeps the required client-state CRUD implementation simple and avoids storing personal tasks on a shared computer.

## Accessibility and layout
Semantic headers, navigation, main and articles; labelled fields; inline described errors; focus outlines; skip link; route focus; native keyboard controls. Delete confirmation is an inline alertdialog with an autofocus confirmation button and a cancel action. The graphite layout adapts at 1100px, 800px, 700px and 440px. Desktop navigation is a sidebar; mobile navigation is a fixed bottom bar with content padding and safe-area support. The original main-branch layout used 800px and 540px. Browser tests check document width at 375px and 1280px. Automated accessibility checks supplement, rather than replace, keyboard and visual review.

## Git stages
Branches stage/01-project-setup through stage/08-testing-and-evidence record implementation areas and are merged with merge commits. Initial implementation commits were made during one working session; this is not evidence of development across several weeks. Review the actual history rather than claiming otherwise.

## Student review
Read and understand every file before submission. The student must supply their own reflection and personal details if required by the university. Evidence should describe the actual implementation and must not claim student learning that has not been provided.

## Final release
The selected graphite design is the final main-branch application. The skip link focuses main without changing the hash route. Cancelling deletion restores focus to its trigger. A shared calendar validator rejects impossible dates in both forms and fetched records. Release browser checks cover filters, sorting, refresh behaviour and keyboard recovery.
