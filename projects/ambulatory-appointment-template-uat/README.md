# Ambulatory Appointment Template UAT Studio
Independent Epic-inspired educational simulation, not vendor configuration or clinical guidance. No patient data, dependencies or paid services.

Open index.html in a browser. Run `node test.cjs` for eight assertions. Session-only progress. No real scheduling integration.

## Design and build
Challenge: overlapping resource reservations and invalid appointment intervals. Fictional configuration fields: start/end minute, resource, ID. Rule: same-resource half-open intervals overlap when both start before the other's end. Different resources may overlap. Missing resource and invalid time range are blocked. Single-day model; no timezone or recurring templates.

## Curriculum and storyboard (10 minutes)
1. Learn (2 min): explain resource constraints and adjacent intervals.
2. Practice (5 min): repair overlap, missing resource and reversed interval; receive immediate feedback.
3. Assess (2 min): complete all three cases and answer boundary question.
4. Transfer (1 min): print job aid and explain validation sequence.

## UAT
Eight automated assertions cover valid, adjacent, overlapping, separate resources, reversed interval, missing resource, negative start and end beyond day. Manual UAT: select each case, confirm seeded exception, repair, rerun, verify progress increments only once per case; keyboard navigate and check live feedback. Training evaluation: compare first-attempt accuracy and total attempts across learners; ask confidence before/after separately. No outcome claims. Accessibility: native labels, focus indicators and live regions; full audit pending.
