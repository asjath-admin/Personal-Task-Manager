# AI-assisted technical reflection draft

The Personal Task Manager was built to demonstrate the main parts of a client-side application in a familiar domain. A task has a title, description, due date, priority and status, so the same records support forms, filtering, detail views and useful dashboard counts. Keeping the scope small makes the behaviour easier to check and explain.

Separating shared task data from temporary interface state was an important design decision. Zustand holds the task collection and authentication state, while search terms, form fields and confirmation visibility remain local. The service layer handles the JSON request and validates its response. This keeps network concerns separate from the page components and gives loading and failure states a clear place in the design.

One technical issue encountered during implementation was dependency compatibility. The first testing-library installation did not match the selected Vitest version. The dependencies were aligned, tests were rerun, and the final recorded audit reported no vulnerabilities. Another practical concern was static hosting. Hash-based routing and the repository base path allow direct task links and refreshes to work on GitHub Pages.

Testing provides evidence beyond screenshots. Unit and component checks exercise validation, fetching, mutations and authentication state. Browser workflows check real navigation, task operations, responsive layouts and request retries. Accessibility automation adds useful feedback, although a high score cannot replace manual keyboard testing or careful review of error messages.

With more time, useful improvements would include task persistence, additional due-date scheduling options, additional keyboard checks around deletion and wider browser coverage. Persistence would also need a clear reset option for a shared computer.

Authentication deliberately remains a simulation. Session storage keeps the demo token within a tab session, but JavaScript can read or change it and XSS could expose it. A real application would require server-side authentication and authorisation. ChatGPT/Codex generated most of this implementation, documentation and testing setup. This technical reflection is AI-assisted and should be reviewed and personalised by the student before submission.
