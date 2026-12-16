# Documentation Correction Studio
Independent PowerChart-inspired simulation; no vendor assets or real patient data. Open index.html locally or via Pages. Run node tests.js (no dependencies).
## Build design
Inputs: synthetic scenario, reason, replacement, author, reviewer, acknowledgement. Rule toggle models a fictional review requirement, not actual hospital policy. Engine returns validation errors or two versions; original object is not mutated. No persistence, authentication, clinical decisions or real signing.
## Storyboard and curriculum
Audience: clinical application analysts and trainers. 10 minutes. Orient (1 min): explain original preservation. Demonstrate (2 min): missing reason and same reviewer. Practice (4 min): choose three scenarios, correct metadata. Assess (2 min): knowledge check and valid correction. Debrief (1 min): compare first attempt and repeat accuracy. Target: valid correction and correct knowledge response; instructor observes workflow, not clinical competence.
## UAT
1. Complete fields -> two versions. 2. Blank reason -> blocked. 3. Blank replacement -> blocked. 4. Missing author -> blocked. 5. Missing reviewer -> blocked when required. 6. Same author/reviewer -> blocked. 7. No acknowledgement -> blocked. 8. Review disabled -> no reviewer needed. 9. Original preserved. 10. Scenario change resets form. 11. Keyboard tab order and visible focus. 12. Print job aid. Last three require manual browser testing.
## Evaluation
Track attempts and successful validations during session. Compare first attempt with final attempt; collect learner confidence separately before/after training. No claims of measured improvement.
## Accessibility
Native labels, keyboard controls, live feedback, responsive layout, visible focus; screen-reader and contrast audit not performed.
