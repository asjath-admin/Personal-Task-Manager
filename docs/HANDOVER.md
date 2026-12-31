# Project handover

## What to give the recipient

1. The final Personal-Task-Manager_Coursework.zip. It contains the committed source, configuration, package-lock.json, README, submission.txt, evidence PDF, screenshots and test reports. Use the latest generated ZIP, not an older downloaded copy.
2. Repository link: https://github.com/asjath-admin/Personal-Task-Manager
3. Live application link: https://asjath-admin.github.io/Personal-Task-Manager/
4. Coursework_Evidence.pdf, either separately for easy reading or from the ZIP.
5. This guide and the README. Both are included in the ZIP and repository.

The repository already belongs to the recipient's GitHub account. No ownership transfer or sharing of GitHub passwords/tokens is needed. Keep the working main branch and stage history; the old visual designs are retained in Git branches.

## Demo login

Email: student@example.com
Password: demo123

These are public fake credentials for the coursework demonstration, not a real user account. Do not enter a real password.

## Run on another computer

Install Node.js 22.13 or newer in the Node 22 release line and npm. Extract the ZIP, open the project folder in VS Code and run:

```powershell
npm ci
npm run dev
```

Open the URL printed in the terminal. Stop the app with Ctrl+C.

Checks:

```powershell
npm test
npm run build
npm run test:e2e
```

Browser tests use installed Google Chrome locally; GitHub Actions installs Chromium. The evidence reports record 15 passing unit/component tests and seven passing browser workflows, including a run against the hosted site.

## Explain these behaviours during handover

- Add, view, edit, complete and delete tasks. Delete requires confirmation.
- Search by title, filter by status/priority, and sort by title or due date.
- Login/logout and protected routes are simulated.
- Task changes reset on refresh; the JSON contains sample data.
- The demo token survives refresh in the same tab through sessionStorage.
- There is no backend or database. This is a client-side coursework app, not a service for private information.
- The recipient must understand the code and accurately retain the AI-use declaration.

A useful walkthrough is login, add a task, edit it, mark it completed, cancel a deletion, confirm deletion, filter the list, refresh and log out.

## Before university submission

The handover package is not the same as a completed university submission. The recipient still needs to:

- Add their own name, student ID, submission date and required cover details; these were omitted by request.
- Review and personalise the 321-word AI-assisted reflection in README.md and docs/reflection-draft.md. Use their actual experience and retain an accurate AI declaration.
- Regenerate the evidence PDF after changing its text, then rename it StudentNumber_Evidence.pdf.
- Check the brief's exact Chrome DevTools Mobile screenshot requirement. The current evidence contains genuine automated Lighthouse Mobile reports; those are not DevTools UI captures.
- Confirm repository access, all URLs, the final full commit hash and the ZIP contents.
- Upload the required single ZIP through Blackboard themselves. No Blackboard upload has been made.

After any source/document changes, commit them, verify the main deployment and run npm run package:submission. The generated submission.txt and ZIP will then contain the new exact source commit hash. If using an extracted ZIP without Git metadata, use the repository checkout to regenerate that package.

## Files that do not need to be handed over

Do not share GitHub passwords, access tokens, node_modules, local Git credentials or a copied .git folder. Dependencies are restored using npm ci. The ZIP already excludes dependency/build folders and Git metadata.
