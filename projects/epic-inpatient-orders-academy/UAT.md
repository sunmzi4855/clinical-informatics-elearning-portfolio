# UAT matrix — planned manual checks
| ID | Scenario | Expected |
|---|---|---|
| U01 | Valid named set, approved, verified provider | SIMULATED SIGNED |
| U02 | Empty name or catalog | BLOCKED |
| U03 | No reviewer approval | BLOCKED |
| U04 | Read-only role | BLOCKED |
| U05 | Identity unverified | BLOCKED |
| U06 | Safety hold | BLOCKED |
| U07 | Duplicate active LAB-DEMO | BLOCKED when selected |
| U08 | Six correct answers | Pass |
| U09 | Incomplete assessment | No pass |
| U10 | Keyboard-only navigation | All controls reachable |
Record actual outcome, evidence, tester, date, defect and retest. Critical failures block release. Manual checks not yet executed.