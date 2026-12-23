(function(root){'use strict';
const CASES=[
  {
    "id": "identity",
    "topic": "Patient matching",
    "role": "Registration",
    "critical": true,
    "brief": "Two records have nearly identical names and birth dates. A caller wants to confirm a scheduled visit; the record identifiers conflict.",
    "question": "What is the safest next action?",
    "options": [
      "Use the most recently opened chart.",
      "Pause registration, verify identity using the approved process, and route the potential duplicate for review.",
      "Merge the charts yourself so only one remains."
    ],
    "correct": 1,
    "why": "Prevent wrong-patient activity: do not select or merge an uncertain chart. Follow identity verification and the designated duplicate-review process.",
    "remediation": "Practice verifying permitted identifiers and documenting the mismatch before escalating."
  },
  {
    "id": "eligibility",
    "topic": "Eligibility",
    "role": "Financial clearance",
    "critical": false,
    "brief": "A routine outpatient visit is scheduled for next week. The simulated eligibility response returns 'unable to verify' despite the patient supplying insurance information.",
    "question": "How do you resolve this exception?",
    "options": [
      "Document the response, verify the information through the approved channel, and assign a follow-up owner.",
      "Mark the patient as uninsured without checking.",
      "Tell the patient their coverage was denied."
    ],
    "correct": 0,
    "why": "An unavailable response is not a coverage determination. Record the exception and follow the organization's verification workflow without promising coverage.",
    "remediation": "Practice distinguishing active coverage, inactive coverage, and an unresolved response."
  },
  {
    "id": "auth",
    "topic": "Prior authorization",
    "role": "Scheduling",
    "critical": false,
    "brief": "A non-urgent elective visit requires prior authorization under this fictional workflow. The request is pending and the appointment is not yet confirmed.",
    "question": "What should the scheduler do?",
    "options": [
      "Confirm the appointment and mark authorization complete.",
      "Delete the request and ask the patient to start again.",
      "Place the item in the designated authorization follow-up queue and communicate the pending status without promising approval."
    ],
    "correct": 2,
    "why": "The simulated workflow requires a tracked authorization exception with ownership. It does not authorize bypassing policy or representing a pending request as approved.",
    "remediation": "Use the follow-up owner, due date and status fields to make the handoff actionable."
  },
  {
    "id": "access",
    "topic": "Accessible communication",
    "role": "Patient access",
    "critical": true,
    "brief": "A patient asks for communication in their preferred language and an accessible appointment reminder. The patient's neighbor offers to interpret and asks for visit details.",
    "question": "What should staff do?",
    "options": [
      "Share the schedule with the neighbor because they offered to help.",
      "Record communication preferences and follow the approved interpreter/accessibility and privacy procedures.",
      "Ignore the request and send the standard reminder."
    ],
    "correct": 1,
    "why": "Respect communication preferences and privacy. Do not disclose visit details without appropriate authorization; use approved support channels.",
    "remediation": "Rehearse obtaining preferences and routing accessibility needs without sharing unauthorized information."
  },
  {
    "id": "referral",
    "topic": "Referral handoff",
    "role": "Scheduling",
    "critical": false,
    "brief": "A specialty referral is ready for scheduling, but the receiving clinic's routing destination is missing in the new workflow. The patient has not been contacted.",
    "question": "What is the best handoff?",
    "options": [
      "Log the routing exception, assign it to the correct support queue, and track patient contact through closure.",
      "Close the referral because it was received.",
      "Create an unrelated appointment without documenting the referral."
    ],
    "correct": 0,
    "why": "Closed-loop referrals require an owner, a traceable next step and documented outcome. Receipt alone is not completion.",
    "remediation": "Practice capturing a routing issue and tracking the scheduling outcome."
  },
  {
    "id": "adoption",
    "topic": "Change adoption",
    "role": "Change champion",
    "critical": false,
    "brief": "After a workflow update, staff bypass the new exception queue because the former process is faster. A champion notices repeated unresolved items.",
    "question": "How should the change team respond?",
    "options": [
      "Tell staff to keep using the old process permanently.",
      "Reduce the passing score so everyone passes.",
      "Identify the barrier, verify the intended workflow, rehearse the correct steps with targeted coaching, and monitor exceptions."
    ],
    "correct": 2,
    "why": "Treat workarounds as feedback: assess workflow and learning barriers, coordinate with analysts, reinforce the approved process, and measure adoption.",
    "remediation": "Design a focused practice activity from a real workflow barrier, then confirm it resolves the gap."
  }
];
const GATES=[
  {
    "id": "workflow",
    "title": "Workflow sign-off",
    "desc": "Compare current and future-state workflows with patient access stakeholders; agree on exception owners."
  },
  {
    "id": "training",
    "title": "Role-based training",
    "desc": "Validate learning objectives, accessible job aids and scenario practice with front-line staff."
  },
  {
    "id": "uat",
    "title": "UAT and exception handoff",
    "desc": "Verify normal and exception paths; document defects and retest with the analyst."
  },
  {
    "id": "support",
    "title": "Go-live support",
    "desc": "Confirm escalation contacts, change champions, office hours and post-launch monitoring."
  }
];
function initial(){return {attempts:{},gates:{}}}
function record(state,id,answer){const c=CASES.find(x=>x.id===id);if(!c||!Number.isInteger(answer)||answer<0||answer>=c.options.length)return state;const old=state.attempts[id]||[];return {...state,attempts:{...state.attempts,[id]:[...old,answer]}}}
function setGate(state,id,checked){if(!GATES.some(x=>x.id===id))return state;return {...state,gates:{...state.gates,[id]:!!checked}}}
function metrics(state){let attempted=0,first=0,latest=0;for(const c of CASES){const a=state.attempts[c.id]||[];if(a.length){attempted++;if(a[0]===c.correct)first++;if(a[a.length-1]===c.correct)latest++}}const critical=CASES.filter(c=>c.critical).every(c=>{const a=state.attempts[c.id]||[];return a.length&&a[a.length-1]===c.correct});const checked=GATES.filter(g=>state.gates[g.id]).length;const ready=attempted===CASES.length&&latest>=5&&critical&&checked===GATES.length;return {attempted,first,latest,critical:!!critical,checked,ready,total:CASES.length,gateTotal:GATES.length}}
const api={CASES,GATES,initial,record,setGate,metrics};if(typeof module==='object'&&module.exports)module.exports=api;else root.Readiness=api;})(typeof window==='undefined'?globalThis:window);
