# ThriveBridge Clinical Integration Command Center
Independent educational interoperability and application support prototype. No affiliation with Oracle or Epic. Open index.html locally; no dependencies. Use only fictional data. No live EHR, network transport, persistence, authentication, or production HL7 validation.
## Features
- ADT, ORM, ORU message samples and editable workbench.
- Simplified MSH/PID, order and observation checks, simulated routing, duplicate delivered control ID detection.
- Message history, derived delivery/rejection counters, local incident queue and manual closure.
- Correct rejected messages and resubmit; prior attempts remain visible.
## Workflow
Source message → limited validation → simulated destination or rejection → incident review → correction and resubmission → manual closure.
## Requirements and testing
Run `node engine.test.js` (11 assertions). Manual UAT: load each valid sample, submit; load invalid sample, reject; correct PID to DEMO-001 and resubmit; verify counters and manually close incident; resubmit delivered ID and verify duplicate rejection; reset and verify empty history. Verify keyboard navigation and narrow screen layout.
## Limitations
Routing labels are illustrative. This is not a complete HL7 parser, interface engine, FHIR implementation, or security boundary. Do not enter PHI. No clinical decisions or actual message delivery. Incident closure is manual and not linked to verified remediation. Browser/accessibility and production deployment require separate validation.
