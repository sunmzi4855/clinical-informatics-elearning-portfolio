# Ambulatory Duplicate Chart Review Studio
Original Epic-inspired educational simulation; not vendor build, clinical guidance or a production identity management tool. No real patient data. Open index.html in a browser. Run node tests.cjs with Node.js (no dependencies).

## Design and build
Challenge: ambiguous identity matches can enter the wrong workqueue. Hard block dismissal when synthetic identifiers conflict; configurable escalation owner requirement; rationale required for every disposition. No merge functionality. Flow: select case → review → disposition → validation → feedback. Session-only progress.

## Curriculum and storyboard (10 minutes)
1. Explain identity exceptions (2 min). 2. Demonstrate routing and owner configuration (2 min). 3. Practice three cases (4 min). 4. Knowledge check and job aid (2 min). Objective: correctly route all three cases and explain why conflicts require review. Evaluate first-attempt accuracy and final completion; compare pre/post confidence verbally; remediate failed cases. No actual learner outcomes claimed.

## UAT
Seven assertions in tests.cjs cover valid escalation, blocked dismissal, missing owner, optional owner, blank rationale, valid distinct-record dismissal, missing disposition. Manual UAT: keyboard tab order, screen reader status announcements, mobile layout, print job aid, case switching and scoring. Browser/accessibility audit not yet performed.
