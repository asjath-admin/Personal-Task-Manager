# Final release test coverage

| Area | Cases | Evidence |
| --- | --- | --- |
| Forms | Required values, title/description limits, valid submission, prefilled edit | Unit and browser reports |
| Dates/data | Impossible dates, leap day, missing date, HTTP error, malformed response | Unit report |
| Authentication | Wrong/valid demo login, protected route, logout, token lifecycle, reload | Unit and browser reports |
| CRUD | Add, read, edit, complete, delete, cancel delete, immediate updates | Unit and browser reports |
| List | Title search, combined priority/status filters, title sorting, no matches | Browser report |
| Requests | Loading, server failure, user-facing error and retry | Browser report and screenshots |
| Navigation | Direct dynamic route, unknown IDs/URLs, recovery links, skip link | Browser and live checks |
| Persistence | Login survives reload; task edits reset as documented | Browser report |
| Keyboard | Skip link focuses main without routing; delete cancellation restores focus | Browser report |
| Responsive/a11y | 375px/1280px, no overflow, axe on key screens, Lighthouse Mobile | Axe/Lighthouse reports and screenshots |
| Build/dependencies | TypeScript, Vite build, dependency audit | Build and audit reports |
| Hosting | Main workflow, Pages, live login/routes/mobile | Deployment report |
