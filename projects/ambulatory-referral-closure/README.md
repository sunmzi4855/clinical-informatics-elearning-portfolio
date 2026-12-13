# Ambulatory Referral Closure Studio
Original Epic-inspired workflow simulation, not actual Epic build or clinical guidance. All five records are synthetic. No dependencies or external services.

Open index.html in a browser. Run `node tests.js` for 12 assertions.

## Design and build specification
Audience: ambulatory analysts, referral coordinators and trainers. Objective: classify incomplete referrals, configure a review owner and prevent premature closure. Rule precedence: documentation, acceptance, report receipt, review, closure. Review queue is configurable; closure criteria are invariant. State is session-only. No real patient data.

## Storyboard and curriculum
1. Explain referral lifecycle (2 min). 2. Select review queue and apply (2 min). 3. Attempt closure on five cases and interpret feedback (4 min). 4. Complete knowledge check and print job aid (2 min).

## UAT
REF-101 documentation hold; REF-102 scheduling follow-up; REF-103 report retrieval; REF-104 review queue changes when configuration changes; REF-105 closure succeeds. Negative test: incomplete documentation blocks closure even if later flags are true. Manual browser checks: keyboard navigation, focus visibility, mobile table scroll, screen-reader announcements, print layout. Clinical SME approval required before adapting to real workflows.

## Evaluation
Target: 100% on knowledge check and correct interpretation of all five cases; facilitator observes performance and records remediation separately. No actual learner outcomes claimed.
