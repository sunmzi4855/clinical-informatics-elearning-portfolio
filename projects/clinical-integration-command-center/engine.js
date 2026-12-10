(function(root){
const routes={ADT:"PowerChart",ORM:"PathNet",ORU:"PowerChart"};
function validate(raw){
 const rows=String(raw).trim().split(/\r\n|\r|\n/).map(x=>x.split("|"));
 const msh=rows[0]||[], pid=rows.find(x=>x[0]==="PID"), type=(msh[8]||"").split("^")[0], id=msh[9]||"";
 const errors=[];
 if(msh[0]!=="MSH") errors.push("Missing MSH header");
 if(!routes[type]) errors.push("Unsupported message type");
 if(!id) errors.push("Missing message control ID");
 if(!pid||!/^DEMO-[0-9]+$/.test(pid[3]||"")) errors.push("Synthetic patient ID required (DEMO-number)");
 if(type==="ORM"&&!rows.some(x=>x[0]==="OBR"&&x[4])) errors.push("Missing order identifier");
 if(type==="ORU"&&!rows.some(x=>x[0]==="OBX"&&x[3]&&x[5])) errors.push("Missing observation identifier or value");
 return {id,type,destination:routes[type]||"Unassigned",errors};
}
function process(raw,history=[]){const r=validate(raw); if(r.id&&history.some(x=>x.id===r.id&&x.status==="Delivered"))r.errors.push("Duplicate delivered control ID");return {...r,status:r.errors.length?"Rejected":"Delivered"};}
const api={validate,process};if(typeof module!=="undefined")module.exports=api;else root.Integration=api;
})(typeof globalThis!=="undefined"?globalThis:this);
