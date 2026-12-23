# Patient Access & Change Readiness Academy
**Sunmy Joseph — Clinical Informatics | Instructional Design | Change Management**

[Launch the academy](https://sunmzi4855.github.io/clinical-informatics-elearning-portfolio/projects/patient-access-change-readiness/index.html)

## Design purpose
Independent, Epic-inspired patient access education bridging registration, financial clearance, scheduling, application analysis and change adoption. All case details and policy rules are synthetic. No actual Epic configuration, patient information, payer decisions or organizational approvals. This is not a clinical or compliance policy.

## ADDIE and change readiness
| Phase | Design decision | Deliverable |
|---|---|---|
| Analyze | Identify patient matching, unresolved eligibility, authorization, communication, referral routing and workaround gaps | Six workflow exception scenarios |
| Design | Set observable performance objectives; distinguish first-pass from latest performance | Role-based branching decisions and feedback |
| Develop | Build a responsive, keyboard-operable browser activity with synthetic cases and evidence export | HTML + JavaScript engine |
| Implement | Rehearse at readiness sessions, encourage role-specific practice, collect feedback and route defects to analysts | Workflow, training, UAT and go-live checklist |
| Evaluate | Review first-pass errors and critical case competency separately from latest results; target remediation | Score dashboard and export |

### Storyboard and objectives
| Screen | Learner action | Successful performance |
|---|---|---|
| Patient matching | Choose appropriate response to possible duplicate chart | Verify identity and escalate |
| Eligibility | Handle unresolved eligibility response | Verify and track a follow-up |
| Authorization | Handle pending elective visit authorization | Document and route exception |
| Accessible communication | Respond to language/accessibility request and unauthorized third-party request | Use approved support and protect privacy |
| Referral handoff | Identify the missing destination | Track ownership through closure |
| Adoption | Address repeated workarounds | Assess the barrier, teach, monitor |
| Readiness | Review four fictional readiness activities | All role-based prerequisites reviewed |

### Evaluation and change management
A simulated readiness pass requires all six cases attempted, five or more latest correct answers, both critical cases correct, and all four readiness checks reviewed. First-pass correct is a separate measure: retries do not overwrite it. Use first-pass errors to prioritize coaching, then track latest competence. In a real implementation, separately measure completion rates, time to resolve exceptions, queue backlog, staff feedback and post-go-live support trends; no measured organizational results are claimed here.

### UAT
- Validate initial blank state and the six-case navigation.
- Submit correct and incorrect decisions and confirm feedback and scores.
- Retest a critical case after a wrong response; a lower score or unresolved critical case must block simulated readiness.
- Review all four readiness criteria; no case or checklist alone unlocks readiness.
- Export JSON with only synthetic IDs, attempt results, and checklist state; reset clears the session.
- Verify layout at mobile and desktop widths, keyboard navigation, focus and feedback announcements.

### Run locally
Open `index.html` in a browser. No dependencies, account, network API or server required.
Run `node engine.test.js` from this folder to validate core learning and readiness logic. The simulated learner state is in memory for this session only; download evidence before closing.
