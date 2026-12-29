/* Independent fictional nursing workflow rules; no clinical, vendor or patient data. */
(function(root){
'use strict';
const DEFAULT=Object.freeze({owner:true,documentation:true,acknowledgement:true});
const CASES=Object.freeze([
{id:'NH-01',unit:'Medical unit',title:'Routine shift handoff',detail:'The receiving nurse is assigned, the handoff summary is complete, and the receiving team has acknowledged it.',owner:true,documentation:true,acknowledgement:true,expected:'Ready'},
{id:'NH-02',unit:'Observation unit',title:'Assignment missing',detail:'A completed fictional handoff is waiting for a named receiving nurse.',owner:false,documentation:true,acknowledgement:true,expected:'Hold'},
{id:'NH-03',unit:'Surgical unit',title:'Incomplete documentation',detail:'A receiving nurse is assigned, but the structured handoff summary remains incomplete.',owner:true,documentation:false,acknowledgement:true,expected:'Hold'},
{id:'NH-04',unit:'Medical unit',title:'Acknowledgement outstanding',detail:'The summary is complete and the receiving nurse is assigned; acknowledgement is outstanding.',owner:true,documentation:true,acknowledgement:false,expected:'Hold'},
{id:'NH-05',unit:'Observation unit',title:'Multiple readiness gaps',detail:'Assignment is verified, but acknowledgement and documentation are both incomplete.',owner:true,documentation:false,acknowledgement:false,expected:'Hold'},
{id:'NH-06',unit:'Surgical unit',title:'Documentation corrected',detail:'The fictional summary was corrected; a named receiving nurse has confirmed the revised version.',owner:true,documentation:true,acknowledgement:true,expected:'Ready'}
].map(Object.freeze));
const labels={owner:'Named receiving nurse',documentation:'Completed handoff summary',acknowledgement:'Receiving acknowledgement'};
function evaluate(record,rule=DEFAULT){
 const gaps=Object.keys(DEFAULT).filter(key=>rule[key]&&record[key]!==true).map(key=>labels[key]);
 return {status:gaps.length?'Hold':'Ready',gaps};
}
function uat(rule){return CASES.map(record=>{const observed=evaluate(record,rule);return {id:record.id,title:record.title,expected:record.expected,actual:observed.status,pass:observed.status===record.expected};});}
function releaseEligible(rule,results){const exact=uat(rule);return Array.isArray(results)&&results.length===exact.length&&exact.every((row,i)=>row.pass&&row.id===results[i].id&&row.actual===results[i].actual&&results[i].pass===true);}
function feedback(record,answer,rule=DEFAULT){const outcome=evaluate(record,rule);return {correct:answer===outcome.status,expected:outcome.status,reason:outcome.gaps.length?'Resolve the following simulated workflow gaps: '+outcome.gaps.join('; ')+'.':'All configured fictional workflow checks are satisfied.'};}
const api={DEFAULT,CASES,labels,evaluate,uat,releaseEligible,feedback};
if(typeof module!=='undefined')module.exports=api;else root.HandoffAcademy=api;
})(globalThis);
