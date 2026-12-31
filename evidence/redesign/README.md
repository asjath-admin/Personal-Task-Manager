# Workspace redesign evidence

Branch: feature/workspace-redesign. The original main-branch coursework evidence is preserved in the parent folder.

## Changes
- Moss-green sidebar and sand surfaces with subtle grain.
- DM Sans and Libre Caslon Text, with local font fallbacks.
- Dashboard completion ring based on current task counts; no invented analytics.
- Rounded task cards, status badges, priority dots, readable dates and SVG icons.
- Redesigned login, task form guidance and details screens.
- Mobile navigation, responsive layouts and reduced-motion support.

## Verification
Unit/component tests and the production build are recorded in reports. Browser workflows cover original CRUD and authentication, loading failures, retry and responsive views. A separate redesign workflow checks Login, Overview, Add and Details with axe and checks for horizontal overflow at 375px and 1280px. Color contrast findings from the first run were corrected before final capture.

Screenshots are actual browser captures. Existing main-branch evidence is not overwritten. The old ZIP is not a package of this branch.
