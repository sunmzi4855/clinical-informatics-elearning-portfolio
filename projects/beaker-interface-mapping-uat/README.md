# Laboratory Interface Mapping UAT Studio
Independent Beaker-inspired simulation, not vendor configuration. Synthetic codes and units; no actual interface, patient data or clinical use. No dependencies or paid services.

Run: serve this folder with python -m http.server and open index.html. Tests: node --test tests.mjs.

## Design and curriculum
Audience: laboratory analysts and trainers. 12 minutes: orientation (2), dictionary comparison (2), configuration and three cases (5), remediation and reflection (3). Objective: validate all three mappings and explain each failed gate. Inputs: approved dictionary, local code, unit token, simulated review and duplicate flag. Output: hold reasons or pass. Duplicate detection is a manual test flag, not an actual matching engine. No real HL7 messages or routing. Session-only tracking.

## UAT and evaluation
Three valid cases must pass; wrong code, wrong unit, missing review and duplicate flag must each block; combined failures must list all missing gates. Manual checks: keyboard navigation, status announcements, mobile zoom, case switching, reset, print. Compare first-attempt accuracy and pre/post confidence in a facilitated pilot; require 3/3 valid cases and explanation of errors. No outcomes claimed. Screen reader and browser validation pending.
