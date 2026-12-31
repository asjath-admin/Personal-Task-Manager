# Design review: graphite workspace

## Summary
The user selected white and graphite, minimal colour, a sharp layout and subtle 3D depth. The final direction follows that choice and keeps the coursework task flows. Earlier designs are retained on separate branches.

## Issues addressed
- Typography: decorative serif headings and small editorial labels were replaced by system sans-serif text and a consistent hierarchy. Principle: Design Guideline - Typography > Conveying hierarchy and Using system fonts.
- Layout: the large decorative banner was removed. Current task totals, unfinished tasks and actual completion data take priority. Related tasks share one surface. Principle: Design Guideline - Layout > Visual hierarchy.
- Materials: depth appears on buttons, the logo, login illustration and progress ring. Main reading surfaces stay opaque and quiet. Principle: Design Guideline - Materials > Best practices.
- Colour: one neutral palette is used. Status and priority always include text, so colour is unnecessary to interpret them. Destructive error states retain semantic red. Principle: Design Guideline - Color > Best practices and Accessibility > Vision.
- Mobile: desktop sidebar becomes bottom navigation with safe-area padding and sufficient touch targets. Labels remain visible. Principle: Design Guideline - Accessibility > Mobility and Layout > Adaptability.
- Motion: no decorative entrance animations. Interaction transitions are brief and reduced-motion preferences disable them. Principle: Design Guideline - Motion > Best practices.

## Verification
13 unit/component tests and the production build are checked for this branch. Four browser workflows cover CRUD, authentication, error retry, responsiveness and accessibility. Axe checks cover login, overview, add, details and task list at 375px and 1280px. The raw results and screenshots are in evidence/graphite/.

## Source guidance
The user supplied C:/Users/ROG ZEPHYRUS/Desktop/Dev-Team/bus-booking/.design-rules/SKILL.md. The lookup and accessibility, color, typography, layout, materials, motion and entering-data references were read and applied. This report adapts those principles to a React web SPA; it does not claim native Apple compliance.

## Scope
The selected appearance is white and graphite; there is no appearance toggle. Task data, validation, authentication and persistence behaviour are unchanged. The original coursework PDF and ZIP remain baseline artifacts, not evidence of this branch.
