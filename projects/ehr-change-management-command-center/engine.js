(function(root){'use strict';
const BASE=[
  {
    "id": "ambulatory",
    "name": "Ambulatory",
    "owner": "Ambulatory clinical lead",
    "sponsor": "Ambulatory operations director",
    "current": "Visit documentation varies by clinic; results and follow-up tasks are tracked in separate queues.",
    "future": "Standardized visit workflow, defined task ownership and validated result routing.",
    "impact": "High",
    "training": 78,
    "assigned": 90,
    "workflow": true,
    "uat": true,
    "defects": 0,
    "support": true,
    "comms": false,
    "adopted": 67,
    "eligible": 90,
    "basis": "Synthetic week-one sample",
    "barrier": "Clinics have different visit templates and need consistent practice.",
    "intervention": "Role-based visit rehearsals and clinic champion office hours.",
    "audience": "Providers, MAs, clinic managers",
    "channel": "Clinic huddles + sandbox practice",
    "message": "Practice the agreed visit workflow and where to route exceptions."
  },
  {
    "id": "inpatient",
    "name": "Inpatient",
    "owner": "Inpatient nursing informatics lead",
    "sponsor": "Chief nursing officer",
    "current": "Shift handoff and task tracking rely on mixed paper and electronic routines.",
    "future": "Standardized electronic handoff, task escalation and validated role-specific workflows.",
    "impact": "High",
    "training": 108,
    "assigned": 120,
    "workflow": false,
    "uat": true,
    "defects": 1,
    "support": true,
    "comms": true,
    "adopted": 79,
    "eligible": 120,
    "basis": "Synthetic week-one sample",
    "barrier": "Incomplete agreement on task handoff ownership.",
    "intervention": "Facilitate a handoff walkthrough; document responsibilities, decisions and exception tests.",
    "audience": "Nurses, unit clerks, providers",
    "channel": "Unit champion meetings + role practice",
    "message": "Review the signed handoff workflow and support pathway before launch."
  },
  {
    "id": "laboratory",
    "name": "Laboratory",
    "owner": "Laboratory applications lead",
    "sponsor": "Laboratory operations director",
    "current": "Specimen exceptions are logged manually across shifts.",
    "future": "Defined accessioning and exception workqueue with assigned follow-up and validation.",
    "impact": "High",
    "training": 50,
    "assigned": 50,
    "workflow": true,
    "uat": true,
    "defects": 0,
    "support": true,
    "comms": true,
    "adopted": 46,
    "eligible": 50,
    "basis": "Synthetic week-one sample",
    "barrier": "New exception queue changes shift-to-shift accountability.",
    "intervention": "Scenario-based specimen exception practice and shift lead sign-off.",
    "audience": "Lab technologists, supervisors",
    "channel": "Shift briefings + exception simulation",
    "message": "Practice documenting and handing off a specimen exception."
  },
  {
    "id": "radiology",
    "name": "Radiology",
    "owner": "Radiology workflow lead",
    "sponsor": "Imaging services director",
    "current": "Scheduling handoffs and appointment exceptions are coordinated across separate lists.",
    "future": "Shared scheduling exception workflow, defined ownership and reconciled workqueues.",
    "impact": "Medium",
    "training": 38,
    "assigned": 45,
    "workflow": true,
    "uat": false,
    "defects": 0,
    "support": true,
    "comms": true,
    "adopted": 32,
    "eligible": 45,
    "basis": "Synthetic week-one sample",
    "barrier": "Unvalidated scheduling exception handoff.",
    "intervention": "Run exception UAT with scheduling and modality representatives; revise job aids after retest.",
    "audience": "Schedulers, technologists, supervisors",
    "channel": "Team walkthrough + targeted job aid",
    "message": "Know who owns each scheduling exception and when to escalate."
  },
  {
    "id": "patient-access",
    "name": "Patient Access",
    "owner": "Patient access change lead",
    "sponsor": "Revenue cycle operations director",
    "current": "Registration, eligibility and referral exceptions are tracked in spreadsheets and inboxes.",
    "future": "Role-based workqueues, defined exception routing, tracked patient communication and closure.",
    "impact": "High",
    "training": 64,
    "assigned": 80,
    "workflow": true,
    "uat": true,
    "defects": 0,
    "support": false,
    "comms": false,
    "adopted": 53,
    "eligible": 80,
    "basis": "Synthetic week-one sample",
    "barrier": "Staff report uncertainty about pending eligibility and authorization exceptions.",
    "intervention": "Use the Patient Access & Change Readiness Academy, coach exception routing and confirm support coverage.",
    "audience": "Registration, financial clearance, schedulers",
    "channel": "Day-in-the-life practice + daily huddle",
    "message": "Use approved exception pathways; document and assign follow-up."
  },
  {
    "id": "periop",
    "name": "Perioperative",
    "owner": "Perioperative informatics lead",
    "sponsor": "Surgical services director",
    "current": "Case preparation status is communicated in different local tools.",
    "future": "A validated role-based case-readiness workflow with documented exceptions and escalation.",
    "impact": "High",
    "training": 54,
    "assigned": 60,
    "workflow": true,
    "uat": true,
    "defects": 0,
    "support": true,
    "comms": true,
    "adopted": 44,
    "eligible": 60,
    "basis": "Synthetic week-one sample",
    "barrier": "Different roles need a common understanding of readiness ownership.",
    "intervention": "Facilitate a multidisciplinary day-in-the-life walkthrough and role-based rehearsal.",
    "audience": "OR nurses, scheduling, coordinators",
    "channel": "Service-line briefing + practice lab",
    "message": "Validate case-readiness responsibilities and escalation contact."
  }
];
const ACTIONS=[
  {
    "id": "A-01",
    "dept": "inpatient",
    "title": "Resolve task handoff ownership and critical defect",
    "owner": "Inpatient clinical lead / application analyst",
    "priority": "Critical",
    "due": "2027-01-15",
    "status": "Open"
  },
  {
    "id": "A-02",
    "dept": "ambulatory",
    "title": "Deliver clinic champion training and readiness communication",
    "owner": "Ambulatory change lead",
    "priority": "High",
    "due": "2027-01-19",
    "status": "In progress"
  },
  {
    "id": "A-03",
    "dept": "radiology",
    "title": "Run and sign off scheduling exception UAT",
    "owner": "Radiology workflow lead",
    "priority": "High",
    "due": "2027-01-21",
    "status": "Open"
  },
  {
    "id": "A-04",
    "dept": "patient-access",
    "title": "Confirm support coverage and deliver eligibility exception rehearsal",
    "owner": "Patient access education lead",
    "priority": "High",
    "due": "2027-01-22",
    "status": "Open"
  },
  {
    "id": "A-05",
    "dept": "laboratory",
    "title": "Reinforce specimen workqueue handoff in huddles",
    "owner": "Laboratory champion",
    "priority": "Medium",
    "due": "2027-01-28",
    "status": "In progress"
  }
];
const MILESTONES=[
  {
    "phase": "Discovery",
    "outcome": "Map affected roles and current workflows; agree ownership",
    "deliverable": "Stakeholder register, impact assessment"
  },
  {
    "phase": "Design & validation",
    "outcome": "Review future-state workflow, test exceptions and resolve defects",
    "deliverable": "Gap log, RACI, UAT evidence"
  },
  {
    "phase": "Readiness",
    "outcome": "Deliver role-based education and communication; confirm support",
    "deliverable": "Competency results, readiness sign-off"
  },
  {
    "phase": "Go-live",
    "outcome": "Route support requests to the command center; review escalation daily",
    "deliverable": "Issue log, shift coverage and escalation plan"
  },
  {
    "phase": "Hypercare",
    "outcome": "Track adoption, repeated exceptions and workforce feedback",
    "deliverable": "Adoption dashboard, remediation and transition plan"
  }
];
function init(){return {departments:BASE.map(d=>({...d})),actions:ACTIONS.map(a=>({...a})),nextAction:6}}
function integer(value,min,max){let n=Number(value);return Number.isInteger(n)&&n>=min&&n<=max?n:null}
function editDepartment(state,id,patch){const d=state.departments.find(x=>x.id===id);if(!d)return state;let p={};for(const k of ["workflow","uat","support","comms"])if(Object.prototype.hasOwnProperty.call(patch,k))p[k]=!!patch[k];for(const k of ["training","adopted","defects"]){if(Object.prototype.hasOwnProperty.call(patch,k)){const n=integer(patch[k],0,k==="defects"?999:k==="training"?d.assigned:d.eligible);if(n===null)return state;p[k]=n}}return {...state,departments:state.departments.map(x=>x.id===id?{...x,...p}:x)}}
function pct(num,den){return den?Math.round(num/den*100):0}
function gate(d){const checks=[{name:"Workflow approval",pass:d.workflow},{name:"Training ≥ 90%",pass:d.training/d.assigned>=.9},{name:"UAT sign-off",pass:d.uat},{name:"No critical defects",pass:d.defects===0},{name:"Support coverage",pass:d.support},{name:"Readiness communication",pass:d.comms}];return {checks,total:checks.length,passed:checks.filter(x=>x.pass).length,status:d.defects>0||!d.uat?"Blocked":checks.every(x=>x.pass)?"Ready":"At risk",training:pct(d.training,d.assigned),adoption:pct(d.adopted,d.eligible)}}
function stats(state){let trained=0,assigned=0,adopted=0,eligible=0,ready=0,blocked=0,defects=0;for(const d of state.departments){let g=gate(d);trained+=d.training;assigned+=d.assigned;adopted+=d.adopted;eligible+=d.eligible;ready+=Number(g.status==="Ready");blocked+=Number(g.status==="Blocked");defects+=d.defects}const open=state.actions.filter(a=>a.status!=="Closed");const criticalActions=open.filter(a=>a.priority==="Critical").length;return {trained,assigned,training:pct(trained,assigned),adoption:pct(adopted,eligible),ready,blocked,defects,open:open.length,criticalActions,releaseReady:ready===state.departments.length&&criticalActions===0}}
function addAction(s,input){const title=String(input.title??"").trim(),owner=String(input.owner??"").trim(),date=String(input.due??"");if(!title||title.length>160||!owner||owner.length>100||!s.departments.some(d=>d.id===input.dept)||!["Critical","High","Medium","Low"].includes(input.priority)||!/^\d{4}-\d{2}-\d{2}$/.test(date)||Number.isNaN(Date.parse(date))||new Date(date+"T00:00:00Z").toISOString().slice(0,10)!==date)return s;return {...s,nextAction:s.nextAction+1,actions:[...s.actions,{id:"A-"+String(s.nextAction).padStart(2,"0"),dept:input.dept,title,owner,priority:input.priority,due:date,status:"Open"}]}}
function setAction(s,id,status){if(!["Open","In progress","Closed"].includes(status)||!s.actions.some(a=>a.id===id))return s;return {...s,actions:s.actions.map(a=>a.id===id?{...a,status}:a)}}
function safeCsv(value){let s=String(value??"");if(/^[=+\-@\t\r]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"'}
function csv(rows){return rows.map(r=>r.map(safeCsv).join(",")).join("\r\n")}
function readinessCsv(s){return csv([["Department","Training complete","Training assigned","Training %","Workflow approved","UAT signed","Critical defects","Support coverage","Communication complete","Readiness","Observed adoption count (synthetic)","Eligible count (synthetic)","Adoption %"],...s.departments.map(d=>{let g=gate(d);return [d.name,d.training,d.assigned,g.training,d.workflow,d.uat,d.defects,d.support,d.comms,g.status,d.adopted,d.eligible,g.adoption]})])}
function actionsCsv(s){return csv([["ID","Department","Action","Owner role","Priority","Due date (fictional)","Status"],...s.actions.map(a=>[a.id,s.departments.find(d=>d.id===a.dept).name,a.title,a.owner,a.priority,a.due,a.status])])}
function plan(s){let m=stats(s);return ["# Epic-Inspired Change Management & Implementation Readiness Plan","Sunmy Joseph | Independent educational case study","All departments, dates, metrics and roles below are fictional. No enterprise, patient or vendor data; this is not official Epic material.","","## Program readiness",`Departments ready: ${m.ready}/${s.departments.length}; blocked: ${m.blocked}; training: ${m.trained}/${m.assigned} (${m.training}%); open actions: ${m.open}; open critical actions: ${m.criticalActions}; simulated release recommendation: ${m.releaseReady?"READY FOR REVIEW":"HOLD"}.`,"","## Change impact and stakeholder register",...s.departments.flatMap(d=>["### "+d.name,`- Accountable sponsor: ${d.sponsor}; responsible lead: ${d.owner}`,`- Current state: ${d.current}`,`- Future state: ${d.future}`,`- Impact: ${d.impact}; observed barrier: ${d.barrier}`,`- Intervention: ${d.intervention}`,`- Readiness: ${gate(d).status}; gaps: ${gate(d).checks.filter(c=>!c.pass).map(c=>c.name).join(", ")||"None identified"}`,""]),"## RACI","- Workflow approval: department sponsor (A), workflow lead (R), clinical SMEs and analyst (C), change team (I).","- UAT: application analyst (R), department sponsor (A), workflow lead and operational SMEs (C), change lead (I).","- Training and communications: education/change lead (R), department sponsor (A), clinical champions (C), affected staff (I).","- Go-live: executive steering committee (A), project manager and command center (R), operational leads (C), all affected staff (I).","","## Communications and learning plan",...s.departments.map(d=>`- ${d.name}: ${d.audience} | ${d.channel} | ${d.message} | ${d.comms?"reviewed":"pending"}`),"","## Roadmap and hypercare",...MILESTONES.map(x=>`- ${x.phase}: ${x.outcome}. Deliverable: ${x.deliverable}.`),"","## Adoption evaluation","Synthetic adoption is staff observed following the target workflow / eligible staff in the fictional sample. It is separate from training completion. Review repeated exceptions, barriers and feedback weekly; avoid interpreting completion as clinical outcomes.","",...s.departments.map(d=>`- ${d.name}: ${d.adopted}/${d.eligible} (${gate(d).adoption}%)`),"","## Action register",...s.actions.map(a=>`- ${a.id} | ${a.dept} | ${a.priority} | ${a.title} | ${a.owner} | ${a.due} | ${a.status}`),"","## Limitations","The 90% training threshold and six gates are fictional training rules, not vendor requirements. Actual go-live is governed by authorized organizational stakeholders, evidence and policy."].join("\n")}
const api={BASE,ACTIONS,MILESTONES,init,editDepartment,gate,stats,addAction,setAction,readinessCsv,actionsCsv,plan};if(typeof module==='object'&&module.exports)module.exports=api;else root.ChangeLab=api;})(typeof window==='undefined'?globalThis:window);