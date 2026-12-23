# Epic-Inspired EHR Change Management & Implementation Readiness Command Center
**Sunmy Joseph · PMP · CPHIMS | Clinical Informatics · Instructional Design · Change Management**

[Launch the interactive command center](https://sunmzi4855.github.io/clinical-informatics-elearning-portfolio/projects/ehr-change-management-command-center/index.html)

## Independent case study
Harbor Regional Health is a fictional hospital transitioning from legacy workflows to an enterprise EHR. All evidence, case dates, department counts and role assignments are illustrative. No real patient information, clinical configuration, licensed Epic environment or vendor endorsement. The January 2027 planning snapshot is fictional, not an employment or project claim.

## Business problem
A technically successful implementation can still have unprepared users and unclear workflow ownership. This work sample ties organizational readiness to workflow approval, role-based education, validation, operational support, communication and unresolved defects across Ambulatory, Inpatient, Laboratory, Radiology, Patient Access and Perioperative services.

## What the interactive command center delivers
| Workspace | User action | Work sample |
|---|---|---|
| Readiness | Inspect and adjust department-level synthetic evidence | Six-gate review and steering-committee recommendation |
| Impact & stakeholders | Compare current/future state and review barriers and roles | Change impact assessment, stakeholder register, RACI |
| Communications & training | Review audiences, messages, delivery channels and interventions | Role-based communication and learning matrix, ADDIE plan |
| Action register | Add a risk/issue/action with owner and date; change its status | Resistance management and remediation log |
| Hypercare & adoption | Review phase deliverables and enter observed adoption counts | Implementation roadmap, adoption and remediation plan |
| Exports | Download current state | Markdown change management plan, readiness CSV, action CSV and structured JSON evidence |

## Instructional design and evaluation
**Audience:** clinical informaticists, change analysts, application analysts, trainers, departmental champions and project stakeholders.

**Objectives:** after the exercise the learner can (1) distinguish workflow readiness from learning completion, (2) identify owners and interventions, (3) evaluate normal and exception readiness evidence, (4) document action follow-up, (5) interpret readiness separately from workforce adoption, and (6) produce a reasoned simulated go-live recommendation.

**Suggested Day in the Life:** Choose Patient Access. Assess its baseline training and missing communication/support gates; launch the related patient access academy to rehearse exception handling. Update fictional training and support only after reviewing what evidence would be required. Inspect Inpatient's critical defect and unresolved action. Explain why closing the action alone cannot authorize go-live. Review all departments, then export and discuss a simulated release recommendation.

### Readiness policy (fictional)
- Each department's six gates: documented future-state workflow approval; at least 90% training completed (calculated on unrounded ratio); normal/exception UAT sign-off; zero critical defects; support coverage; reviewed communications.
- A department is **Blocked** if UAT is not signed or critical defects remain. **At risk** if other gates fail. **Ready** only if all six pass.
- Program readiness is **Ready for simulated steering committee review** only if all six departments are ready and no critical action remains open. It is never an actual organizational release.
- Completion and adoption are distinct. Adoption means a fictional aggregate count of staff observed using the target workflow among eligible staff in the sample; it is not a result from a real organization.
- Action closure never changes independent defect counts or evidence. Real-world evidence and release authority remain with authorized institutional stakeholders.

### Test cases
1. Baseline: two ready, two blocked, two at risk; program hold.
2. Update a department's training to its assigned count and inspect progress.
3. Change all gates to pass; an unresolved critical action still blocks the recommendation.
4. Close critical action while department gates pass; recommendation changes to simulated review.
5. Reintroduce a critical defect; recommendation returns to hold.
6. Reject invalid action dates and out-of-range evidence counts; confirm action ID uniqueness and status updates.
7. Export plan, CSV and JSON; verify CSV values are escaped and user-entered formula prefixes neutralized.
8. Inspect keyboard navigation, responsive tables, and reset behavior.

## Run and test
Open `index.html` locally or launch via GitHub Pages. No dependencies or server API. Changes are in page memory only; export evidence before reload. Run `node engine.test.js` in this folder for automated model-level tests. No real clearance, clinical decision or change authorization can occur in the simulation.

## Future enhancements
Multi-user simulation, persistent mock audit history, team-based sign-off, accessible scenario branching and a time-series simulated adoption model. These are intentionally not represented as completed features.
