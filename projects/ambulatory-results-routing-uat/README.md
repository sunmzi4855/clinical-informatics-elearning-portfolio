# Ambulatory Results Routing UAT Lab
Open index.html locally with engine.js in the same folder. No dependencies or real patient data. Independent Epic-inspired simulation, not vendor configuration or a clinical routing policy.

## Design and learning plan
Audience: application analysts and trainers. Objective: identify routing exceptions, configure fictional backup coverage, execute UAT, document defects and explain release gating. 15-minute sequence: workflow orientation, job aid, configuration, five tests, correction/retest, simulated review, competency question. Evaluation: five of five tests plus review and correct knowledge check (knowledge check is separate from release gate).

## Build specification
Routine assigned team routes to owner; unavailable owner routes to backup only when coverage enabled. Missing owner, missing backup during absence, and priority flags route to manual review. No clinical urgency determination or actual notifications. Changing configuration invalidates results and review. Review checkbox is illustrative, not authentication or electronic signature.

## UAT
R01 normal owner TEAM-A; R02 absent owner TEAM-B with coverage; R03 priority flag REVIEW; R04 missing owner REVIEW; R05 absent owner without backup REVIEW. Start with coverage disabled (4/5); enable coverage and retest (5/5); review checkbox then passes simulation gate. Change configuration and confirm gate resets. Verify keyboard navigation and screen-reader announcements manually. Run node engine.test.js for eight assertions. No persistence, live EHR, PHI or production release authorization.