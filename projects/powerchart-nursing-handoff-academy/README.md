# Nursing Handoff & Documentation Academy

Independent PowerChart-inspired learning simulation by Sunmy Joseph. It connects application build, clinical workflow analysis, instructional design and UAT. No vendor screenshots, licensed software, real patient data or clinical decision support.

## Design brief
Fictional learners are nursing end users, clinical informaticists and EHR trainers. The design problem is a handoff that may look complete even though an assignment, structured summary or receiving-team acknowledgement is missing. This is a fictional administrative readiness rule, not a real clinical policy or medical treatment recommendation.

| Requirement | Learning / validation evidence |
| --- | --- |
| Named receiving nurse | NH-02 negative test |
| Completed summary | NH-03 negative test |
| Receiving acknowledgement | NH-04 negative test |
| Multiple incomplete checks | NH-05 negative test |
| Normal and corrected handoff | NH-01/NH-06 positive tests |
| Draft edits invalidate validation | Change gate after passing UAT; sign-off and approval reset |
| Release requires passing UAT and sign-off | Run tests, deliberately weaken a rule, restore baseline and approve |
| Knowledge check | Decide baseline readiness for six cases, review feedback, latest-answer mastery |
| Audit evidence | Export synthetic JSON after UAT; no external submission |

## How to use
Open index.html alongside engine.js. Review the default workflow, complete the six practice cases, run baseline UAT, change each gate separately to observe a failed exception test, restore baseline, rerun, sign off and approve the simulated release. Export evidence. No real application deployment occurs. Practice progress is session-only.

## Test
`node engine.test.cjs` checks baseline, each negative gate, multiple gaps, stale test rejection, missing results, pass/fail feedback. Manual browser UAT: keyboard interaction, narrow-screen layout, approval disabled before sign-off, draft editing clears evidence, correct status messages, synthetic export. Actual production validation would require clinical governance, security, usability and organization-specific policies.
