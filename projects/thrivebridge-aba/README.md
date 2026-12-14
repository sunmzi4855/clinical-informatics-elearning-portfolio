# ThriveBridge ABA
Family-centered digital health prototype. Open index.html alongside engine.js. No dependencies or paid services. Synthetic data only. No real patient records, diagnosis, treatment recommendations or HIPAA compliance claim.

## MVP
Four individualized example goals, separate independent/supported/declined/no-response counts, session history in memory, descriptive analytics, fictional notes, visual communication choices and caregiver knowledge check. Role selector is illustrative, not authentication. Data clears on reload. Notes are not displayed in history. No scheduling, billing, AI, real AAC integration or clinical decision support yet.

## Product design
Prioritize communication, assent, accessibility, individualized goals and caregiver collaboration. Clinical measures and treatment plans require qualified clinician oversight. Next phases: accessible communication customization, authenticated role permissions, secure storage, audit logging, consent, export, scheduling and professional review. Do not enter real information until privacy/security assessment and clinical validation are complete.

## UAT
Check zero denominator, valid counts, negative count rejection, saving nonempty sessions, reset, history clearing, keyboard navigation and mobile layout. Automated tests cover calculation and validation; browser tests pending.

## Monthly eligibility simulation
Select a synthetic check date and run due checks. Minimal illustrative X12 271 EB/AAA segment fixtures (not complete transactions) yield active, inactive or rejected results; ambiguous responses require staff review. Next check is one calendar month after the run, clamped to month end. Authorization is separate and never changed by eligibility. In-memory only; no background jobs, X12 270 transmission, payer integration, authentication or real data. Production requires a validated X12 adapter, payer agreements, secure scheduler, retries, audit and staff resolution workflow. Run `node eligibility.test.cjs` for unit assertions. Browser UAT: run twice on same date, advance a month, verify exceptions and unchanged authorization.
