# Specimen Exception Studio
Independent Beaker-inspired training simulation, not actual vendor build or clinical guidance. Synthetic cases only; no dependencies or paid services. Serve this folder using any static HTTP server (e.g. python -m http.server); open index.html. Run node tests.mjs (Node 18+).

## Build and workflow
Intake → exception identification → disposition → rationale → owner → validation. Identity mismatch and missing label block acceptance. Configurable owner requirement applies to non-acceptance dispositions. No real clinical routing or persistence.

## Curriculum and storyboard
Audience: laboratory application analysts and intake trainees. 10 minutes: 2 minutes orientation, 2 minutes configuration, 4 minutes practice across three cases, 2 minutes feedback. Objective: identify exceptions and complete all three cases with valid documentation. Screen 1 explains fictional policy; screen 2 offers configuration and guided practice; screen 3 provides printable job aid. Track attempts and distinct successful cases. Compare first-attempt success before/after instruction in facilitated sessions; no LMS or real learner data collected.

## UAT
1. Clean acceptance passes. 2. Identity mismatch acceptance blocked. 3. Missing label acceptance blocked. 4. Hold without reason and owner blocked. 5. Documented hold passes. 6. Recollection without owner blocked. 7. Optional owner configuration permits documented recollection. 8. Blank disposition blocked. Manual: change cases, reset session, keyboard navigation, print job aid, mobile layout. Browser and assistive technology verification required.
