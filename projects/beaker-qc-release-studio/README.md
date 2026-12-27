# Laboratory QC Release Studio
Independent Beaker-inspired educational simulation, not actual Epic configuration or a clinical decision tool. All records and rules are fictional. No data persistence, dependencies or paid services.

Open index.html in a browser. Run `node test.js` for five regression assertions.

## Build design
Inputs: run status, lot identifier, review flag; configuration: approved lot and review requirement. Any failed condition creates a hold. Unknown run status fails closed. No actual result release, instrument integration or clinical thresholds.

## Curriculum / storyboard (10 minutes)
1. Explain fictional QC gates (2 min).
2. Configure approved lot and review (2 min).
3. Predict and validate three cases (4 min).
4. Review job aid and retry missed decisions (2 min).

## UAT
QC-01 passes default rules; QC-02 holds on failed run; QC-03 holds on lot and review; alternate configuration demonstrates rule impact; unknown status holds. Test keyboard navigation, screen reader announcements and mobile layout manually before use.

## Evaluation
Record correct predictions / attempts; target three correct initial predictions under default rules. Retry feedback supports remediation. Session counters are not formal competency certification; no learner outcomes measured. SME and accessibility review required before any operational adaptation.
