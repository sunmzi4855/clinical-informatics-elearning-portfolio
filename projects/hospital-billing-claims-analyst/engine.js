/* Independent educational simulator. No vendor APIs or payer transmission. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.HB=api;})(typeof globalThis==='object'?globalThis:this,function(){
'use strict';
const DEFAULT={chargeTolerance:0,memberMinLength:6,requireAuth:true,checkDuplicate:true};
const PAYER=['Harbor Health Plan','Summit Benefit Plan','Cedar Community Plan'];
const ST=['Edit hold','Ready','Submitted','Rejected','Denied','Paid'];
const rows=[
 ['HB-1001','Emergency services',PAYER[0],4200,3950,'HBR-1001','DEMO-ED',false,'',false,'None',false,'Edit hold',''],
 ['HB-1002','Inpatient care',PAYER[1],18650,18650,'','DEMO-IP',true,'AUTH-1002',false,'None',false,'Edit hold',''],
 ['HB-1003','Imaging',PAYER[2],2650,2650,'CDC-1003','DEMO-IMG',true,'',false,'None',false,'Edit hold',''],
 ['HB-1004','Outpatient surgery',PAYER[0],13800,13800,'HBR-1004','',true,'AUTH-1004',false,'None',false,'Edit hold',''],
 ['HB-1005','Laboratory services',PAYER[1],680,680,'SUM-1005','DEMO-LAB',false,'',true,'None',false,'Edit hold',''],
 ['HB-1006','Observation',PAYER[2],3600,3600,'CDC-1006','DEMO-OBS',false,'',false,'None',false,'Ready',''],
 ['HB-1007','Inpatient care',PAYER[0],22950,22950,'HBR-1007','DEMO-IP',true,'AUTH-1007',false,'Payer requests supporting documentation',false,'Ready',''],
 ['HB-1008','Outpatient infusion',PAYER[1],5900,5900,'SUM-1008','DEMO-INF',true,'AUTH-1008',false,'Payer requests supporting documentation',false,'Denied','Payer requests supporting documentation'],
 ['HB-1009','Imaging',PAYER[2],1720,1720,'CDC-1009','DEMO-IMG',false,'',false,'Payer requires record format confirmation',false,'Rejected','Payer requires record format confirmation'],
 ['HB-1010','Emergency services',PAYER[1],4950,4950,'SUM-1010','DEMO-ED',false,'',false,'None',false,'Submitted',''],
 ['HB-1011','Laboratory services',PAYER[0],920,920,'HBR-1011','DEMO-LAB',false,'',false,'None',false,'Paid',''],
 ['HB-1012','Observation',PAYER[2],4880,4880,'CDC-1012','DEMO-OBS',false,'',false,'None',false,'Paid','']
];
function fixture(r,i){const [id,service,payer,documented,billed,member,code,authRequired,auth,duplicate,externalIssue,evidence,status,denial]=r;return{id,account:'Demo account '+(i+1).toString().padStart(3,'0'),service,payer,documented,billed,member,code,authRequired,auth,duplicate,externalIssue,evidence,status,denial,attempts:['Paid','Submitted','Rejected','Denied'].includes(status)?1:0,notes:[]};}
function clone(a){return JSON.parse(JSON.stringify(a));}
function createState(){return {claims:rows.map(fixture),active:{...DEFAULT},draft:{...DEFAULT},events:[],version:1};}
function issues(c,r=DEFAULT){const out=[];const add=(id,label,detail)=>out.push({id,label,detail});
 if(!c.payer)add('PAYER','Payer missing','Choose a simulated payer.');
 if(c.member.trim().length<r.memberMinLength)add('MEMBER','Member ID incomplete','Verify eligibility and enter the confirmed synthetic member ID.');
 if(!/^DEMO-[A-Z]{2,5}$/.test(c.code.trim()))add('CODE','Service code incomplete','Enter a valid fictional DEMO- code; do not use real billing codes.');
 if(Math.abs(Math.round(c.documented*100)-Math.round(c.billed*100))>Math.round(r.chargeTolerance*100))add('CHARGE','Charge variance','Compare documented services with captured charges; reconcile supported amounts.');
 if(r.requireAuth&&c.authRequired&&!c.auth.trim())add('AUTH','Authorization unresolved','Confirm the required fictional authorization before submission.');
 if(r.checkDuplicate&&c.duplicate)add('DUP','Potential duplicate','Verify the duplicate candidate and clear only after review.');
 return out;
}
function log(s,type,claim,detail){s.events.unshift({sequence:s.events.length+1,time:new Date().toISOString(),type,claim,detail});}
function claim(s,id){const c=s.claims.find(x=>x.id===id);if(!c)throw new Error('Claim not found');return c;}
function noteRequired(note){if(typeof note!=='string'||note.trim().length<5)throw new Error('Enter a resolution or change note (at least 5 characters).');return note.trim().slice(0,300);}
function statusFor(c,r){if(issues(c,r).length)return 'Edit hold';if(c.denial&&!c.evidence)return c.denial.includes('format')?'Rejected':'Denied';return 'Ready';}
function saveCase(s,id,data,note){const c=claim(s,id);if(['Submitted','Paid'].includes(c.status))throw new Error('Submitted and paid claims are read-only.');const n=noteRequired(note),next={...c};
 for(const key of ['member','code','auth'])if(key in data){if(typeof data[key]!=='string')throw new Error('Invalid '+key);next[key]=data[key].trim().slice(0,60);}
 if('payer'in data){if(!PAYER.includes(data.payer))throw new Error('Select a simulated payer');next.payer=data.payer;}
 if('billed'in data){if(!Number.isFinite(data.billed)||data.billed<0||data.billed>1000000)throw new Error('Enter a valid nonnegative charge amount.');next.billed=Math.round(data.billed*100)/100;}
 for(const key of ['duplicate','evidence'])if(key in data)next[key]=Boolean(data[key]);
 const before=c.status;next.status=statusFor(next,s.active);if(next.status==='Ready'&&next.evidence)next.denial='';next.notes=[...c.notes,n];Object.assign(c,next);log(s,'Correction',id,before+' → '+c.status+' | '+n);return c;}
function submit(s,id){const c=claim(s,id);if(c.status!=='Ready'||issues(c,s.active).length||c.denial)throw new Error('Resolve all active edits and payer follow-up before submission.');c.status='Submitted';c.attempts++;log(s,'Simulated submission',id,'Attempt '+c.attempts+'; no external transmission');return c;}
function adjudicate(s,id){const c=claim(s,id);if(c.status!=='Submitted')throw new Error('Only a submitted claim can receive a simulated response.');if(c.externalIssue!=='None'&&!c.evidence){c.status=c.externalIssue.includes('format')?'Rejected':'Denied';c.denial=c.externalIssue;}else{c.status='Paid';c.denial='';}log(s,'Simulated payer response',id,c.status+(c.denial?' | '+c.denial:''));return c;}
function metrics(s){const total=s.claims.reduce((n,c)=>n+c.billed,0);const sum=st=>s.claims.filter(c=>st.includes(c.status)).reduce((n,c)=>n+c.billed,0);const counts=Object.fromEntries(ST.map(st=>[st,s.claims.filter(c=>c.status===st).length]));return{total,open:sum(['Edit hold','Ready','Submitted','Rejected','Denied']),blocked:sum(['Edit hold','Rejected','Denied']),paid:sum(['Paid']),counts,claimCount:s.claims.length};}
function validateConfig(r){if(!Number.isFinite(r.chargeTolerance)||r.chargeTolerance<0||r.chargeTolerance>50||!Number.isInteger(r.memberMinLength)||r.memberMinLength<4||r.memberMinLength>9||typeof r.requireAuth!=='boolean'||typeof r.checkDuplicate!=='boolean')throw new Error('Invalid draft configuration');return r;}
const clean={payer:PAYER[0],member:'HBR-9001',code:'DEMO-ED',documented:1000,billed:1000,authRequired:false,auth:'',duplicate:false};
const cases=[
 {id:'UAT-01',name:'Clean claim',change:{},expected:[]},
 {id:'UAT-02',name:'Missing payer',change:{payer:''},expected:['PAYER']},
 {id:'UAT-03',name:'Incomplete member ID',change:{member:'X12'},expected:['MEMBER']},
 {id:'UAT-04',name:'Missing service code',change:{code:''},expected:['CODE']},
 {id:'UAT-05',name:'Charge variance ($100)',change:{billed:900},expected:['CHARGE']},
 {id:'UAT-06',name:'Required authorization absent',change:{authRequired:true},expected:['AUTH']},
 {id:'UAT-07',name:'Duplicate candidate',change:{duplicate:true},expected:['DUP']},
 {id:'UAT-08',name:'Multiple concurrent edits',change:{member:'',code:'',billed:750,duplicate:true},expected:['MEMBER','CODE','CHARGE','DUP']},
 {id:'UAT-09',name:'Authorized service',change:{authRequired:true,auth:'AUTH-9001'},expected:[]}
];
function runUAT(r){validateConfig(r);return cases.map(t=>{const actual=issues({...clean,...t.change},r).map(e=>e.id);return {...t,actual,passed:actual.join(',')===t.expected.join(',')};});}
function impact(s,r){validateConfig(r);return s.claims.filter(c=>!['Paid','Submitted'].includes(c.status)).map(c=>({id:c.id,before:issues(c,s.active).map(x=>x.id),after:issues(c,r).map(x=>x.id)})).filter(x=>x.before.join(',')!==x.after.join(','));}
function publish(s,note){const n=noteRequired(note);validateConfig(s.draft);if(!runUAT(s.draft).every(t=>t.passed))throw new Error('Draft failed UAT. Revise the configuration before applying.');if(JSON.stringify(s.active)===JSON.stringify(s.draft))throw new Error('No draft changes to apply.');const changes=impact(s,s.draft);s.active=clone(s.draft);s.version++;for(const c of s.claims){if(!['Paid','Submitted'].includes(c.status))c.status=statusFor(c,s.active);}log(s,'Configuration release','v'+s.version,changes.length+' affected open claim(s) | '+n);return changes;}
function csv(s){const esc=x=>'"'+String(x).replace(/"/g,'""').replace(/^[=+\-@\t\r]/,"'$&")+'"';return ['Sequence,Time,Action,Record,Details',...s.events.slice().reverse().map(e=>[e.sequence,e.time,e.type,e.claim,e.detail].map(esc).join(','))].join('\r\n');}
return {DEFAULT,PAYER,ST,createState,issues,saveCase,submit,adjudicate,metrics,validateConfig,runUAT,impact,publish,csv,clone};
});
