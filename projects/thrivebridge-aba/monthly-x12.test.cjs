// Run: node --test monthly-x12.test.cjs
const test=require('node:test');
const assert=require('node:assert/strict');
const {runDue}=require('./eligibility.js');
const {simulate}=require('./x12-rehearsal.js');
test('due synthetic responses route exceptions and preserve authorization',()=>{
 const date='2026-12-23';
 const rows=['TB-001','TB-002','TB-003'].map(id=>({id,due:'2026-12-01',authorization:'unchanged'}));
 const fixtures=Object.fromEntries(rows.map(r=>[r.id,simulate(r.id,date).response]));
 const result=runDue(rows,date,fixtures);
 assert.deepEqual(result.map(r=>r.result),['Simulated active','Staff review: inactive','Staff review: rejected']);
 assert.ok(result.every(r=>r.authorization==='unchanged'&&r.due==='2027-01-23'));
 assert.deepEqual(runDue(result,date,{}),result);
});
test('future rows are not checked',()=>{
 const rows=[{id:'TB-001',due:'2027-01-01',authorization:'Pending'}];
 assert.deepEqual(runDue(rows,'2026-12-23',{}),rows);
});
