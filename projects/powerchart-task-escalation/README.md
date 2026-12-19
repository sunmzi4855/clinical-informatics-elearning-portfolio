# PowerChart-inspired Task Escalation Studio
Independent educational simulation, not Oracle Health configuration or clinical guidance. All records are fictional. Open index.html locally or on GitHub Pages. No dependencies, backend, paid services or persistent records.

## Build and workflow analysis
Problem: unresolved administrative tasks may be marked complete without verification. Proposed workflow: inspect status, choose route or resolve, assign team, document rationale, validate. Pending verification always blocks resolution. Routing always requires owner; rationale is configurable. No actual messages or EHR writes occur.

## Instructional design
Audience: clinical application analysts and end-user trainers. 10 minutes: 2 min concept, 5 min three cases, 3 min teach-back and job aid. Objective: correctly route pending tasks and resolve verified tasks; explain the effect of changing the rationale rule. Storyboard: introduction → configuration toggle → case practice with feedback → completion tracker → printable aid. Evaluate first-attempt accuracy and repeat after feedback; target 3/3 completed cases and correct teach-back. Completion counts valid dispositions, not independent clinical competency.

## UAT
Run node tests.cjs (Node built-in assert). Seven assertions cover valid route, blocked pending resolution, verified resolution, missing owner, missing rationale, optional rationale and missing disposition. Manual UAT: switch cases, toggle rule, submit invalid and valid entries, reset, print, keyboard navigation and mobile layout. Browser and screen reader checks require manual verification. No actual vendor materials used.
