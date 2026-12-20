# Epic Referrals Workflow & Build Academy

An independent educational EHR simulation by Sunmy Joseph, CPHIMS, PMP. [Launch the academy](https://sunmzi4855.github.io/clinical-informatics-elearning-portfolio/projects/epic-referrals-academy/).

## Analyst scenario

A health system wants consistent outpatient referral intake, specialty routing, financial clearance, appointment coordination, completed consult tracking and closed-loop communication. This prototype translates that goal into fictional workflow rules, a workqueue and acceptance tests. It is not Epic software or a demonstration of proprietary configuration; all workqueue names, IDs, rules and records are illustrative.

## Deliverables

- **Intake and routing**: eight synthetic cases, specialty/workqueue filtering, provider-entered urgency flag, documentation and authorization holds, appointment and consultation statuses, and documented closing of the referral loop.
- **Build lab**: separate draft and active routing; configurable queue destinations with documentation and authorization controls. Release is gated on ten UAT checks and validation.
- **Testing**: deterministic tests for route mapping, missing information, pending/denied authorization, scheduling prerequisites and closed-loop follow-up; test results stay within the session.
- **Learning**: three scenario-based questions with corrective feedback.
- **Audit evidence**: records of state transitions, drafts, releases, tests and competency checks; downloadable CSV of synthetic actions.

## Workflow map

Referral order → Specialty intake → Documentation review → Authorization review → Ready to schedule → Scheduled → Consult completed → Report communicated → Closed. The two hold lanes return to review when documentation or authorization is resolved. An expedited flag is supplied by a fictional ordering clinician and is displayed, not clinically inferred.

## Build specification

| ID | Requirement | Acceptance |
| --- | --- | --- |
| R01 | Map each specialty to a nonempty workqueue | UAT-01, UAT-09 |
| R02 | Hold cases lacking required documents | UAT-02, UAT-04 |
| R03 | Hold cases with pending or denied authorization | UAT-03, UAT-05 |
| R04 | Prevent scheduling before review and prerequisite checks | UAT-08, UAT-10 |
| R05 | Close only after completion and documented follow-up | UAT-06, UAT-07 |
| R06 | Release only validated drafts; log changes | In-app release validation and audit history |

Open `index.html` locally or via GitHub Pages; no backend, package installation, credentials or real patient information. Session state resets on reload. Run unit tests with `node --test engine.test.js`. The simulated authorization button records an example external response, not an actual authorization decision.
