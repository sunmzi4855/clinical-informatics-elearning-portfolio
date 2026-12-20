/* Independent educational simulation — not vendor software or clinical advice. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.ReferralLab=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
 const specialties=['Cardiology','Neurology','Orthopedics','Gastroenterology'];
 const statuses=['New','Documentation hold','Authorization hold','Ready to schedule','Scheduled','Completed','Closed'];
 const defaults={requireDocs:true,requireAuth:true,routes:{Cardiology:'Cardiology intake',Neurology:'Neurology intake',Orthopedics:'Orthopedics intake',Gastroenterology:'GI intake'}};
 const copy=obj=>JSON.parse(JSON.stringify(obj));
 const seed=()=>[
 {id:'REF-101',specialty:'Cardiology',source:'Primary care',urgency:'Routine',docs:true,auth:'Not required',status:'New',note:'Consult order and referral reason present.'},
 {id:'REF-102',specialty:'Neurology',source:'Primary care',urgency:'Routine',docs:false,auth:'Not required',status:'New',note:'Required referral reason missing.'},
 {id:'REF-103',specialty:'Orthopedics',source:'Outpatient clinic',urgency:'Routine',docs:true,auth:'Pending',status:'New',note:'Coverage review pending.'},
 {id:'REF-104',specialty:'Gastroenterology',source:'External referral',urgency:'Expedited',docs:true,auth:'Approved',status:'New',note:'Provider-entered expedited flag; do not infer urgency.'},
 {id:'REF-105',specialty:'Neurology',source:'External referral',urgency:'Routine',docs:true,auth:'Approved',status:'Scheduled',note:'Appointment already booked.'},
 {id:'REF-106',specialty:'Cardiology',source:'Outpatient clinic',urgency:'Routine',docs:true,auth:'Not required',status:'Completed',note:'Consult report available; notify referring team.'},
 {id:'REF-107',specialty:'Orthopedics',source:'Primary care',urgency:'Routine',docs:false,auth:'Pending',status:'New',note:'Documentation and authorization prerequisites missing.'},
 {id:'REF-108',specialty:'Gastroenterology',source:'Primary care',urgency:'Routine',docs:true,auth:'Denied',status:'New',note:'Coverage decision requires follow-up.'}
 ];
 function evaluate(r,rules=defaults){
   if(['Scheduled','Completed','Closed'].includes(r.status))return r.status;
   if(rules.requireDocs&&!r.docs)return 'Documentation hold';
   if(rules.requireAuth&&!['Not required','Approved'].includes(r.auth))return 'Authorization hold';
   return 'Ready to schedule';
 }
 function queue(r,rules=defaults){
   if(r.status==='Closed')return 'Closed';
   if(r.status==='Scheduled')return 'Appointments';
   if(r.status==='Completed')return 'Results follow-up';
   if(r.status==='New')return rules.routes[r.specialty]||'Central referral intake';
   const state=evaluate(r,rules);
   if(state==='Documentation hold')return 'Documentation follow-up';
   if(state==='Authorization hold')return 'Financial clearance';
   return rules.routes[r.specialty]||'Central referral intake';
 }
 function transition(record,action,rules=defaults){
   const r=copy(record);
   if(r.status==='Closed')throw Error('Closed referrals cannot be edited.');
   switch(action){
     case 'review':
       if(['Scheduled','Completed'].includes(r.status))throw Error('Intake is already complete.');
       r.status=evaluate(r,rules);break;
     case 'docs':
       if(['Scheduled','Completed'].includes(r.status))throw Error('Intake is already complete.');
       r.docs=true;r.status=evaluate(r,rules);break;
     case 'authorize':
       if(['Scheduled','Completed'].includes(r.status))throw Error('Intake is already complete.');
       if(r.auth==='Not required')throw Error('Authorization is already not required.');
       r.auth='Approved';r.status=evaluate(r,rules);break;
     case 'schedule':
       if(r.status!=='Ready to schedule'||evaluate(r,rules)!=='Ready to schedule')throw Error('Complete intake and required clearance first.');
       r.status='Scheduled';break;
     case 'complete':
       if(r.status!=='Scheduled')throw Error('A scheduled appointment is required.');
       r.status='Completed';break;
     case 'close':
       if(r.status!=='Completed')throw Error('Complete the consultation and record follow-up first.');
       r.status='Closed';r.loopClosed=true;break;
     default:throw Error('Unknown action.');
   }
   return r;
 }
 function validateRules(rules){return specialties.every(s=>typeof rules.routes[s]==='string'&&rules.routes[s].trim().length>0)&&rules.requireDocs&&rules.requireAuth;}
 function uat(rules=defaults){
  const a=seed();const tests=[
   ['UAT-01: Clean referral routes to specialty',()=>evaluate(a[0],rules)==='Ready to schedule'&&queue(a[0],rules)===rules.routes.Cardiology],
   ['UAT-02: Missing documentation blocks scheduling',()=>evaluate(a[1],rules)==='Documentation hold'],
   ['UAT-03: Pending authorization holds referral',()=>evaluate(a[2],rules)==='Authorization hold'],
   ['UAT-04: Documentation hold takes precedence',()=>evaluate(a[6],rules)==='Documentation hold'],
   ['UAT-05: Denied authorization remains on hold',()=>evaluate(a[7],rules)==='Authorization hold'],
   ['UAT-06: Scheduled referral cannot close prematurely',()=>{try{transition(a[4],'close',rules);return false}catch{return true}}],
   ['UAT-07: Closed-loop follow-up after completion',()=>transition(a[5],'close',rules).loopClosed===true],
   ['UAT-08: Resolution returns to ready state',()=>transition(transition(a[6],'docs',rules),'authorize',rules).status==='Ready to schedule'],
   ['UAT-09: Every specialty has a routing destination',()=>specialties.every(s=>rules.routes[s]?.trim())],
   ['UAT-10: No scheduling without intake review',()=>{try{transition(a[0],'schedule',rules);return false}catch{return true}}]
  ];return tests.map(([name,fn])=>({name,pass:!!fn()}));
 }
 return {specialties,statuses,defaults,copy,seed,evaluate,queue,transition,validateRules,uat};
});
