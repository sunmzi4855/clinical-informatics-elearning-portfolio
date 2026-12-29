// Browser-local persistence of fictional eligibility rehearsal events only.
(function(root,factory){
 if(typeof module!=='undefined'&&module.exports) module.exports=factory(require('./eligibility.js'));
 else root.ThriveEligibilityHistory=factory({nextMonthly,runDue});
})(typeof globalThis!=='undefined'?globalThis:this,function({nextMonthly,runDue}){
 const KEY='thrivebridge-eligibility-demo-v1', MAX=60;
 const seed=[{id:'TB-001',due:'2026-12-01',authorization:'Pending',result:'Not checked'},{id:'TB-002',due:'2026-12-01',authorization:'Approved (fictional)',result:'Not checked'},{id:'TB-003',due:'2026-12-01',authorization:'Not requested',result:'Not checked'}];
 const statuses=['Simulated active','Staff review: inactive','Staff review: rejected','Staff review: ambiguous or missing'];
 function initial(){return {version:1,rows:seed.map(x=>({...x})),history:[]}}
 function validDate(s){try{return typeof s==='string'&&!!nextMonthly(s)}catch{return false}}
 function restore(raw){
  if(!raw)return initial();
  try{
   const s=JSON.parse(raw);
   if(s.version!==1||!Array.isArray(s.rows)||s.rows.length!==seed.length||!Array.isArray(s.history)||s.history.length>MAX)throw Error('Schema');
   const rows=seed.map(template=>{
    const row=s.rows.find(x=>x.id===template.id);
    if(!row||row.authorization!==template.authorization)throw Error('ID or authorization');
    if(row.result==='Not checked'&&row.due===template.due&&!row.lastCheck)return {...template};
    if(!statuses.includes(row.result)||!validDate(row.lastCheck)||row.lastCheck<template.due||row.due!==nextMonthly(row.lastCheck))throw Error('Row');
    return {...template,result:row.result,due:row.due,lastCheck:row.lastCheck};
   });
   let keys=new Set();
   const history=s.history.map(e=>{
    if(!seed.some(x=>x.id===e.id)||!validDate(e.date)||!statuses.includes(e.result)||e.nextDue!==nextMonthly(e.date))throw Error('History');
    const key=e.id+'|'+e.date;if(keys.has(key))throw Error('Duplicate');keys.add(key);
    const row=rows.find(r=>r.id===e.id);if(!row.lastCheck||e.date>row.lastCheck)throw Error('Inconsistent');
    return {id:e.id,date:e.date,result:e.result,nextDue:e.nextDue};
   });
   return {version:1,rows,history};
  }catch{return initial()}
 }
 function execute(state,date,fixture){
  if(!validDate(date))throw Error('Choose a valid date.');
  if(state.rows.some(r=>r.lastCheck&&date<r.lastCheck))throw Error('Choose a date on or after the latest completed check.');
  const due=state.rows.filter(r=>r.due<=date);
  const fixtures=Object.fromEntries(due.map(r=>[r.id,fixture(r.id,date)]));
  const rows=runDue(state.rows,date,fixtures);
  const events=rows.filter(r=>due.some(d=>d.id===r.id)).map(r=>({id:r.id,date,result:r.result,nextDue:r.due}));
  return {count:events.length,state:{version:1,rows,history:[...events,...state.history].slice(0,MAX)}};
 }
 return {KEY,initial,restore,execute};
});
