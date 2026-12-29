# ThriveBridge ABA
Family-centered digital health prototype. Open index.html alongside engine.js. No dependencies or paid services. Synthetic data only. No real patient records, diagnosis, treatment recommendations or HIPAA compliance claim.

## MVP
Four individualized example goals, separate independent/supported/declined/no-response counts, session history in memory, descriptive analytics, fictional notes, visual communication choices and caregiver knowledge check. Role selector is illustrative, not authentication. Session notes and behavior data clear on reload. The fictional eligibility rehearsal alone retains its results in browser-local storage. Notes are not displayed in history. No scheduling, billing, AI, real AAC integration or clinical decision support yet.

## Product design
Prioritize communication, assent, accessibility, individualized goals and caregiver collaboration. Clinical measures and treatment plans require qualified clinician oversight. Next phases: accessible communication customization, authenticated role permissions, secure storage, audit logging, consent, export, scheduling and professional review. Do not enter real information until privacy/security assessment and clinical validation are complete.

## UAT
Check zero denominator, valid counts, negative count rejection, saving nonempty sessions, reset, history clearing, keyboard navigation and mobile layout. Automated tests cover calculation and validation; browser tests pending.

## Monthly eligibility simulation
Browser-local persistence for fictional eligibility outcomes and a bounded 60-event history. The same demo date cannot trigger another check, and dates before the latest run are rejected. Reset clears this rehearsal only. Storage unavailability falls back to session-only state. No protected health information, live payer integration or unattended scheduling. Run `node eligibility-history.test.cjs` to test restore, duplicate prevention, date validation and preservation of authorization.

Select a synthetic check date and run due checks. Minimal illustrative X12 271 EB/AAA segment fixtures (not complete transactions) yield active, inactive or rejected results; ambiguous responses require staff review. Next check is one calendar month after the run, clamped to month end. Authorization is separate and never changed by eligibility. In-memory only; no background jobs, X12 270 transmission, payer integration, authentication or real data. Production requires a validated X12 adapter, payer agreements, secure scheduler, retries, audit and staff resolution workflow. Run `node eligibility.test.cjs` for unit assertions. Browser UAT: run twice on same date, advance a month, verify exceptions and unchanged authorization.

## Family guidance — consent-based two-tab synthetic video
Open the app twice in the same browser profile/origin using HTTPS or localhost. Choose caregiver in one tab, clinician in the other; use the same fictional room beginning `demo-`. Independently consent and join both. Caregiver initiates a WebRTC offer, clinician returns an answer, and both tabs receive only generated canvas video. No microphone/camera, health records, recording, storage, external signaling or TURN/STUN service is used. The non-trickle exchange checks role, target, session ID, message age and video-only SDP; it is not authentication or a security boundary. A room is local to this browser, not a verified invitation. Withdraw consent or leave to stop both peers; incomplete exchanges expire after five minutes and sessions after two hours. No actual cross-device or clinical conferencing, production privacy/security or accessibility compliance claim.

Run `node peer-exchange.test.cjs` for signaling-validation tests. Browser UAT: open two tabs, verify no connection without both consents, join opposite roles, confirm both synthetic remote video tracks arrive, withdraw consent and verify both tabs clear video. See `peer-exchange.browser-test.cjs` for executable Chromium smoke test (requires Playwright and Chromium installed separately).

## December 28 — appointment readiness rehearsal
Five fictional planning checks cover appointment timing, accessibility, participation and media consent, eligibility/authorization questions, and a backup contact plan. The checklist is in memory only; it does not book appointments, record consent, verify insurance, or transmit data. UAT: check each item, confirm progress reaches 5/5, reset, and verify 0/5; reload and confirm no saved data. Keyboard and screen-reader manual checks recommended.
