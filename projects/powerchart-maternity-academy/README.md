# PowerChart-Inspired Maternity Academy
Independent browser-based training prototype. Open index.html locally with engine.js in the same folder. No paid dependencies. Synthetic data only; not Oracle software or clinical guidance.

## Design and storyboard
Audience: maternity nurses, providers, PCTs, unit clerks, analysts and trainers. Estimated 45–60 minutes. Prerequisite: basic EHR navigation. ADDIE: interview SMEs and assess baseline; define role-specific objectives; develop scenario cards and feedback; pilot with authorized educators; evaluate completion, competency and feedback. Each module presents objective, fictional record, decision and feedback. Passing threshold 10/12. No persistent learner records.

### 1. Maternity navigation
Audience: All roles. Objective: Identify the correct synthetic patient and encounter before opening documentation.
Practice: Two records have similar names. Which action comes first?
Expected response: Verify two identifiers and encounter
Feedback: Patient identity and encounter must be confirmed.

### 2. OB admission
Audience: Nurse / provider. Objective: Review pregnancy episode, history and admission documentation; flag missing fields for review.
Practice: An admission history field is missing. What do you do?
Expected response: Clarify and document verified information
Feedback: Never substitute unverified information.

### 3. Fetal monitoring
Audience: Nurse / provider. Objective: Practice recording source, observation time and review status using fictional entries. No clinical interpretation is taught.
Practice: A fictional observation has no timestamp. What is the next documentation action?
Expected response: Verify source and observation time
Feedback: Documentation requires traceable source and time.

### 4. Labor and delivery
Audience: Nurse. Objective: Practice iView-inspired documentation, task review and correction workflows.
Practice: A saved entry is incorrect. What should you do?
Expected response: Use the authorized correction workflow
Feedback: Corrections must preserve the audit trail.

### 5. Orders management
Audience: Provider / nurse. Objective: Review order status and encounter; distinguish unsigned and verified orders.
Practice: An order is unsigned in the simulator. What is appropriate?
Expected response: Route for authorized review
Feedback: Follow role permissions and local policy.

### 6. Cesarean documentation
Audience: Nurse / provider. Objective: Review perioperative documentation sections and handoff completeness.
Practice: A required handoff field is blank. What is the next step?
Expected response: Clarify with the responsible team
Feedback: Escalate missing information appropriately.

### 7. Postpartum care
Audience: Nurse / PCT. Objective: Review assigned tasks and documentation status; respect role boundaries.
Practice: A task is outside your assigned role. What do you do?
Expected response: Route to the appropriate clinician
Feedback: Role boundaries protect documentation integrity.

### 8. Newborn records
Audience: Nurse / unit clerk. Objective: Practice checking the synthetic maternal-newborn association and distinct encounters.
Practice: Two newborn records appear. What is the first action?
Expected response: Verify identifiers and authorized association
Feedback: Verify identity before associating records.

### 9. Discharge workflow
Audience: Nurse / provider. Objective: Review documentation and education completion status without making clinical discharge decisions.
Practice: Education documentation is incomplete. What should happen?
Expected response: Route for completion and review
Feedback: Completion must reflect verified work.

### 10. Application build
Audience: Analyst. Objective: Configure a fictional maternity template with identity, role and audit safeguards.
Practice: A template exposes restricted fields to all roles. What should you do?
Expected response: Correct role visibility and retest
Feedback: Least privilege and validation are essential.

### 11. UAT
Audience: Analyst / trainer. Objective: Use positive and negative test cases, record defects and obtain authorized approval.
Practice: A critical identity test fails. What is the release decision?
Expected response: Block release and document defect
Feedback: Critical failures require remediation and retesting.

### 12. Final competency
Audience: All roles. Objective: Apply safe documentation and escalation principles across maternity workflows.
Practice: You are unsure whether a workflow is authorized. What do you do?
Expected response: Consult local policy and authorized support
Feedback: Use authorized support and policy.

## Job aid
Verify identity and encounter; confirm role permissions; review source and timestamps; document only verified information; use authorized correction and escalation workflows; confirm handoff completeness. Follow local policy.

## UAT plan
| Case | Expected |
|---|---|
| All safeguards selected | Pass simulation |
| Identity missing | Block |
| Role restriction missing | Block |
| Audit missing | Block |
| Review missing | Block |
| No answers | 0 score |
| All correct | 12 score |
| Ten correct | Meets threshold |
| Nine correct | Below threshold |
| Reset | Clear session answers |
| Keyboard navigation | All controls reachable |
| Mobile layout | No horizontal overflow |

Manual browser and accessibility tests pending. Facilitator: demonstrate one scenario, allow independent practice, debrief incorrect responses, review aggregate results and revise content after SME approval. Evaluation: completion, correct answers, learner usefulness rating; no fabricated outcome metrics. Clinical content requires local SME review before real use.