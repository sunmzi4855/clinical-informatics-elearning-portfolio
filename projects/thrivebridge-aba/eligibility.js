// Synthetic monthly scheduling only; no payer connectivity.
function nextMonthly(date) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw Error('Invalid date');
  const d=new Date(date+'T00:00:00Z');
  if (!Number.isFinite(+d)||d.toISOString().slice(0,10)!==date) throw Error('Invalid date');
  const y=d.getUTCFullYear(),m=d.getUTCMonth(),day=d.getUTCDate();
  const last=new Date(Date.UTC(y,m+2,0)).getUTCDate();
  return new Date(Date.UTC(y,m+1,Math.min(day,last))).toISOString().slice(0,10);
}
function classify271(raw) {
  const segments=raw.split('~').map(s=>s.trim().split('*'));
  if(segments.some(s=>s[0]==='AAA')) return 'Staff review: rejected';
  const codes=segments.filter(s=>s[0]==='EB').map(s=>s[1]);
  if(codes.length && codes.every(c=>c==='1')) return 'Simulated active';
  if(codes.length && codes.every(c=>c==='6')) return 'Staff review: inactive';
  return 'Staff review: ambiguous or missing';
}
function runDue(rows,today,fixtures) {
  return rows.map(row=>{
    if(row.due>today)return {...row};
    const result=classify271(fixtures[row.id]||'');
    return {...row,lastCheck:today,result,due:nextMonthly(today)};
  });
}
if(typeof module!=='undefined')module.exports={nextMonthly,classify271,runDue};
