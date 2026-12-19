# Hospital Billing & Claims Analyst Simulator

**Independent portfolio project — Sunmy Joseph, CPHIMS, PMP**

[Launch interactive simulator](https://sunmzi4855.github.io/clinical-informatics-elearning-portfolio/projects/hospital-billing-claims-analyst/index.html)

An original, browser-based, hospital billing application-analysis sandbox inspired by general revenue-cycle workflow concepts. It demonstrates requirements analysis, edit configuration, charge reconciliation, denial and rejection follow-up, test evidence, controlled change releases and auditability. It does not reproduce a licensed EHR or payer interface.

## Analyst walkthrough

1. Open **HB-1001**. Compare $4,200 in documented charges to $3,950 in captured charges. Enter the supported $4,200 amount, provide a resolution note, and save. The charge edit clears, and the claim moves to Ready.
2. Select **Submit saved claim**, then **Simulate payer response**. The record moves through Submitted to Paid in the fictional workflow. No claim is transmitted.
3. Open **HB-1007**, submit and simulate the response. A documentation-related denial appears. Verify fictional supporting evidence, document the follow-up, save, resubmit and simulate a second response.
4. Open **HB-1009** to practice a simulated record-format rejection and correction.
5. In **Rule configuration**, disable the authorization edit and save the draft. Impact analysis identifies affected open claims. Run UAT; the expected authorization test fails, blocking release.
6. Revert the draft. Change the charge tolerance to $5, save, run UAT again, document the change rationale and apply the validated draft.
7. Review the **Audit log**, export a CSV, and reset the sandbox.

All 12 encounters, payers, codes, charge amounts and responses are fictional. The Paid status is a simplified simulated disposition, not a reimbursement calculation.

## Requirements and verification

| ID | Functional requirement | Acceptance criteria / evidence |
| --- | --- | --- |
| HB-R01 | Present a searchable and filterable hospital claims workqueue | 12 synthetic claims; filter by payer and state; current billed value and exception appear |
| HB-R02 | Locate differences between documented and captured charges | Charge variance edit blocks a claim above the configured tolerance; verified correction updates status |
| HB-R03 | Validate member ID, fictional service code, payer, authorization and duplicates | Active rules evaluate fields; fixed UAT-01–09 cases include individual and combined exceptions |
| HB-R04 | Prevent invalid or incomplete submission | Only saved Ready claims without unresolved edits or payer follow-up may submit |
| HB-R05 | Handle simulated payer response, denial and rejection | Response is only permitted from Submitted; denial or rejection can return to Ready after documentation/evidence follow-up |
| HB-R06 | Separate draft edit design from active rule configuration | Preview open-claim impact without modifying active rules; show expected vs actual UAT results |
| HB-R07 | Gate configuration release on acceptance tests | All nine fixed scenarios must pass and a change rationale must be present; version increases after successful publish |
| HB-R08 | Retain correction, submission, response and release evidence | Session log tracks ordered time, action, record and note; CSV export |
| HB-R09 | Provide an independently usable practice environment | No account, server, external APIs, production data or persistence; reset restores seeded cases |

### Workflow and data model

Claim = synthetic account and ID + simulated payer + fictional service code + documented and captured amounts + authorization requirement + member ID + duplicate flag + provider-supported evidence flag + status + notes + simulated attempt count.

`Edit hold → Ready → Submitted → Paid`

`Submitted → Denied or Rejected → correction and evidence review → Ready → Submitted`

Open claim corrections are validated against the active configuration; Submitted and Paid claims are read-only. Draft configuration changes do not modify active records until released. Existing adjudicated records are not reopened by changing controls.

### Build specifications

- Rule parameters: minimum fictional member-ID length (4–9), charge tolerance ($0–$50), authorization check on/off, duplicate edit on/off.
- Payer and fictional service code are mandatory. The simulator uses DEMO-prefixed codes, not actual coding or payer rules.
- Expected UAT cases are independently fixed, not inferred from the active or draft configuration.
- Metrics aggregate current captured charge amounts; open includes held, ready, submitted, denied and rejected claims. Blocked includes holds, denials and rejections. Paid-status billed value is not reimbursement.
- Rule impact is a before/after edit-code comparison for open editable claims, not a guarantee of production financial effects.

## Run and test

Open `index.html` from this directory in a modern browser or use the live link above. No runtime dependencies or account required.

```sh
node --test engine.test.cjs
```

The 13 Node test cases cover seeded metrics and edit holds, correction, validation, blocked submission, payment, denial and resubmission, rejection follow-up, invalid input, UAT, failed release, validated release and audit CSV.

Optional browser smoke test (requires Playwright and its Chromium browser installed):
```sh
node browser-smoke.cjs
```
The script exercises correction, submission, payer response, denial resolution, configuration impact, UAT release gates, CSV export, filters, reset and mobile overflow. It writes screenshots to the system temporary directory.

## Files

- `index.html`, `styles.css`, `app.js`: independent responsive interface
- `engine.js`: synthetic fixtures, edit rules, transitions, metrics, UAT, release and audit engine
- `engine.test.cjs`: dependency-free automated regression tests
- `browser-smoke.cjs`: optional end-to-end smoke scenario

## Limitations and responsible use

This is an educational prototype, not Epic Resolute HB, an actual hospital billing system, licensed vendor training, coding advice, a clearinghouse interface, production configuration or a certification. Payer behavior, approvals, IDs, charge amounts and outcomes are simplified and synthetic. In real implementations, controls, payer-specific rules, interface transactions, role permissions, data security, and clinical or financial policy require formal validation and authorization. No real PHI, claim transmission, payment posting, backend, credentials, persistent storage, live payer integrations, contractual policy or real-world performance claims. Session data resets on reload.

© Sunmy Joseph. Original independent portfolio demonstration.
