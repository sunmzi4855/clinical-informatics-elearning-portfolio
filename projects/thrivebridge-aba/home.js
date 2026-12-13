(function(root,factory){const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;else root.Home=api})(globalThis,function(){
"use strict";
const topics=Object.freeze(["Communication preference","Enjoyed activity","Break or refusal","Environmental context","Question for care team"]);
const choices=Object.freeze(["Expressed interest","Requested a break","Declined","Not observed"]);
function add(rows,input){if(!topics.includes(input.topic)||!choices.includes(input.choice))throw new Error("Select a valid topic and choice");const note=typeof input.note==="string"?input.note.trim():"";if(!note||note.length>300)throw new Error("Enter a fictional observation of 1–300 characters");return [...rows,{id:Math.max(0,...rows.map(r=>r.id))+1,topic:input.topic,choice:input.choice,note,shared:false}]}
function share(rows,id,shared){if(typeof shared!=="boolean"||!rows.some(r=>r.id===id))throw new Error("Invalid sharing selection");return rows.map(r=>r.id===id?{...r,shared}:r)}
function remove(rows,id){return rows.filter(r=>r.id!==id)}
function visible(rows,view){if(view==="Caregiver")return rows.slice();if(view==="Clinician")return rows.filter(r=>r.shared);throw new Error("Unknown simulated view")}
return {topics,choices,add,share,remove,visible};
});