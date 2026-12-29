const assert=require('node:assert/strict');
const a=require('./engine.js');
assert.equal(a.CASES.length,6);
assert.equal(a.evaluate(a.CASES[0]).status,'Ready');
assert.deepEqual(a.evaluate(a.CASES[4]).gaps,['Completed handoff summary','Receiving acknowledgement']);
const baseline=a.uat(a.DEFAULT);
assert.equal(baseline.filter(x=>x.pass).length,6);
assert(a.releaseEligible(a.DEFAULT,baseline));
for(const key of Object.keys(a.DEFAULT)){
 const weakened={...a.DEFAULT,[key]:false};
 const rows=a.uat(weakened);
 assert(rows.some(x=>!x.pass),key+' needs individual negative test');
 assert(!a.releaseEligible(weakened,rows));
 assert(!a.releaseEligible(weakened,baseline));
}
assert(!a.releaseEligible(a.DEFAULT,[]));
assert(!a.releaseEligible(a.DEFAULT,baseline.slice(1)));
assert(a.feedback(a.CASES[1],'Hold').correct);
assert(!a.feedback(a.CASES[1],'Ready').correct);
console.log('Handoff academy: baseline, rule exceptions, release gates and feedback passed.');
