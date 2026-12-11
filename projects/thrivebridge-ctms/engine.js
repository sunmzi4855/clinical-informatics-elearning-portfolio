(function(root){
const categories=["Site monitoring","eTMF","IP accountability","Safety follow-up","Data queries","CAPA"];
function add(items,input){if(!/^SITE-\d+$/.test(input.site)||!categories.includes(input.category)||!input.title.trim()||!/^\d{4}-\d{2}-\d{2}$/.test(input.due))throw Error("Enter a synthetic site, category, task and due date");return [...items,{...input,id:Math.max(0,...items.map(x=>x.id))+1,status:"Open"}]}
function close(items,id,evidence){if(!evidence.trim())throw Error("Review evidence required");return items.map(x=>x.id===id?{...x,status:"Reviewed",evidence}:x)}
function metrics(items,today){return {total:items.length,open:items.filter(x=>x.status==="Open").length,overdue:items.filter(x=>x.status==="Open"&&x.due<today).length,reviewed:items.filter(x=>x.status==="Reviewed").length}}
const api={categories,add,close,metrics};if(typeof module!=="undefined")module.exports=api;else root.CTMS=api;
})(typeof globalThis!=="undefined"?globalThis:this);