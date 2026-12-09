const modules = [
 ['Chart navigation','Verify the synthetic patient using two identifiers before opening the chart.','Which action comes first?',['Verify two identifiers','Open any chart','Enter an order'],0],
 ['Rooming','Review allergies, medications and vital signs; flag discrepancies for clinician review.','A medication discrepancy is found. What next?',['Ignore it','Flag for reconciliation','Delete the medication'],1],
 ['Documentation','Record the encounter using the appropriate note template and review before signing.','Before signing a note, what should you do?',['Copy an unrelated note','Skip review','Review accuracy and completeness'],2],
 ['Orders','Confirm patient, intended order and required details; route to an authorized clinician.','What is required before submitting an order?',['Verify patient and order details','Use another patient chart','Bypass review'],0],
 ['Results','Review result status and route abnormal findings according to local policy.','How should an abnormal result be handled?',['Hide it','Escalate according to policy','Mark normal'],1],
 ['Inbox','Prioritize messages and route tasks to the appropriate team.','A message is outside your scope. What next?',['Delete it','Ignore it','Route to the appropriate team'],2]
];
function score(answers){return modules.reduce((n,m,i)=>n+Number(answers[i]===m[4]),0)}
if(typeof module!=='undefined') module.exports={modules,score};